# Gerador de Solicitações de Exames Ocupacionais

Ferramenta web para o Departamento Pessoal gerar solicitações de exames ocupacionais em PDF, uma por vez ou em lote. **A ferramenta gera o encaminhamento para a clínica, não emite o Atestado de Saúde Ocupacional (ASO).**

[**Abrir a aplicação**](https://gerador-de-solicita-o-de-aso.vercel.app) · Use dados fictícios ao experimentar.

## Por que criei este projeto

No escritório de contabilidade, as solicitações de exame admissional eram montadas manualmente no Word. Criei este formulário para padronizar os campos do encaminhamento e evitar remontar o documento a cada solicitação. Para várias pessoas, o modo em lote permite revisar os dados na mesma tela e baixar todos os PDFs em um único arquivo ZIP.

## Como usar

### Solicitação individual

1. Escolha o tipo de exame: admissional, demissional, mudança de função ou retorno ao trabalho.
2. Preencha os dados do empregador (CNPJ, CPF ou CAEPF) e do empregado (nome, CPF e função). Confira o local e a data.
3. Clique em **Gerar PDF** para baixar a solicitação.

### Solicitações em lote

1. Clique em **+ Adicionar Funcionário** para preencher os dados manualmente ou em **Importar Planilha** para carregar um arquivo `.xlsx` ou `.csv`. O aplicativo usa a primeira aba da planilha.
2. Revise os dados e o tipo de exame de cada pessoa na tabela. Se faltar um campo obrigatório, a ferramenta informa qual linha precisa de correção.
3. Clique em **Gerar PDFs em Lote (.zip)**. O ZIP contém um PDF por linha. O local e a data do lote são preenchidos automaticamente com Palmeiras de Goiás e a data do dia.

Use estes cabeçalhos na primeira linha, com uma solicitação por linha:

```csv
tipo_exame,empregador,tipo_identificacao,identificacao,empregado,cpf,funcao
ADMISSIONAL,Empresa Exemplo,CNPJ,00.000.000/0000-00,Pessoa Exemplo,000.000.000-00,Auxiliar Administrativo
```

No Excel, mantenha `identificacao` e `cpf` como texto para preservar zeros à esquerda. O app verifica preenchimento, mas não valida se CPF ou CNPJ é válido.

## Tecnologias e execução local

- **HTML, CSS e JavaScript** para o formulário e os fluxos de preenchimento.
- **jsPDF** para gerar PDFs, **SheetJS** para ler planilhas e **JSZip** para empacotar os arquivos, tudo no navegador.
- **Vercel** para hospedagem.

Para executar localmente, baixe ou clone o repositório e abra [`index.html`](index.html) no navegador. Não é preciso instalar dependências nem configurar um servidor, mas é necessário acesso à internet para carregar as bibliotecas externas. O formulário, a importação e a geração de arquivos não usam um servidor para processar os dados. Não publique planilhas ou PDFs com dados reais de funcionários.

## Autor

[Nathan Lopes](https://github.com/Nathann-lp) · Projeto criado a partir de uma rotina real de Departamento Pessoal.
