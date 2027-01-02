---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afaabc334e5e09240de4a5600551f9b4e0d3a22a3caf4ce0dcb95fa57bee50c5
title: Trabalhar com revisões de conteúdo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/qs_revision_history.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/qs_revision_history.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a760f3d43e876ad0946363c469b97bd36c649636bf81ac551d4c7bc0e5004aa
description: Work with content revisions to view and restore previous versions.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Trabalhar com revisões de conteúdo

Quando você publica uma pasta de trabalho ou uma fonte de dados, uma versão é salva no histórico de revisões do Tableau Server e Tableau Cloud.É possível reverter para uma versão anterior a qualquer momento.

## Permissões necessárias do histórico de revisões

Para acessar o histórico de revisões, você deve ter uma função no site de Creator ou Explorer (pode publicar), além das seguintes permissões, dependendo do tipo de conteúdo: 

- Projeto: Visualizar e Salvar
- Pastas de trabalho no projeto: Visualizar, Salvar e Baixar pasta de trabalho/Salvar como
- Fontes de dados no projeto: Visualizar, Salvar e Baixar fonte de dados

Para conexões virtuais no projeto, você deve ter uma função de site Creator e as permissões Exibir e Substituir.Consulte "Usar uma conexão virtual" na ajuda do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_vconn_use.htm) ou [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_vconn_use.htm) para obter detalhes.(As conexões virtuais requerem Data Management.Consulte [Sobre o Data Management](https://help.tableau.com/current/online/pt-br/dm_overview.htm) para obter detalhes.)

## Publicar conteúdo

No Tableau Desktop, clique em Servidor > Publicar pasta de trabalho ou Servidor > Publicar fonte de dados.Faça alterações na pasta de trabalho ou na fonte de dados e publique novamente no mesmo projeto, com o mesmo nome.(Você precisará confirmar que deseja substituir o conteúdo existente.)

Você também pode salvar as revisões da pasta de trabalho ao editar e salvar uma pasta de trabalho na interface de criação na Web do Tableau Server e do Tableau Cloud.

![Caminho do servidor do Tableau para publicar a pasta de trabalho.](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_publish.png)

## Visualizar o histórico de revisões

- Clique no menu de ações (**...**) para obter uma pasta de trabalho ou fonte de dados, em seguida, em Histórico de revisões.
    
    A imagem a seguir mostra um histórico de revisão da pasta de trabalho.
    
    ![Uma tabela do histórico de revisão, incluindo o número da revisão, a editora e a data de publicação.](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_action.png)

## Gerenciar revisões

### Pré-visualizar uma revisão de pasta de trabalho

- No menu de ações de uma revisão (**...**), selecione Visualizar.
    
    ![Menu de contexto para uma revisão com opção de visualizar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_preview.png)
    
    Caso uma visualização esteja disponível, ela será aberta em uma nova guia no navegador.Para as pastas de trabalho que você não pode visualizar no servidor, como as com as conexões de dados OAuth , é possível baixar a revisão e abri-la no Tableau Desktop.

### Baixar uma revisão de pasta de trabalho ou de fonte de dados

1. No menu de ações de uma revisão (**...**), selecione Baixar.
    
    ![Menu de contexto para uma revisão com opção de baixar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_download.png)
2. Abra o arquivo baixado no Tableau Desktop.

### Adicionar notas a uma revisão de pasta de trabalho ou fonte de dados

Ajude outras pessoas a entender as alterações feitas em uma pasta de trabalho ou fonte de dados adicionando notas a uma revisão.Qualquer usuário que possa acessar o histórico de revisões pode adicionar notas a uma revisão.Não é necessário ser o proprietário da pasta de trabalho ou da fonte de dados para adicionar notas.

1. No menu de ações de uma revisão (**.****.****.**), selecione Atualizar notas.
    
    ![Menu de contexto para uma revisão com a opção de atualizar notas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_notes.png)
2. Insira suas notas sobre essa revisão.
3. Selecione Atualizar.

### Restaurar uma revisão de pasta de trabalho

- No histórico de revisões, selecione uma revisão e clique em Restaurar.
    
    ![Opção para restaurar uma revisão anterior da pasta de trabalho.](/tableau/current/pt-br/pro/desktop/pt-br/Img/revihistory_restore.png)
    
    A versão restaurada se torna a versão atual.
    
    **Observação**: se a revisão não puder ser restaurada diretamente no servidor, baixe a revisão, abra-a no Tableau Desktop e, em seguida, republique-a.

### Restauração de pastas de trabalho que exijam credenciais de banco de dados

Se uma pasta de trabalho usa uma conexão de dados em tempo real que solicita um nome de usuário e uma senha, há a opção de inserir credenciais para a conexão.Se a pasta de trabalho usa uma fonte de dados com várias conexões, talvez seja necessário fornecer as credenciais para cada conexão.

Se uma pasta de trabalho usar extrações de dados com atualizações agendadas e credenciais inseridas, será necessário editar a conexão de dados para fornecer as credenciais.

### Restaurar uma revisão de fonte de dados

Por diversos motivos, por exemplo, as extrações geralmente estão em agendas de atualização, uma revisão anterior de uma fonte de dados não incluirá a extração como foi publicada no momento.Para restaurar a extração, você pode baixar a revisão anterior da fonte de dados (no formato .tdsx), abri-la no Tableau Desktop e publicar novamente a extração.

Para obter mais informações, consulte [Alterações e exclusões de dados](#data-changes), em [Possíveis problemas do histórico de revisões](#more-notes).

1. Entre no ambiente de edição na Web do Tableau Server ou do Tableau Cloud, navegue até a fonte de dados e abra o histórico de revisões.
2. No menu de ações de uma revisão (**...**), clique em Baixar.
    
    ![Captura de tela do menu Download](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_download.png)
3. Abra o arquivo baixado no Tableau Desktop e republique-o com o mesmo nome, no mesmo local do seu site no Tableau Server ou Tableau Cloud (confirmando a substituição da versão existente).
    
    A versão carregada se torna a verão mais atual.

### Excluir do histórico uma revisão de pasta de trabalho ou fonte de dados

1. No menu de ações de uma revisão (**...**), clique em Excluir.
    
    A lista do histórico de revisões é atualizada para indicar que uma revisão foi excluída.
    
    ![Uma tabela de histórico de revisão para uma pasta de trabalho chamada "Previsão".](/tableau/current/pt-br/pro/desktop/pt-br/Img/revhistory_deleted.png)

## Possíveis problemas do histórico de revisões

### Sobregravação do conteúdo com o mesmo nome

Caso um autor diferente publique uma pasta de trabalho ou fonte de dados com o mesmo nome, o autor mais recente se torna o proprietário do conteúdo e pode ver todo o histórico de revisões.

### Alterações e exclusões de dados

- Pastas de trabalho e fontes de dados são baixadas com a configuração mais recente da extração ou conexão de dados.Se o modelo de dados ou a conexão de dados tiver sido alterada entre as revisões, talvez seja necessário atualizar a pasta de trabalho ou fonte de dados baixada.
- Revisões de pastas de trabalho e fontes de dados que usam arquivos .xls ou .csv são salvas com uma amostra daqueles dados.
- As revisões são salvas para arquivos .hyper com uma conexão direta.As revisões não são salvas para extrações.
- Se uma pasta de trabalho ou fonte de dados for excluída de um site, todas as revisões também serão excluídas.

### Ativação e desativação do histórico de revisão

No Tableau Server, os administradores de servidor podem desabilitar o histórico de revisões para sites específicos.

Se o histórico de revisões tiver sido ativado e, depois, desativado, as revisões serão retidas e novas versões sobrescreverão as versões mais recentes.Se o histórico de revisão for ativado novamente, a numeração de versão será iniciada pela última revisão salva.

Caso seja um administrador do Tableau Server, consulte [Habilitar usuários para salvar o histórico de revisões](https://help.tableau.com/current/server/pt-br/revision_history_maintain.htm "Abre o artigo vinculado em uma nova guia do navegador") para obter mais informações sobre as configurações do histórico de revisões.