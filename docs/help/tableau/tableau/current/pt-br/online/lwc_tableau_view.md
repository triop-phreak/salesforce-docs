---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0e591350a7e037c4fb8474d35fe4a172ead2bd55cbaa2d71c3cf10f21160de9
title: Configurar o componente Web Lightning de exibições do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/pt-br/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a844badbfb37b0102bb61208ccf4735ce986ccccef295e2fb10ffd59abd16b78
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Configurar o componente Web Lightning de exibições do Tableau

O componente Web Lightning (LWC) de exibição do Tableau permite que os clientes do Salesforce arrastem e soltem visualizações inseridas do Tableau Cloud ou do Tableau Server nas páginas do Salesforce Lightning. O Tableau View LWC oferece suporte à incorporação nas páginas de aplicativo, página inicial e registro, bem como nas páginas do Experience Cloud.

Para obter instruções sobre como ativar um LWC do Tableau, adicionar uma URL confiável, configurar autenticação contínua e mapeamento de host e adicionar um componente a uma página do Lightning, consulte [Configurar o component Web Lightning do Tableau](https://help.tableau.com/current/online/pt-br/lwc_seamless_auth.htm).

Depois de adicionar um LWC de exibição do Tableau à sua página do Lightning, configure os campos do componente.

Campo ComponenteDescrição<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo Componente</strong></td><td><strong>Descrição</strong></td></tr><tr><td>URL para a exibição do Tableau</td><td><p>Este campo é obrigatório. Insira a URL da página ou exibição do Tableau que você deseja inserir.</p><p>Para encontrar a URL, abra uma nova guia e localize a exibição do Tableau que deseja inserir. Selecione <span class="uicontrol">Compartilhar</span> e <span class="uicontrol">Copiar link</span>.</p><p><strong>Observação: </strong>a URL deve ser para uma exibição, não uma pasta de trabalho.</p></td></tr><tr><td>Habilitar logon único</td><td>Será necessário marcar esta caixa se você estiver usando a autenticação baseada em token.</td></tr><tr><td>ID do site</td><td>Este campo é obrigatório para autenticação contínua se não houver um mapeamento de host especificado para o URL usado no campo <span class="uicontrol">Exibição do Tableau</span>. Se existir um mapeamento de host para o site do Tableau, o conteúdo desse campo será ignorado.</td></tr><tr><td>Mostrar guias</td><td>Marque a caixa se quiser mostrar guias.</td></tr><tr><td>Mostrar barra de ferramentas</td><td>Marque a caixa se quiser mostrar a barra de ferramentas.</td></tr><tr><td>Altura</td><td>Altura em pixels.</td></tr><tr><td>Parâmetros de consulta personalizados</td><td>Usado para adicionar parâmetros personalizados e para filtragem estática da exibição. Insira como FieldName=FieldValue (por exemplo, Manufacturer=3M ou Region=North).</td></tr><tr><td>Nomes de definição UAF</td><td><strong>Páginas de aplicativo, página inicial e registro</strong><p>Selecione entre as definições de declaração de UAF configuradas nas configurações de Definição de Declaração de UAF do Tableau.</p><p>Para adicionar uma definição:</p><ol><li value="1"><p>Selecione <span class="uicontrol">Selecione…</span>.</p></li><li value="2"><p>Use as setas para mover as definições disponíveis para o campo <span class="uicontrol">Selecionado</span>.</p></li><li value="3"><p>Selecione <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Páginas do Experience Cloud</strong></p><p>Insira uma lista separada por vírgulas de nomes de definições de reivindicações UAF. Para copiar nomes de definições, no aplicativo Salesforce, navegue até a página de configurações <span class="uicontrol">Definição de reivindicações do Tableau UAF</span> e selecione <span class="uicontrol">Cópia</span>.</p></td></tr><tr><td>Modo de depuração</td><td>Marque a caixa para ativar o modo de depuração.</td></tr><tr><td>Forçar alternância de atualização</td><td>Ao solucionar problemas, você pode alternar essa caixa de seleção para atualizar apenas esse componente em vez de atualizar toda a página do Criador de aplicativos Lightning ou todos os componentes da página do Lightning.</td></tr><tr><td>Definir visibilidade do componente: filtros</td><td><p>Crie filtros para quando exibir o componente. Por exemplo, você pode filtrar um usuário, permissões ou formato de dispositivo específico.</p><p>Para adicionar um filtro:</p><ol><li value="1">Selecione <span class="uicontrol">Adicionar filtro</span>.</li><li value="2">Escolha <span class="uicontrol">Selecionar </span>para escolher um campo para filtrar.</li><li value="3">Conclua sua seleção e selecione <span class="uicontrol">Concluído</span>.</li><li value="4">Selecione <span class="uicontrol">Concluído</span> para salvar o filtro.</li></ol><p><strong>Importante</strong>: você deve inserir os nomes dos campos conforme definidos na fonte de dados. Por exemplo, se a fonte de dados estiver em inglês, mas os campos da fonte de dados forem traduzidos para o japonês para um usuário, o usuário deverá inserir o nome do campo original em inglês.</p></td></tr></tbody></table>

### Campos disponíveis apenas nas páginas Registro

Os campos a seguir permitem filtrar dinamicamente até dois campos. Por exemplo, você pode filtrar por “ID da conta” usando a caixa de seleção e “Estado/Província” com os filtros avançados.

Campo ComponenteDescrição

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo Componente</strong></td><td><strong>Descrição</strong></td></tr><tr><td>Filtrar por ID de registro</td><td>Usado para filtragem dinâmica da exibição usando o ID do registro. O nome do campo na fonte de dados da exibição deve corresponder ao formato “ID, tipo, registro” e diferencia maiúsculas de minúsculas. Por exemplo, se a página do Lightning for para registros de conta, o campo na visualização deverá ser denominado “ID da conta”.</td></tr><tr><td>Nome do filtro dinâmico do Tableau</td><td>Usado para filtragem dinâmica usando um campo específico do registro atual. Insira o nome do campo na fonte de dados da visualização.</td></tr><tr><td>Valor do filtro dinâmico do Salesforce</td><td>Usado para filtragem dinâmica usando um campo específico do registro atual. Selecione o campo correspondente no registro do Salesforce.</td></tr></tbody></table>

## Solução de problemas do componente de exibição do Tableau

Na página que contém o componente Web Lightning da exibição do Tableau, selecione o ícone de engrenagem e selecione Editar página.

1. Clique no componente Web Lightning de exibição do Tableau para abrir o editor de propriedades.
2. Confirme que o campo **URL para a visualização do Tableau** contém uma URL válida para uma exibição do Tableau (não uma pasta de trabalho). Abra a caixa de diálogo Compartilhar para uma exibição do Tableau e escolha Copiar link.
3. A caixa de seleção Habilitar logon único deve ser selecionada.
4. Verifique o campo ID do site se nenhum mapeamento de host tiver sido salvo para este site. **Observação**: o campo ID do site será ignorado se um mapeamento de host for definido para o site.

- Para o Tableau Cloud, o campo deve ser preenchido com a ID do local copiada da caixa de diálogo Compartilhar da visualização inserida do Tableau.
- Para o Tableau Server, o campo deve estar vazio.

Para obter outras informações e solução de problemas do LWC do Tableau e da autenticação contínua, consulte [Configurar o component Web Lightning do Tableau](https://help.tableau.com/current/online/pt-br/lwc_seamless_auth.htm).