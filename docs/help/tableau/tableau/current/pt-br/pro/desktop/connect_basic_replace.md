---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f834257eafca07325e5fecb1a76427187672369f8c6f05e22263fd8e569c95f
title: Substituir fontes de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc78ff9a66db9ba27e4af66d012ced8e40e432adf94562c953135737098298b0
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Substituir fontes de dados

**Observação:** a substituição de uma fonte de dados não é compatível com o Tableau Cloud ou o Tableau Server e deve ser feito no Tableau Desktop.

Os usuários podem atualizar uma pasta de trabalho ou planilha com uma fonte de dados diferente. A substituição de uma fonte de dados não mescla ou edita as fontes de dados. Ela redireciona campos usados na planilha a serem mapeados para campos correspondentes na nova fonte de dados. Todos os campos que o usuário cria na fonte de dados _original_ são copiados para a nova fonte de dados. Os campos que não estão incluídos na fonte de dados original precisarão ser copiados e colados manualmente na _nova_ fonte de dados antes de substituir a antiga. Quando você substitui uma fonte de dados, as estruturas de pastas não são copiadas.

As duas fontes de dados não precisam ser idênticas, as diferenças entre elas afetarão as planilhas na pasta de trabalho e os campos na exibição. Qualquer campo, grupo, conjunto e campo calculado que não existir na nova fonte de dados (ou tiver um nome diferente) será removido do painel Dados. Para obter informações sobre como substituir referências de campo para corrigir campos inválidos, consulte [Editar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/howto_connect.htm).

### Substituir uma fonte de dados

Conclua as etapas a seguir para substituir uma fonte de dados.

1. Abra uma pasta de trabalho que se conecta à fonte de dados _original_.
2. Selecione Dados > Nova fonte de dados e conecte-se à _nova_ fonte de dados.
3. Na página da fonte de dados, arraste uma tabela para a tela e configure a fonte de dados (se não for feito de forma automática).
4. Vá para a guia de planilha e selecione Dados > Substituir fonte de dados.
    
    **Observação:** Você deve deixar ao menos um campo na exibição para que a opção Substituir Fonte de dados fique disponível.
    
    ![Um menu suspenso de opções para gerenciar fontes de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/connect_basic_replace1.png)
5. Na caixa de diálogo Substituir fonte de dados, selecione a fonte de dados Atual e a fonte de dados Substituição.
6. (opcional) No campo **Atual**, marque a caixa de seleção para substituir apenas a planilha atual.
7. Ao terminar, selecione OK.

Todas as planilhas, painéis e histórias que usavam a conexão _original_ são atualizados para usar a _nova_ fonte de dados. Clique em Desfazer na barra de ferramentas para reverter a alteração e retornar à fonte de dados original.

**Observação:** você pode substituir uma fonte de dados por outra quando ambas forem relacionais ou cubos (multidimensionais). No Tableau, as fontes de dados cubo são compatíveis apenas com o Windows.

### Substituir a fonte de dados por uma única planilha

Se desejar substituir a fonte de dados de uma única planilha, marque a caixa de seleção Substituir apenas a planilha atual.

![](/tableau/current/pt-br/pro/desktop/pt-br/Img/replace_datasource.png "Caixa de diálogo Substituir fonte de dados com caixa de seleção marcada para substituir somente a planilha atual")

## Fontes de dados publicadas

Quando os usuários publicam uma fonte de dados de uma pasta de trabalho, a pasta de trabalho atual no Tableau Desktop é automaticamente conectada à fonte de dados publicada, e fecha a fonte de dados local. Para obter mais informações sobre a publicação de fonte de dados, consulte [Publicar uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm).