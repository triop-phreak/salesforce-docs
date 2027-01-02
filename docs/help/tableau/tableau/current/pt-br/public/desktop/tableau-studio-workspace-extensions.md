---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 759cb859c386e2dd590c0752ba3cc4e5c1b3127f97ea2e9d1225c61aaa1e5f82
title: Usar extensões do espaço de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 586253a7ead5aec21fd9ac46504e37e1d2ed0ef024681ae95671b1d3b27444bf
description: Operando no nível do espaço de trabalho, e não em pastas de trabalho individuais, as extensões de espaço de trabalho permitem personalizar o Tableau Studio adicionando aplicativos de painel lateral
---
[Pular para o conteúdo principal](#main-content)

# Usar extensões do espaço de trabalho

Operando no nível do espaço de trabalho, e não em pastas de trabalho individuais, as extensões de espaço de trabalho permitem personalizar o Tableau Studio adicionando aplicativos de painel lateral.

Ao contrário das extensões de painel e das extensões de visualização, que se aplicam a um único painel ou planilha, as extensões de espaço de trabalho permitem conectar ferramentas externas ao seu fluxo de trabalho e adicionar recursos de criação personalizados.

## Adicionar uma extensão de espaço de trabalho

As extensões de espaço de trabalho podem ser importadas como uma coleção de extensões ou recursos do DataApp compartilhados por outros usuários do Tableau como um arquivo de pacote do Tableau ou podem ser adicionadas individualmente ao Meu repositório do Tableau na pasta Extensões.

### Uma extensão de espaço de trabalho independente

1. Baixe o arquivo .trex da extensão na pasta Extensões no Meu repositório do Tableau.
2. No Tableau Studio, selecione Extensões e, em seguida, Adicionar extensão de espaço de trabalho.
3. Navegue até a pasta Repositório do Tableau, selecione a extensão e, em seguida, pressione Abrir.

A extensão é carregada no seu espaço de trabalho e um ícone aparece na barra de ferramentas.

### Uma extensão de espaço de trabalho como parte de um pacote

Os pacotes permitem agrupar conteúdo da Web com DataApps e extensões, como extensões de espaço de trabalho, visualização e painel, diretamente em um arquivo .tpkg para simplificar o compartilhamento.

1. Baixe o arquivo de pacote na pasta Repositório do Tableau.
2. No Tableau Studio, selecione Arquivo e depois Importar pacote.
3. Navegue até a pasta Repositório do Tableau, selecione o pacote e pressione Abrir.

O pacote é carregado no seu espaço de trabalho e um ícone aparece na barra de ferramentas.

## Gerenciar extensões do espaço de trabalho

É possível excluir ou desativar as extensões do espaço de trabalho a qualquer momento.

1. No Tableau Studio, selecione Extensões e, em seguida, Gerenciar extensões do espaço de trabalho.
2. Na caixa de diálogo aberta, encontre a extensão do espaço de trabalho.
3. Para desativar a extensão, mude o botão habilitado para desativado e depois pressione OK.
4. Para excluir a extensão, selecione o ícone da lixeira à direita da extensão.
5. Na caixa de diálogo de confirmação exibida, pressione Sim para confirmar a exclusão.

**Observação**: a remoção de uma extensão do espaço de trabalho não apagará os arquivos .trex ou .tpgk armazenados no Repositório do Tableau.Para manter um espaço de trabalho organizado, sugerimos revisar e limpar periodicamente os arquivos nesta pasta.