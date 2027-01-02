---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7bb211ab74add7185ffcbb6b2e37678c5045693043dd2cc95c482c3d919310a
title: Migrar conexões virtuais
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62b21c59872eea7eb57b5e674238f6d893f82cb202e1509627bb540574f4c8dc
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Migrar conexões virtuais

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

Se sua organização depende de conexões virtuais no Tableau Server, você deverá migrá-las antes de continuar. Se você não tiver conexões virtuais configuradas para o Tableau Server, ignore este procedimento.

A migração de conexões virtuais do Tableau Server para o Tableau Cloud é um processo manual. Você deve recriar a conexão virtual (ou a fonte de dados publicada e a conexão virtual) no site do Tableau Cloud, substituir a fonte de dados em cada pasta de trabalho pela nova conexão virtual e, em seguida, copiar/colar quaisquer fórmulas de cálculo da fonte de dados da pasta de trabalho original para o atualizado.

**Etapa 1: recrie e teste a conexão virtual em Tableau Cloud**

Consulte [Criar uma conexão virtual](https://help.tableau.com/current/online/pt-br/dm_vconn_create_conn.htm).

**Etapa 2: recriar fontes de dados publicadas criadas com a conexão virtual**

Você precisará recriar todas as fontes de dados publicadas que usam conexões virtuais:

1. Siga o procedimento em [Usar uma conexão virtual](https://help.tableau.com/current/online/pt-br/dm_vconn_use.htm).
2. [Criar uma fonte de dados publicada](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm) no Tableau Cloud para que espelhe exatamente a fonte de dados do servidor original. Os seguintes detalhes devem corresponder:
    - Todos os campos da fonte de dados original devem existir na nova fonte de dados
    - Nomes de campos: as letras maiúsculas e minúsculas também deve corresponder
    - A medida e a dimensão devem ser mapeadas do original para os novos campos
    - Configurações de campo padrão. Consulte [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm).
3. Anote se o Tableau Bridge é necessário para a fonte de dados.

**Etapa 3: atualizar pastas de trabalho para substituir fontes de dados anteriores**

Execute o procedimento a seguir no Tableau Desktop para cada pasta de trabalho que você deseja migrar para o Tableau Cloud:

1. Faça logon no Tableau Server, navegue até a pasta de trabalho que você está migrando e baixe-a.
2. Dentro da pasta de trabalho, selecione **Arquivo > Fechar**. Não feche o Tableau Desktop.
3. Saia do Tableau Server: **Servidor > Conectado em http://exemplo > Sair**. Você receberá um aviso sobre sair enquanto estiver conectado ao Tableau Server. Clique em **OK**.
4. Faça logon no Tableau Cloud: **Server > Entrar > Tableau Cloud**.
5. Na tela inicial do Desktop, selecione o arquivo da pasta de trabalho para abri-lo novamente.
    
    Você receberá duas mensagens de erro _Não foi possível concluir a ação_. Feche as mensagens de erro. Quando a planilha for aberta, ela exibirá a mensagem _Planilha indisponível_. Não edite a conexão na janela principal.
6. Se você já criou uma nova fonte de dados publicada, pule para a Etapa 8. Caso contrário, atualize a fonte de dados navegando até **Dados > Nova fonte de dados.**
    
    - Navegue até a nova conexão virtual criada para esta pasta de trabalho e clique em **Conectar**.
    - Abra a pasta de trabalho original do Tableau Server e copie as fórmulas. Cole as fórmulas na pasta de trabalho atualizada do Cloud.
7. Crie uma nova fonte de dados que corresponda exatamente à fonte de dados anterior. Os nomes dos campos devem corresponder exatamente.
8. Substituir fonte de dados: na guia Dados, clique com o botão direito na fonte de dados que você acabou de criar e clique em **Substituir fonte de dados**. Em **Substituir fonte de dados** especifique a fonte correta no seletor **Substituição** e clique em **OK**.
9. Clique na fonte de dados antiga e selecione **Fechar**.
10. Para publicar as fontes de dados:
    - Separadamente do Tableau Cloud, selecione **Publicar>Fonte de dados>Nome da fonte de dados**.
    - Inserida na pasta de trabalho, selecione **Publicar > Pasta de trabalho**.

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. **Você está aqui**: migrar conexões virtuais
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm#clou)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)