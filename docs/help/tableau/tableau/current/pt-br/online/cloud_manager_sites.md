---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85e883118b81185b5da38771d4d40f4e0c4179ca298422c2e72e6d92467b5b50
title: Adicionar, renomear, excluir ou ativar sites
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f45a6433925055458d16ce8269301c214567b1887717f29fd13cb91b907cbdd
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar, renomear, excluir ou ativar sites

No Tableau Cloud Manager (TCM), os sites que você gerencia correspondem aos sites do Tableau Cloud na sua organização. Por padrão, um locatário contém até 3 sites, mas essa capacidade aumenta com diferentes tipos de licença – até 10 sites com uma licença [Enterprise](https://help.tableau.com/current/online/pt-br/to_tab_enterprise_features.htm) e um máximo de 50 com uma licença [Tableau+](https://help.tableau.com/current/online/pt-br/to_tab_plus_features.htm).

**Observação:** os clientes do programa piloto de vários sites não estão qualificados para gerenciar vários sites usando o Tableau Cloud Manager. Para obter mais informações sobre a disponibilidade de recursos, entre em contato com seu representante de conta do Tableau.

A página Sites contém dados de cada site do seu locatário, incluindo localização do site, contagem de usuários e uso de armazenamento. O TCM permite gerenciar sites e usuários, mas não se estende à governança de conteúdo e configurações do site. Esses recursos são reservados para usuários com função de administrador de site, que possuem o acesso e as permissões necessárias no nível do site.

Este tópico orienta você nas etapas para adicionar novos sites e modificar os existentes no TCM.

## Adicionar sites

Como administrador de nuvem, você pode expandir os recursos da sua organização no Tableau Cloud adicionando novos sites. A Tableau recomenda a criação de sites quando você precisar gerenciar um conjunto exclusivo de usuários e seu conteúdo separadamente de outros. Considere criar um site para os seguintes cenários:

- **Separação de ambiente:** para diferenciar entre ambientes de desenvolvimento, teste e produção.
- **Isolamento do projeto:** para projetos que exigem confidencialidade ou são independentes de projetos existentes.
- **Requisitos regionais:** ao expandir para novas regiões ou para cumprir leis específicas de residência de dados e privacidade.

Para adicionar um site, siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Na guia Sites, clique em Novo site.
3. Preencha os campos na caixa de diálogo Novo site:
    
    ![](/tableau/current/pt-br/online/pt-br/Img/tcm_sites_new.png)
    
    1. **Nome do site:** um nome para o site do Tableau Cloud. O nome do site pode ser o nome da sua organização ou de uma equipe específica, como Vendas ou Marketing. Fornecer um nome descritivo permite que os usuários entendam rapidamente a finalidade do site.
        
        - Deve ser exclusivo dentro do Tableau Cloud Manager (TCM) e do pod Tableau Cloud que hospeda o locatário.
        - Pode conter apenas letras Unicode, números e caracteres `!@$%*.?-_,'()&/:#`.
        - Não deve exceder 80 caracteres.
    2. **URI do site:** o identificador uniforme de recursos (URI) que os usuários inserem para entrar no site.
        
        - Deve ser exclusivo em todos os pods Tableau Cloud.
        - Só pode conter letras (`A-Z`, `a-z`), números (`0-9`), hifens (`-`) ou sublinhados (`_`).
        - Deve começar e terminar com uma letra ou número.
    3. **Localização do site:** a região ou pod onde o site do Tableau Cloud está hospedado. Sugerimos selecionar o local mais próximo da sua base de usuários.
    4. **Administrador inicial do site:** endereço de e-mail do administrador inicial do site. Para acessar análises e configurações do site, adicione-se como administrador inicial do site. Outros administradores do site podem ser adicionados posteriormente.
4. Revise os valores e clique Criar.

O administrador inicial do site recebe um email com etapas para fazer login no site. Para obter mais informações, consulte [Entrar no Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_signin.htm).

### Modificar a autenticação de site

A autenticação do site só pode ser configurada pelos administradores do site, diretamente no nível do site. Se você for um administrador de nuvem, também deverá ter privilégios de administrador do site para alterar as configurações de autenticação. Para obter mais informações, consulte [Configurar a autenticação para sites do Tableau Cloud](https://help.tableau.com/current/online/pt-br/cloud_manager_auth.htm#configure-site-auth).

### Não é possível adicionar um novo site

Ao adicionar um site ao seu locatário, você vê o seguinte erro:

_“O site não pôde ser criado porque não há capacidade disponível. Edite os limites de site padrão ou personalize os limites de nuvem e tente novamente.”_

Esse problema pode ocorrer quando não há capacidade mínima suficiente disponível para criar o novo site. Cada site no locatário requer uma alocação mínima de capacidade para ser executado. Para resolver esse problema, revise a tabela de limites mínimos de capacidade (que são definidos pelo Tableau) e disponibilize mais capacidade para o novo site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de capacidade</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite mínimo de capacidade</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de extração</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extração</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de assinatura</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicação&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de fluxo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API do VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizações (se licenciado com modelo baseado em capacidade)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Resumos do Pulse (se licenciado com modelo baseado em capacidade)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Para disponibilizar mais capacidade, considere transferir a capacidade de outros locais para disponibilizar mais capacidade não alocada.

1. Faça logon no [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como um administrador de nuvem.
2. No painel de navegação à esquerda, navegue até a página Capacidades.
3. Na página Capacidades, clique no botão Personalizar limites de site.
4. Identifique o site e os tipos de capacidade mais livres que você pode disponibilizar.
5. Insira um valor ou selecione o botão de seta para baixo próximo ao tipo de capacidade para reduzir o limite de capacidade.
6. Quando terminar, clique em Salvar.

Depois de disponibilizar alguma capacidade personalizando os limites de capacidade, adicione o novo site novamente. Para obter mais informações sobre como adicionar sites, consulte [Adicionar, renomear, excluir ou ativar sites](#).

## Renomear sites

É possível renomear os sites para que reflitam as alterações organizacionais. Renomear um site atualiza o identificador uniforme de recursos (URI) do site, que invalida referências de site existentes.

**Importante:** a alteração do nome de um site é um processo holístico que afeta o acesso a todo o conteúdo do site. Após a alteração, instrua os administradores e usuários do site a atualizarem seus indicadores, exibições inseridas e aplicativos externos com o novo URI do site.

Renomeie um site de teste primeiro para entender o impacto. O teste verifica o funcionamento dos links e aplicativos e fornece tempo para preparar os usuários antes de renomear os sites de produção.

Para renomear um site, siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Na guia Sites, selecione o site que você deseja renomear.
3. Clique no menu Ações ou ícone de reticências (**...**) e selecione Renomear.
4. Preencha os campos na caixa de diálogo Renomear site:
    
    1. **Novo nome do site:** o novo nome para o site do Tableau Cloud.
        
        - Deve ser exclusivo dentro do Tableau Cloud Manager (TCM) e do pod Tableau Cloud que hospeda o locatário.
        - Pode conter apenas letras Unicode, números e caracteres `!@$%*.?-_,'()&/:#`.
        - Não deve exceder 80 caracteres.
    2. **Novo URI do site:** o novo URI que os usuários inserem para fazer logon no site. Este URI é atualizado automaticamente para corresponder ao novo nome de site, mas você pode inserir um valor personalizado.
        
        - Deve ser exclusivo em todos os pods Tableau Cloud.
        - Só pode conter letras (`A-Z`, `a-z`), números (`0-9`), hifens (`-`) ou sublinhados (`_`).
        - Deve começar e terminar com uma letra ou número.
5. Revise os valores e clique Renomear.

## Excluir sites

A exclusão de um site o desativa imediatamente e agenda sua exclusão após 30 dias. Durante esse período, o site fica inacessível aos usuários, mas você pode reativá-lo a qualquer momento dentro do período de 30 dias. Antes de prosseguir com a exclusão, certifique-se de que os administradores do site tenham notificado os proprietários de conteúdo para fazer backup de todas as pastas de trabalho e fontes de dados necessárias. A exclusão do site é irreversível após o período de 30 dias e todo o conteúdo publicado será removido permanentemente.

**Observação:** caso você exclua acidentalmente um site, aguarde até 24 horas para que a operação seja concluída antes de tentar reativar o site.

Para excluir um site, siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Vá para a guia Sites e selecione o usuário que você quer excluir.
3. Clique no menu Ações ou ícone de reticências (**...**) e selecione Excluir.
4. Na caixa de diálogo de confirmação, clique em Excluir. Uma notificação é exibida indicando que o site está agendado para exclusão.

Depois que um site é agendado para exclusão, ele reflete o status “Exclusão pendente” e é removido da página Sites no Cloud Manager após a exclusão. Para visualizar os dias restantes antes da exclusão, passe o mouse sobre o ícone de informações na coluna Status.

![](/tableau/current/pt-br/online/pt-br/Img/tcm_sites_delete_info.png)

## Ativar sites

Os administradores de nuvem podem ativar um site agendado para exclusão dentro do período de 30 dias para evitar a remoção permanente e garantir disponibilidade contínua.

Para ativar um site, siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Vá para a guia Sites e selecione o usuário que você quer ativar.
3. Clique no menu Ações ou ícone de reticências (**...**) e selecione Ativar.
4. Na caixa de diálogo de confirmação, clique em Ativar.

Depois que um site é ativado, ele reflete um status “Ativo” e estará acessível aos usuários novamente. A ativação do site preserva todas as pastas de trabalho e fontes de dados existentes sem quaisquer alterações.

### Ativação do usuário e funções de site

Ao ativar um site, os usuários são restaurados às funções que ocupavam antes de o site ser agendado para exclusão. Se não houver licenças suficientes disponíveis, como quando outros sites consomem licenças durante o estado suspenso, os usuários serão adicionados até que a contagem de licenças disponíveis se esgote. Quaisquer usuários restantes não estão licenciados no site.

Para licenciar os usuários afetados, ajuste os limites de função do site entre sites. Para obter mais informações, consulte [Gerenciar os limites das funções de site](https://help.tableau.com/current/online/pt-br/cloud_manager_site_role_limit.htm).