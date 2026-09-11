function validarCampos(campos) {
  for (let campo of campos) {
    if (!campo.valor.trim()) {
      alert(`Preencha o campo: ${campo.nome}`);
      return false;
    }
  }
  return true;
}

function limparCampos() {
  document.querySelectorAll(".card:not(.card-lote) input").forEach(input => input.value = "");
  document.getElementById("tipo_exame").selectedIndex = 0;
  document.getElementById("tipo_identificacao").selectedIndex = 0;
  atualizarPlaceholder();
  preencherDataAutomatica();
}

function preencherDataAutomatica() {
  const inputData = document.getElementById("local_data");
  const hoje = new Date();
  const opcoes = { day: "numeric", month: "long", year: "numeric" };
  const dataFormatada = hoje.toLocaleDateString("pt-BR", opcoes);
  inputData.value = `Palmeiras de Goiás, ${dataFormatada}`;
}

function dataAtualFormatada() {
  const hoje = new Date();
  const opcoes = { day: "numeric", month: "long", year: "numeric" };
  return `Palmeiras de Goiás, ${hoje.toLocaleDateString("pt-BR", opcoes)}`;
}

function atualizarPlaceholder() {
  const tipo = document.getElementById("tipo_identificacao").value;
  const input = document.getElementById("identificacao");
  if (tipo === "CNPJ") input.placeholder = "Ex: 00.000.000/0001-00";
  if (tipo === "CPF") input.placeholder = "Ex: 000.000.000-00";
  if (tipo === "CAEPF") input.placeholder = "Ex: 000.000.000/0000-00";
}

// Monta o documento PDF a partir de um objeto de dados e devolve a instância do jsPDF
// (não salva sozinho — quem chama decide se baixa direto ou empacota num zip)
function montarPDFASO(dados) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const margemEsquerda = 20;
  const larguraMaxima = 170;

  doc.setFontSize(18);
  doc.setFont(undefined, "bold");
  doc.text("PENDÊNCIA DE DOCUMENTOS", 105, 20, { align: "center" });

  doc.setFontSize(14);
  doc.setFont(undefined, "normal");

  let posicaoY = 40;

  const textoPrincipal = `Por favor providenciar o exame ${dados.tipoExame} (ASO – Atestado de Saúde Ocupacional) do empregado abaixo.`;
  const linhasTextoPrincipal = doc.splitTextToSize(textoPrincipal, larguraMaxima);
  doc.text(linhasTextoPrincipal, margemEsquerda, posicaoY, { align: "justify" });
  posicaoY += (linhasTextoPrincipal.length * 7) + 10;

  doc.text("Informações necessárias para o médico responsável:", margemEsquerda, posicaoY);
  posicaoY += 15;

  doc.setFont(undefined, "bold");
  const adicionarCampo = (rotulo, valor) => {
    const textoCompleto = `${rotulo}: ${valor}`;
    const linhas = doc.splitTextToSize(textoCompleto, larguraMaxima);
    doc.text(linhas, margemEsquerda, posicaoY);
    posicaoY += (linhas.length * 7) + 3;
  };

  adicionarCampo("EMPREGADOR(A)", dados.empregador);
  adicionarCampo(dados.tipoIdentificacao, dados.identificacao);
  adicionarCampo("EMPREGADO(A)", dados.empregado);
  adicionarCampo("CPF", dados.cpf);
  adicionarCampo("FUNÇÃO", dados.funcao);

  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(dados.localData, 105, 280, { align: "center" });

  return doc;
}

function nomeArquivoASO(dados) {
  return `Solicitacao_ASO_${dados.tipoExame}_${dados.empregado.replace(/\s+/g, "_")}.pdf`;
}

async function gerarASO() {
  const dados = {
    tipoExame: document.getElementById('tipo_exame').value,
    empregador: document.getElementById('empregador').value,
    tipoIdentificacao: document.getElementById('tipo_identificacao').value,
    identificacao: document.getElementById('identificacao').value,
    empregado: document.getElementById('empregado').value,
    cpf: document.getElementById('cpf').value,
    funcao: document.getElementById('funcao').value,
    localData: document.getElementById('local_data').value
  };

  if (!validarCampos([
    { nome: "Tipo do Exame", valor: dados.tipoExame },
    { nome: "Empregador", valor: dados.empregador },
    { nome: "Identificação do Empregador", valor: dados.identificacao },
    { nome: "Empregado", valor: dados.empregado },
    { nome: "CPF", valor: dados.cpf },
    { nome: "Função", valor: dados.funcao },
    { nome: "Local e Data", valor: dados.localData }
  ])) return;

  const doc = montarPDFASO(dados);
  doc.save(nomeArquivoASO(dados));
}

/* ======================= GERAÇÃO EM LOTE ======================= */

function adicionarLinhaLote(dadosIniciais = {}) {
  const corpo = document.getElementById("corpo_tabela_lote");
  const linha = document.createElement("tr");

  const opcoesExame = ["ADMISSIONAL", "DEMISSIONAL", "MUDANÇA DE FUNÇÃO", "RETORNO AO TRABALHO"];
  const opcoesIdent = ["CNPJ", "CPF", "CAEPF"];

  const criarSelect = (opcoes, valorSelecionado) => {
    const select = document.createElement("select");
    opcoes.forEach(op => {
      const opt = document.createElement("option");
      opt.value = op;
      opt.textContent = op;
      if (valorSelecionado && valorSelecionado.toUpperCase() === op) opt.selected = true;
      select.appendChild(opt);
    });
    return select;
  };

  const criarInput = (valor) => {
    const input = document.createElement("input");
    input.type = "text";
    input.value = valor || "";
    return input;
  };

  const tdExame = document.createElement("td");
  tdExame.appendChild(criarSelect(opcoesExame, dadosIniciais.tipo_exame));

  const tdEmpregador = document.createElement("td");
  tdEmpregador.appendChild(criarInput(dadosIniciais.empregador));

  const tdTipoIdent = document.createElement("td");
  tdTipoIdent.appendChild(criarSelect(opcoesIdent, dadosIniciais.tipo_identificacao));

  const tdIdent = document.createElement("td");
  tdIdent.appendChild(criarInput(dadosIniciais.identificacao));

  const tdEmpregado = document.createElement("td");
  tdEmpregado.appendChild(criarInput(dadosIniciais.empregado));

  const tdCpf = document.createElement("td");
  tdCpf.appendChild(criarInput(dadosIniciais.cpf));

  const tdFuncao = document.createElement("td");
  tdFuncao.appendChild(criarInput(dadosIniciais.funcao));

  const tdRemover = document.createElement("td");
  const btnRemover = document.createElement("button");
  btnRemover.type = "button";
  btnRemover.textContent = "Remover";
  btnRemover.className = "btn-remover";
  btnRemover.onclick = () => linha.remove();
  tdRemover.appendChild(btnRemover);

  linha.append(tdExame, tdEmpregador, tdTipoIdent, tdIdent, tdEmpregado, tdCpf, tdFuncao, tdRemover);
  corpo.appendChild(linha);
}

// Normaliza os nomes de coluna da planilha (aceita cabeçalhos com acento, espaço ou maiúsculas)
function normalizarChave(chave) {
  return chave
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_");
}

function importarPlanilha(event) {
  const arquivo = event.target.files[0];
  if (!arquivo) return;

  const leitor = new FileReader();
  leitor.onload = (e) => {
    const dadosArquivo = new Uint8Array(e.target.result);
    const planilha = XLSX.read(dadosArquivo, { type: "array" });
    const primeiraAba = planilha.Sheets[planilha.SheetNames[0]];
    const linhas = XLSX.utils.sheet_to_json(primeiraAba, { defval: "" });

    if (linhas.length === 0) {
      alert("Nenhuma linha encontrada na planilha.");
      return;
    }

    linhas.forEach(linhaBruta => {
      const linha = {};
      Object.keys(linhaBruta).forEach(chave => {
        linha[normalizarChave(chave)] = linhaBruta[chave];
      });
      adicionarLinhaLote(linha);
    });
  };
  leitor.readAsArrayBuffer(arquivo);

  event.target.value = ""; // permite importar o mesmo arquivo de novo, se precisar
}

async function gerarLote() {
  const linhas = document.querySelectorAll("#corpo_tabela_lote tr");

  if (linhas.length === 0) {
    alert("Adicione ao menos um funcionário ou importe uma planilha antes de gerar o lote.");
    return;
  }

  const localData = dataAtualFormatada();
  const zip = new JSZip();
  const nomesUsados = {};

  for (let i = 0; i < linhas.length; i++) {
    const celulas = linhas[i].querySelectorAll("select, input");
    const dados = {
      tipoExame: celulas[0].value,
      empregador: celulas[1].value,
      tipoIdentificacao: celulas[2].value,
      identificacao: celulas[3].value,
      empregado: celulas[4].value,
      cpf: celulas[5].value,
      funcao: celulas[6].value,
      localData
    };

    const camposFaltando = [
      { nome: "Empregador", valor: dados.empregador },
      { nome: "Identificação", valor: dados.identificacao },
      { nome: "Empregado", valor: dados.empregado },
      { nome: "CPF", valor: dados.cpf },
      { nome: "Função", valor: dados.funcao }
    ].filter(c => !c.valor.trim());

    if (camposFaltando.length > 0) {
      alert(`Linha ${i + 1}: preencha o(s) campo(s) ${camposFaltando.map(c => c.nome).join(", ")}.`);
      return;
    }

    const doc = montarPDFASO(dados);
    let nomeArquivo = nomeArquivoASO(dados);

    // Evita sobrescrever no zip caso dois funcionários tenham o mesmo nome
    if (nomesUsados[nomeArquivo]) {
      nomesUsados[nomeArquivo]++;
      nomeArquivo = nomeArquivo.replace(".pdf", `_${nomesUsados[nomeArquivo]}.pdf`);
    } else {
      nomesUsados[nomeArquivo] = 1;
    }

    zip.file(nomeArquivo, doc.output("blob"));
  }

  const conteudoZip = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(conteudoZip);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ASOs_lote_${new Date().toISOString().slice(0, 10)}.zip`;
  link.click();
  URL.revokeObjectURL(url);
}

// Preenche a data automática ao carregar a página
window.onload = () => {
  preencherDataAutomatica();
  atualizarPlaceholder();
};