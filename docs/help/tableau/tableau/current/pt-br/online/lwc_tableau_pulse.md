---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa22b41d02b3eeaaeb9e9c28947455645032b18696505effe8f76ad9b33e6849
title: Configurar o Componente da Web Lightning do Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/pt-br/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: babb45517fc3b02eec82c7769a0be6c561eb7b89c3348f168afe115f87c5cdaa
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Configurar o Componente da Web Lightning do Tableau Pulse

O Component Web Lightning do Tableau Pulse (LWC) permite que os clientes do Salesforce arrastem e soltem métricas inseridas do Tableau Pulse do Tableau Cloud nas páginas do Salesforce Lightning. O Tableau Pulse LWC oferece suporte à incorporação nas páginas de aplicativo, página inicial e registro, bem como nas páginas do Experience Cloud e na barra de utilitários do Salesforce.

Para obter instruções sobre como ativar um LWC do Tableau, adicionar uma URL confiável, configurar autenticação contínua e mapeamento de host e adicionar um componente a uma página do Lightning, consulte [Configurar o Componente da Web Lightning do Tableau](https://help.tableau.com/current/online/pt-br/lwc_seamless_auth.htm).

Depois de adicionar um LWC do Tableau Pulse à sua página do Lightning, configure os campos do componente.

Campo ComponenteDescrição<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo Componente</strong></td><td><strong>Descrição</strong></td></tr><tr><td>URL do Tableau Pulse</td><td>Este campo é obrigatório. Insira a URL da página ou métrica do Tableau Pulse que você deseja inserir.</td></tr><tr><td>ID do site</td><td>Este campo é obrigatório para autenticação contínua se não houver um mapeamento de host especificado para a URL usada no campo <strong>URL do Tableau Pulse</strong>. Se existir um mapeamento de host para o site do Tableau, o conteúdo desse campo será ignorado.</td></tr><tr><td>Altura</td><td>Altura em pixels. Quando definido como o valor padrão 0, a altura se ajusta automaticamente para melhor se adequar ao layout selecionado.</td></tr><tr><td>Layout</td><td>Determina o tamanho e o nível de detalhes exibidos. Escolha entre Completo, Compacto ou Mini.</td></tr><tr><td>Nomes de definição UAF</td><td><p><strong>Páginas de aplicativo, página inicial e registro</strong></p><p>Selecione entre as definições de declaração de UAF configuradas nas configurações de Definição de Declaração de UAF do Tableau.</p><p>Para adicionar uma definição:</p><ol><li value="1"><p>Selecione <span class="uicontrol">Selecione…</span>.</p></li><li value="2"><p>Use as setas para mover as definições disponíveis para o campo <span class="uicontrol">Selecionado</span>.</p></li><li value="3"><p>Selecione <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Páginas do Experience Cloud e a barra de utilitários do Salesforce</strong></p><p>Insira uma lista separada por vírgulas de nomes de definições de reivindicações UAF. Para copiar nomes de definições, no aplicativo Salesforce, navegue até a página de configurações <span class="uicontrol">Definição de reivindicações do Tableau UAF</span> e selecione <span class="uicontrol">Cópia</span>.</p></td></tr><tr><td>Modo de depuração</td><td>Marque a caixa para ativar o modo de depuração.</td></tr><tr><td>Forçar alternância de atualização</td><td>Ao solucionar problemas, você pode alternar essa caixa de seleção para atualizar apenas esse componente em vez de atualizar toda a página do Criador de aplicativo Lightning ou todos os componentes da página do Lightning.</td></tr><tr><td>Definir visibilidade do componente: filtros</td><td><p>Crie filtros para quando exibir o componente. Por exemplo, você pode filtrar um usuário, permissões ou formato de dispositivo específico.</p><p>Para adicionar um filtro:</p><ol><li value="1">Selecione <span class="uicontrol">Adicionar filtro</span>.</li><li value="2">Escolha <span class="uicontrol">Selecionar </span>para escolher um campo para filtrar.</li><li value="3">Conclua sua seleção e selecione <span class="uicontrol">Concluído</span>.</li><li value="4">Selecione <span class="uicontrol">Concluído</span> para salvar o filtro.</li></ol><p><strong>Importante</strong>: você deve inserir os nomes dos campos conforme definidos na fonte de dados. Por exemplo, se a fonte de dados estiver em inglês, mas os campos da fonte de dados forem traduzidos para o japonês para um usuário, o usuário deverá inserir o nome do campo original em inglês.</p></td></tr><tr><td>Filtros estáticos</td><td>Adicione filtros estáticos à métrica do Tableau Pulse (por exemplo, Region=North).</td></tr></tbody></table>

### Campos disponíveis apenas nas páginas Registro

Os campos a seguir permitem filtrar dinamicamente até dois campos. Por exemplo, você pode filtrar por “ID da conta” usando a caixa de seleção e “Estado/Província” com os filtros avançados.

Campo ComponenteDescrição

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo Componente</strong></td><td><strong>Descrição</strong></td></tr><tr><td>Filtrar por ID de registro</td><td>Usado para filtragem dinâmica da exibição usando o ID do registro. O nome do campo na fonte de dados da métrica do Pulse deve corresponder ao formato “ID, tipo, registro” e diferencia maiúsculas de minúsculas. Por exemplo, se a página do Lightning for para registros de conta, o campo na métrica do Pulse deverá ser denominado “ID da conta”.</td></tr><tr><td>Nome do filtro dinâmico do Tableau</td><td>Usado para filtragem dinâmica usando um campo específico do registro atual. Insira o nome do campo na fonte de dados da métrica do Pulse.</td></tr><tr><td>Valor do filtro dinâmico do Salesforce</td><td>Usado para filtragem dinâmica usando um campo específico do registro atual. Selecione o campo correspondente no registro do Salesforce.</td></tr></tbody></table>

## Solução de problemas do componente Tableau Pulse

Na página que contém Web Lightning Component do Tableau Pulse, selecione o ícone de engrenagem e selecione Editar página.

1. Clique no Web Lightning Component do Tableau Pulse para abrir o editor de propriedades.
2. Confirme que o campo **URL do Tableau Pulse** contém uma URL válida para uma página ou métrica do Tableau Pulse.
3. Verifique se a **ID do site** é preenchida com a ID do site do Tableau. Para encontrar a ID do site, abra a caixa de diálogo Compartilhar da pasta de trabalho ou visualize no site do Tableau.

Para obter outras informações e solução de problemas do LWC do Tableau e da autenticação contínua, consulte [Configurar o Componente da Web Lightning do Tableau](https://help.tableau.com/current/online/pt-br/lwc_seamless_auth.htm).