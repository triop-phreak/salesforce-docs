---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7ef8ba4d1ab5bd7a80c2dfd2ca772473f9fd707043ca74aba607afeeda294d8
title: Gerenciar propriedade de conteúdo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e79772afe8f9417c96ef07c13dec9c753b2a46cfa41408ccdf6e2c80ae95ef20
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar propriedade de conteúdo

Ao publicar uma fonte de dados, pasta de trabalho, ou fluxo no Tableau Server ou criar um projeto, você se torna o _proprietário_. Um proprietário de conteúdo, líder de projeto com função de site adequada ou administrador pode alterar a propriedade de um ativo de conteúdo. Depois que a propriedade for alterada, o proprietário original não tem nenhuma conexão especial com o item do conteúdo, e sua capacidade de acessá-lo é determinada pelas permissões dele no projeto ou no item.

## Quem pode alterar ou receber a propriedade, por tipo de conteúdo

Poder alterar ou receber propriedades depende de suas permissões e de seu relacionamento com o ativo de conteúdo, conforme descrito na tabela a seguir.

**Observação:** o acesso completo de líder de projeto está disponível apenas com algumas funções de site. Para obter informações, consulte [Administração no nível do projeto](https://help.tableau.com/current/server-linux/pt-br/projects.htm#project-admin).

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Tipo de ativo de conteúdo</b></td><td><b>Quem pode alterar propriedades</b></td><td><b>Quem pode receber propriedades</b></td></tr><tr><td><p><strong>Projetos de nível superior</strong></p></td><td><ul><li>Administrador de servidor<sup>1</sup></li><li>Administrador de site</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (pode publicar)</li></ul></td></tr><tr><td><p><strong>Projetos secundários (aninhados)</strong></p></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário do projeto</li></ul></td><td><p>Qualquer administrador ou proprietário, <i>excluindo</i> <span class="mc-variable Variables.sku-explorer variable">Explorer</span> e <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Pastas de trabalho e fontes de dados</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário de pasta de trabalho ou fonte de dados</li><li>O líder ou proprietário do projeto que contém o item</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (pode publicar)</li></ul></td></tr><tr><td><strong>Métricas</strong> (O recurso Métricas herdado foi descontinuado em fevereiro de 2024 para o Tableau Cloud e na versão 2024.2 do Tableau Server. Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/metrics_create.htm">Criar e solucionar problemas de métricas (descontinuado)</a>.)</td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário da métrica</li><li>O líder ou proprietário do projeto que contém o item</li></ul></td><td><p>Qualquer administrador ou usuário do site, <i>excluindo</i> <span class="mc-variable Variables.sku-explorer variable">Explorer</span> e <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Fluxos</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário do fluxo (2025.2 e posterior)</li></ul></td><td><ul><li><p>Administrador de servidor</p></li><li><p>Administrador de site</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Observação</b>: a partir da versão 2025.1, os administradores do servidor e do site só podem alterar o proprietário para eles próprios.</p></td></tr><tr><td><strong>Funções de dados</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário de função de dados</li><li>O líder ou proprietário do projeto que contém o item</li></ul></td><td><p>Qualquer administrador ou usuário do site, excluindo <span class="mc-variable Variables.sku-explorer variable">Explorer</span> e <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Coleções</strong></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário da coleção</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>Conexões virtuais</strong><sup>2</sup></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Proprietário da conexão virtual</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador de site</li><li>Creator</li></ul></td></tr></tbody></table>

1 A função no site “Administrador do servidor” se aplica apenas ao Tableau Server; não ao Tableau Cloud.

2 Conexões virtuais requerem Data Management. Consulte [Sobre Data Management](https://help.tableau.com/current/server-linux/pt-br/dm_overview.htm) para obter detalhes. Observe que para editar uma conexão virtual, você deve ter as credenciais do banco de dados.

## Considerações para a alteração da propriedade de conteúdo

- Antes de remover um usuário do Tableau Server, tenha certeza de que ele não é proprietário de nenhum ativo de conteúdo.
    - Se o usuário não for proprietário de conteúdo, primeiro, reatribua a propriedade desses ativos antes de excluir o usuário. Caso contrário, a função no site dos ativos será definida como Não licenciado, mas não será excluída, e apenas um administrador poderá executar determinadas ações nesse conteúdo. Reatribua a propriedade de pastas de trabalho ou fontes de dados com credenciais incorporadas antes de definir a função de site do usuário como Não licenciado ou excluir o usuário.
    - Se você alterar a propriedade de uma pasta de trabalho, fonte de dados ou fluxo que inclua credenciais incorporadas para se conectar a dados subjacentes, as credenciais incorporadas serão excluídas e você precisará se autenticar novamente para se conectar.
    
    **Nota:** isso não se aplica a credenciais inseridas que usam chaves gerenciadas. Nesses casos, as credenciais são preservadas mesmo após a alteração de propriedade.
    
    As conexões com fontes de dados publicadas são autenticadas usando o proprietário do fluxo original e autorizadas com base em suas permissões. O novo proprietário precisaria das permissões de leitura/gravação necessárias para essa fonte de dados. Caso contrário, o fluxo falharia ao tentar se conectar ou gravar na fonte de dados.
    
    - A propriedade das fontes de dados de entrada ou saída para um fluxo também pode precisar ser transferida para o novo proprietário ou suas permissões para a fonte de dados podem precisar ser atualizadas.
    - Para atualizar suas credenciais inseridas basta editar as informações de conexão no Tableau Server. Para obter mais informações, consulte [Editar conexões](https://help.tableau.com/current/server-linux/pt-br/connections_modify.htm). Para fluxos, você pode abrir e editar o fluxo na criação na Web do Tableau Prep e republicá-lo com as novas credenciais.
- Você só pode transferir a propriedade em fluxos publicados. Não é possível alterar a propriedade de rascunhos do fluxo.
- Se você não bloquear as permissões para os projetos, garanta que os usuários aos quais fornece conteúdo saibam suas diretrizes de permissões, ou sua conta para permissões ao alterar a propriedade. Em projetos desbloqueados, por padrão, os proprietários do conteúdo podem definir permissões em seu conteúdo. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#LockProject).
- Embora seja possível alterar o proprietário de uma métrica para um usuário com uma função de site de Viewer ou Explorer, isso não é recomendado, pois fará com que a atualização da métrica seja suspensa. Uma função de site de Creator ou Explorer (pode publicar) é necessária para atualizar, substituir ou excluir uma métrica.

## Alterar o proprietário de um recurso de conteúdo

1. Faça login no ambiente da Web do Tableau Server e, no menu de navegação, selecione Explorar.
2. Navegue até o conteúdo que você quer atribuir a outra pessoa.
    - Se desejar reatribuir vários do mesmo tipo de conteúdo, como várias pastas de trabalho, por exemplo, selecione o tipo de conteúdo do menu suspenso.
    - Se desejar reatribuir vários itens dentro do mesmo projeto, navegue até o projeto.
        
        Se não tiver certeza de onde encontrar um projeto secundário, exiba os filtros e selecione Mostrar todos os projetos.
    - Se você quiser reatribuir vários itens de conteúdo com o mesmo proprietário, encontre o usuário em página Usuários.
3. Selecione os itens que você deseja reatribuir e selecione Ações > **Alterar proprietário**.
    
    Os outros comandos de menu exibidos dependem do tipo de conteúdo.
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/owner_wkbks_change.png)
4. Digite o nome do usuário ou selecione-o na lista.
    
    ![Um formulário para alterar o proprietário de pastas de trabalho e fluxo selecionados.](/tableau/current/pt-br/server-linux/pt-br/Img/owner_change_256.png)
5. Selecione **Alterar proprietário**.