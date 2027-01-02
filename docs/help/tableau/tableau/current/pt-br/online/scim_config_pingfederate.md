---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa3e62ed0e5c77153dc879c1065e44697a038f22e1b09f0e563c0dcaeefd5215
title: Configurar o SCIM com PingFederate
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/scim_config_pingfederate.md
canonical_url: https://help.tableau.com/current/online/pt-br/scim_config_pingfederate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17a2ea2ef09c6cdd45ffe29e21320680f08f6872f614b8beb3b43927f1dc8ec7
description: Configure SCIM user and group provisioning with PingFederate.
---
[Pular para o conteúdo principal](#main-content)

# Configurar o SCIM com PingFederate

É possível configurar o gerenciamento de usuários, provisionar grupos e atribuir funções de site do Tableau Cloud pelo PingFederate.

Ao concluir as etapas descritas abaixo, recomendamos que você tenha a documentação do PingFederate disponível para acompanhar os procedimentos descritos abaixo.

**Importante:**

- Essas etapas refletem um aplicativo de terceiros e estão sujeitas a alteração sem o nosso conhecimento. Se as etapas descritas aqui não corresponderem às telas que você vê na sua conta do IdP, você pode usar o tópico geral [SCIM](https://help.tableau.com/current/online/pt-br/scim_config_online.htm), juntamente com a documentação do IdP.
- As etapas de configuração no IdP podem estar em uma ordem diferente daquela que você vê no Tableau.

## Etapa 1: executar os pré-requisitos

Para executar os procedimentos descritos neste documento, você deve atender aos seguintes pré-requisitos:

- **SCIM Provisioner:** o aplicativo SCIM Provisioner instalado e configurado. Para obter mais informações, consulte [SCIM Provisioner](https://docs.pingidentity.com/integrations/scim/pf_scim_connector.html) na documentação do PingIdentity.
- **Armazenamento de dados de ping:** um armazenamento de dados, como o PingDirectory, configurado. Para obter mais informações, consulte [Configurar uma conexão LDAP](https://docs.pingidentity.com/pingfederate/12.3/administrators_reference_guide/help_datasourcetasklet_ldapconfigstate.html) na documentação do PingIdentity.
- **SAML em configurações de protocolo:** defina as configurações de protocolo para a federação SAML.

## Etapa 2: iniciar a configuração de SAML no Tableau Cloud

O recurso de SCIM no Tableau Cloud requer que você configure seu site para aceitar o logon único (SSO) de SAML. Você vai retornar e atualizar essa configuração de SAML posteriormente neste tópico.

1. Entre no site Tableau Cloud como um administrador de site e selecione Configurações > Autenticação.
2. Na guia Autenticação, clique no botão Nova configuração, selecione SAML no menu suspenso Autenticação e insira um nome para a configuração.
    
    ![Captura de tela das configurações de autenticação do site do Tableau Cloud – nova página de configuração](/tableau/current/pt-br/online/pt-br/Img/saml_config_site3.png)
    
    **Observação:** As configurações criadas antes de janeiro de 2025 (Tableau 2024.3) não podem ser renomeadas.

1. Pule 1\. Exportar metadados do IdP. Você retornará a esta etapa mais adiante neste tópico.
2. Em 2\. Carregar metadados no Tableau, carregue um arquivo de metadados .xml de espaço reservado. Você substituirá esse arquivo por um arquivo de metadados .xml válido do PingFederate posteriormente neste tópico.
3. Clique em Salvar.

## Etapa 3: habilitar o suporte SCIM no Tableau Cloud

Use as etapas a seguir para habilitar o suporte SCIM no Tableau Cloud. Você usará as informações nesta seção para habilitar o SCIM no PingFederate.

1. Entre no seu site do Tableau Cloud como administrador do site e selecione Configurações \> Autenticação.
2. Na página Autenticação, em Sistema de gerenciamento de usuários entre domínios (SCIM), clique no botão Nova configuração.
3. Na caixa de diálogo Nova configuração de SMTP, faça o seguinte:
    
    1. Insira um nome para a configuração do SCIM.
    2. Copie a URL base para usar nas configurações de SCIM do seu IdP.
    3. No menu suspenso Autenticação, selecione a configuração de autenticação SAML para associar ao SCIM.
    4. Clique em Salvar.
        
        **Observação:** isso preenche a seção Token SCIM.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_tableau_config.png)
4. Em Token SCIM, faça o seguinte:
    
    1. Clique no botão Novo segredo.
    2. Na caixa de diálogo Novo segredo, clique no botão Novo segredo novamente. Um segredo recém-gerado será exibido.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_tableau_secret.png)
    3. Copie o segredo e armazene-o em um local seguro. Usaremos o segredo na etapa 4.2.1.
        
        **Importante:**
        
        - Se você fechar a configuração de SCIM antes de adicionar o segredo às configurações de SCIM do seu IdP, poderá editar a configuração de SCIM, mas será necessário clicar em Novo segredo novamente para gerar um novo segredo.
        - O segredo está ligado ao usuário administrador de site do Tableau que criou a configuração de SCIM. Se essa função no site do usuário for alterada ou o usuário não for mais um membro do site, o segredo ficará inválido. Nesse caso, outro administrador de site pode gerar um novo segredo para a configuração de SCIM existente e adicioná-lo às configurações de SCIM do IdP ou criar uma nova configuração de SCIM, garantindo que a URL base e o segredo sejam adicionados às configurações de SCIM do IdP.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_tableau_message.png)
    4. Clique em Fechar.

## Etapa 4: habilitar logon único (SSO) no PingFederate

Para habilitar o SAML SSO em seu ambiente PingFederate, você deve fazer o seguinte:

1. Criar uma instância do adaptador IdP
2. Configurar uma conexão SP
3. Mapear atributos no seu armazenamento de dados do Ping
4. Configurar o SAML SSO

**Importante:** como um lembrete, as etapas e os exemplos descritos aqui são apenas para fins de demonstração.

### Etapa 4.1: criar uma instância do adaptador IdP

Siga cada uma das seções abaixo para criar o [adaptador de formulário HTML](https://docs.pingidentity.com/pingfederate/latest/administrators_reference_guide/pf_html_form_adapt.html). O PingFederate usa adaptadores IdP, como o HTML Form Adapter, para autenticar usuários. Um adaptador IdP procura informações de sessão e fornece identificação de usuário para o PingFederate.

1. Faça logon no console administrativo do PingFederate.
2. Selecione **Autenticação** > **Adaptadores IdP**.
3. Na página Adaptadores IdP, clique no botão **Criar nova instância** para iniciar a configuração Criar instância do adaptador.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_create_new_instance.png)

#### Etapa 4.1.1: criar instância do adaptador (parte 1)

1. Na página Criar instância do adaptador, na guia Tipo, faça o seguinte:
    
    1. Em NOME DA INSTÂNCIA, insira um nome. Por exemplo, “credentialsValidatoreInstance”.
    2. Em ID DA INSTÂNCIA, insira um valor. Por exemplo, “3”.
    3. Na lista suspensa TIPO, selecione Adaptador IdP de formulário HTML.
    4. Mantenha a INSTÂNCIA PAI como está (nenhuma).
    5. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_cred_validator_create_new_instance.png)

#### Etapa 4.1.2: criar validador de credenciais

1. Na guia Adaptador IdP, faça o seguinte:
    
    1. Role até a parte inferior da página e clique no botão Gerenciar validadores de credenciais de senha.
    2. Na página Gerenciar validadores de credenciais de senha, clique no botão Criar nova instância.
2. Na página Criar instância de validador de credenciais, na guia Tipo, faça o seguinte:
    
    1. Em NOME DA INSTÂNCIA, insira um nome. Por exemplo, “credentialsValidatorInstance”.
    2. Em ID DA INSTÂNCIA, insira um valor. Por exemplo, “3”.
    3. Na lista suspensa TIPO, selecione Validador de credenciais de senha de nome de usuário LDAP.
    4. Mantenha a INSTÂNCIA PAI como está (nenhuma).
    5. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_cred_validator_type.png)
3. Na guia Configuração da instância, faça o seguinte:
    
    1. Na lista suspensa ARMAZENAMENTO DE DADOS LDAP, selecione a fonte de dados do Ping Directory que foi configurada anteriormente.
    2. No campo BASE DE PESQUISA, insira o seguinte: dc=example,dc=com.
    3. No campo FILTRO DE PESQUISA, insira o seguinte: mail=${username}
    4. Mantenha as outras configurações como estão.
    5. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_cred_validator_instance_config.png)
4. Na guia Resumo, revise os detalhes e clique no botão Salvar.
5. De volta à página Gerenciar validadores de credenciais de senha, clique no botão Concluído.
6. De volta à página Criar instância do adaptador, na seção Instância do validador de credenciais de senha, faça o seguinte:
    
    1. Clique no link Adicionar uma nova linha a “Validadores de credenciais”.
    2. No menu suspenso exibido, selecione a instância do validador que você criou recentemente. Por exemplo, “credentialsValidatorInstance”.
    3. Clique no link Atualizar.
    4. Clique no botão Avançar.

#### Etapa 4.1.3: criar instância do adaptador (parte 2)

1. De volta à guia Contrato estendido, faça o seguinte:
    
    1. Na seção Estendeu o contrato, faça o seguinte:
        
        1. Na caixa de texto, digite “sn” e clique no botão Adicionar.
    2. Clique no botão Avançar.
2. Na guia Atributos de adaptador, faça o seguinte:
    
    1. Na lista suspensa ATRIBUTO DE CHAVE DE USUÁRIO EXCLUSIVO, selecione nome de usuário.
    2. Em nome de usuário, marque a caixa de seleção Pseudônimo.
    3. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adpaters_adapter_attributes.png)
3. Na guia Mapeamento de contrato do adaptador, clique no botão Configurar contrato do adaptador.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_contract_mapping_configure_adapter_contract.png)

#### Etapa 4.1.4: configurar o mapeamento de contrato do adaptador (parte 1)

1. Na guia Fontes do adaptador e pesquisa de usuários, clique no botão Adicionar fonte de atributo.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_add_attribute_source.png)

#### Etapa 4.1.5: configurar as fontes de atributo e a pesquisa do usuário

1. Na guia Armazenamento de dados, faça o seguinte:
    
    1. Em ID DE ORIGEM DE ATRIBUTO, insira um nome. Por exemplo, “attributeSourceUserLookup”.
    2. Em DESCRIÇÃO DE ORIGEM DE ATRIBUTO, insira uma descrição. Por exemplo, “attributeSourceId”.
    3. Em ARMAZENAMENTO DE DADOS ATIVOS, selecione o armazenamento de dados do Ping Directory que foi configurado anteriormente.
    4. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_lookup_data_store.png)
2. Na guia Pesquisa do LDAP Directory, faça o seguinte:
    
    1. Em DN de BASE, digite o seguinte: dc=example,dc=com
    2. Na seção Atributos a serem retornados da pesquisa, faça o seguinte:
        
        1. Na coluna CLASSE DE OBJETO RAIZ, selecione Mostrar todos os atributos.
        2. Na coluna Opção, na caixa de texto, selecione givenName e clique no botão Adicionar atributo.
        3. Na caixa de texto, selecione sn e clique no botão Adicionar atributo.
    3. Clique no botão Avançar.
3. Na guia Filtro do LDAP Directory, faça o seguinte:
    
    1. Na caixa de texto FILTRO, insira o seguinte: mail=${username}
    2. Clique no botão Avançar.
4. Na guia Resumo, clique no botão Salvar
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_lookup_summary.png)

#### Etapa 4.1.6: configurar o mapeamento de contrato do adaptador (parte 2)

1. Na guia Fontes de atributos e pesquisa de usuário, selecione o contrato de adaptador que você criou recentemente. Por exemplo, “attributeSourceId”.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_contract_mapping_lookup.png)
2. Na guia Preenchimento de contrato do adaptador, faça o seguinte:
    
    1. Em givenName, na lista suspensa Fonte, selecione LDAP (attributeSourceId); na lista suspensa Valor, selecione givenName.
    2. Em policy.action, na lista suspensa Fonte, deixe como está (Adaptador).
    3. Em sn, no menu suspenso Fonte, selecione LDAP (attributeSourceId); na lista suspensa Valor, selecione sn.
    4. Em username, mantenha o valor como está (Adaptador).
    5. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_contract_mapping_fulfillment.png)
3. Na guia Critérios de emissão, clique no botão Avançar.
4. Na guia Resumo, revise os detalhes e clique no botão Salvar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_adapters_contract_mapping_summary.png)

### Etapa 4.2: criar uma conexão SP

Siga cada uma das seções abaixo para criar uma conexão SP. O PingFederate usa conexões SP para logon único (SSO) iniciado por IDP.

1. No console administrativo do PingFederate, navegue até Aplicativos > Conexões SP.
2. Na página Conexões SP, clique no botão Criar conexão.
3. Na guia Modelo da conexão, mantenha a configuração como está (NÃO USE UM MODELO PARA ESSA CONEXÃO) e clique no botão Avançar.
4. Na guia Tipo de conexão, faça o seguinte:
    
    1. Marque a caixa de seleção Perfis de SSO DE NAVEGADOR.
        
        1. Na lista suspensa PROTOCOLO, mantenha o valor como está (SAML 2.0).
    2. Marque a caixa de seleção PROVISIONAMENTO DE SAÍDA.
    3. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_connection_type.png)
5. Na guia Opções de conexão, clique no botão Avançar.
6. Na guia Importar metadados, mantenha o valor como está (NENHUM) e clique no botão Avançar.
7. Na guia Informações gerais, faça o seguinte:
    
    1. Em ID DE ENTIDADE DE PARCEIROS, insira a ID de entidade do Tableau Cloud na configuração SAML do Tableau Cloud que você iniciou na Etapa 2. Por exemplo, “https://sso.online.tableau.com/public/sp/metadata/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb”.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_tableau_cloud_metadata.png)
    2. Em NOME DA CONEXÃO, insira um nome. Por exemplo, “SCIM Connector”.
    3. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_general.png)
8. Na guia Provisionamento de saída, clique no botão Configurar provisionamento.

#### Etapa 4.2.1: criar canal de configuração

1. Na guia Destino, faça o seguinte:
    
    1. Em URL de SCIM, insira a URL base na configuração SCIM do Tableau Cloud que você criou na Etapa 3. Por exemplo, “https://scim.online.tableau.com/pods/cd-main/sites/25db875a-cace-4769-8429-d7b210879ef2/scim/v2”.
    2. Em VERSÃO DE SCIM, mantenha o valor como está (2.0).
    3. Na lista suspensa MÉTODO DE AUTENTICAÇÃO, selecione TOKEN DE PORTADOR DO OAUTH 2.
    4. Em TOKEN DE ACESSO, insira o segredo do token do SCIM na configuração SCIM do Tableau Cloud que você criou na Etapa 3.
    5. Em IDENTIFICADOR DE USUÁRIO EXCLUSIVO, mantenha o valor como está (userName).
    6. Em RESULTADOS POR PÁGINA, insira o seguinte valor: 25. Recomendamos alterar esse valor para melhor desempenho.
    7. Em OPÇÕES DE PROVISIONAMENTO, verifique se as seguintes caixas de seleção estão marcadas:
        
        1. CRIAÇÃO DE USUÁRIO
        2. ATUALIZAÇÃO DE USUÁRIO
        3. DESABILITAR/EXCLUIR USUÁRIO
        4. PROVISIONAR USUÁRIOS DESABILITADOS
    8. Em REMOVER AÇÃO DO USUÁRIO, mantenha esse valor como está (Desabilitar). Recomendamos essa opção para alterar a função do usuário para Não licenciado no Tableau Cloud caso ele seja removido do PingFederate IdP.
    9. Em ORIGEM DO NOME DO GRUPO, faça o seguinte:
        
        1. Na lista suspensa, mantenha o valor como está (Nome comum).
        2. Marque a caixa de seleção USAR PATCH PARA ATUALIZAÇÕES DE GRUPO.
    10. Em URNS DE ESQUEMA DE ATRIBUTO PERSONALIZADO, insira o seguinte valor:
        
        urn:ietf:params:scim:schemas:extension:tableau:3.0:User,urn:ietf:params:scim:schemas:extension:tableau:3.0
    11. Clique no botão Avançar.
2. Na página Configurar canais, na guia Destino, clique no botão Criar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_channels_target.png)
3. Na guia Informações do canal, em NOME DO CANAL, insira um nome e clique no botão Avançar.
4. Na guia Fonte, faça o seguinte:
    
    1. Na lista suspensa ARMAZENAMENTO DE DADOS ATIVOS, selecione o armazenamento de dados de Ping.
    2. Na lista suspensa TIPO, selecione LDAP.
    3. Clique no botão Avançar.
5. Na guia Configurações da fonte, insira estes valores:
    
    1. Em ATRIBUTO DE GUID DE ENTRADA, o valor é entryUUID.
    2. Em ATRIBUTO DE MEMBRO DE GRUPO, o valor é uniqueMember.
    3. Em OBJECTCLASS DE USUÁRIO, o valor é inetOrgPerson.
    4. Em OBJECTCLASS DE GRUPO, o valor é groupOfUniqueNames.
    5. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_channels_source_settings_top.png)  
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_channels_source_settings_bottom.png)
6. Na guia Local de origem, faça o seguinte:
    
    1. Em DN de BASE, digite o seguinte: dc=example,dc=com
    2. Na seção Usuários, em FILTRO, insira o seguinte: objectClass=inetOrgPerson
    3. Na seção Grupos, em FILTRO, insira o seguinte: objectClass=groupOfUniqueNames
    4. Clique no botão Avançar.
7. Na guia Mapeamento de atributo, faça o seguinte:
    
    1. Edite o atributo userName para “mail” fazendo o seguinte:
        
        1. Na linha userName, clique em Editar.
        2. Na classe Objeto raiz, selecione <Mostrar todos os atributos>.
        3. Na lista suspensa Atributos, selecione mail.
        4. Clique no botão Adicionar atributo.
        5. Ao lado do atributo uuid, clique no link Remover.
    2. Mantenha os atributos restantes como estão.
    3. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_channels_attribute_mapping.png)
8. Na guia Ativação e resumo, faça o seguinte:
    
    1. Em Status do canal, selecione Ativo.
    2. Clique no botão Salvar rascunho.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_channels_summary_top.png)  
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_channels_summary_bottom.png)

### Etapa 4.3: mapear atributos SCIM para seu armazenamento de dados de Ping

Siga as etapas abaixo para mapear os atributos SCIM no armazenamento de dados de Ping por meio do console administrativo do PingData.

1. Entre no console do administrador do PingData.
2. No painel de navegação esquerdo, navegue até Esquema LDAP e clique na guia Tipos de atributo.

#### Etapa 4.3.1: criar novos tipos de atributo

1. Clique no botão Ações e selecione Novo tipo de atributo.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_data_store_attribute_type.png)
2. Na caixa de diálogo Novo tipo de atributo, faça o seguinte:
    
    1. Em Nome, insira o seguinte: siteRoles
    2. Em Descrição, insira uma descrição. Por exemplo, “Atributo personalizado para funções de site no Tableau Cloud”.
    3. Clique em Salvar.
3. Repita a etapa acima e faça o seguinte na caixa de diálogo Novo tipo de atributo:
    
    1. Em Nome, insira o seguinte: entitlements
    2. Em Descrição, insira uma descrição. Por exemplo, “Atributo personalizado para direitos no Tableau Cloud”.
    3. Clique em Salvar.

#### Etapa 4.3.2: criar nova classe de objeto

1. Na parte superior da página, clique na guia Classe do objeto, clique no botão Ações e selecione Nova classe de objeto.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_data_store_object_class.png)
2. Na caixa de diálogo Nova classe de objeto, faça o seguinte:
    
    1. Em Nome, digite o seguinte: Tableau.
    2. Em Descrição, insira uma descrição. Por exemplo, “Adicionar o atributo siteRoles como direitos”.
    3. Na lista suspensa Pai, selecione inetOrgPerson.
    4. Na lista suspensa Tipo, selecione Estrutural.
    5. Na seção Atributos, faça o seguinte:
        
        1. Em Atributo obrigatório, localize e selecione sn e clique no botão de seta Adicionar item.
        2. Em Atributos obrigatórios, localize e selecione cn e clique no botão de seta Adicionar item.
        3. Em Atributos obrigatórios, localize e selecione objectClass e clique no botão de seta Adicionar item.
        4. Em Atributos opcionais, localize e selecione siteRoles e clique no botão de seta Adicionar item.
        5. Em Atributos opcionais, localize e selecione entitlements e clique no botão de seta Adicionar item.
    6. Clique em Salvar.

### Etapa 4,4: configurar SAML

Siga o procedimento abaixo para editar a conexão SP criada anteriormente para oferecer suporte a SAML SSO.

1. No console administrativo do PingFederate, na parte superior da página, selecione Aplicativos > Conexões SP.
2. Na página Conexões SP, faça o seguinte:
    
    1. Clique no nome da conexão criada na Etapa 4.2.
    2. Clique na guia Conexão.
3. Na guia Conexão, mantenha as seleções como estão e clique no botão Avançar.
4. Na guia Opções de conexões, mantenha a seleção como está (SSO DE NAVEGADOR) e clique no botão Avançar.
5. Na guia Importar metadados, mantenha a seleção como está (NENHUM) e clique no botão Avançar.
6. Na guia Informações gerais, faça o seguinte:
    
    1. Em ID DE ENTIDADE DE PARCEIROS, substitua o texto pela ID de entidade do Tableau Cloud na configuração SAML do Tableau Cloud que você iniciou na Etapa 2. Por exemplo, https://sso.online.tableau.com/public/sp/metadata/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb.
    2. (Opcional) Atualize o NOME DA CONEXÃO.
    3. Clique no botão Avançar.
7. Na guia SSO de navegador, clique no botão Configurar SSO de navegador.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_broswer.png)
8. Na guia Perfis de SAML, faça o seguinte:
    
    1. Na seção Perfis de logon único (SSO), faça o seguinte:
        
        1. Marque a caixa de seleção SSO INICIADO POR IDP.
        2. Marque a caixa de seleção SSO INICIADO POR SP.
    2. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_browser_SAML_profile.png)
9. Na guia Vida útil de asserção, mantenha os valores como estão e clique no botão Avançar.
10. Na guia Criação de asserção, clique no botão Configurar criação de asserção.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_browser_assertion_creation.png)
11. Na guia Mapeamento de identidade, mantenha a seleção como está (PADRÃO) e clique no botão Avançar.
12. Na guia Contrato de atributo, faça o seguinte:
    
    1. Na seção Formato do nome do assunto, mantenha o valor como está (urn:oasis:names:tc:SAML:nameid-format:unspecified).
    2. Na seção Estender o contrato, faça o seguinte:
        
        1. Na caixa de texto, insira o seguinte: FirstName
        2. Em Formato de nome de atributo, selecione urn:oasis:names:tc:SAML:2.0:attrname-format:basic.
        3. Clique no botão Adicionar.
        4. Na caixa de texto, insira o seguinte: LastName
        5. Em Formato de nome de atributo, selecione urn:oasis:names:tc:SAML:2.0:attrname-format:basic.
        6. Clique no botão Adicionar.
    3. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_attr_contract.png)
13. Na guia Mapeamento da fonte de autenticação, clique no botão Mapear nova instância do adaptador.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_source_mapping.png)
14. Na página Mapeamento do adaptador IdP, na guia Instância do adaptador, selecione o adaptador que você criou na Etapa 4.1.1 e clique no botão Avançar. Por exemplo, “credentialsValidatorInstance”.
15. Na guia Método de mapeamento, mantenha o valor como está (USE SOMENTE OS VALORES DE CONTRATO DO ADAPTADOR NA ASSERÇÃO SAML) e clique no botão Avançar.
16. Na guia Preenchimento do contrato de atributo, faça o seguinte:
    
    1. Ao lado de FirstName, faça o seguinte:
        
        1. Na lista suspensa Fonte, selecione Adaptador.
        2. Na lista suspensa Valor, selecione givenName.
    2. Ao lado de LastName, faça o seguinte:
        
        1. Na lista suspensa Fonte, selecione Adaptador.
        2. Na lista suspensa Valor, selecione sn.
    3. Ao lado de SAML\_SUBJECT,
        
        1. Na lista suspensa Fonte, selecione Adaptador.
        2. Na lista suspensa Valor, selecione username.
    4. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_fulfillment.png)
17. Na guia Critérios de emissão, clique no botão Avançar.
18. Na guia Resumo, revise os detalhes e clique no botão Concluído.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_idp_summary.png)
19. Na guia Criação de asserção, revise os detalhes e clique no botão Concluído.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_auth_source.png)
20. Na guia Criação de asserção, clique no botão Avançar.
21. Na página Configurações de protocolo, clique no botão Definir configurações de protocolo.
22. Na página Configurações de protocolo, na guia URL do serviço de consumidor de asserção, faça o seguinte:
    
    1. Em Padrão, marque a caixa de seleção.
    2. Em Associação, selecione POST.
    3. Em URL de endpoint, insira a URL do ACS da configuração do SAML no Tableau Cloud que você iniciou na Etapa 2 e clique no botão Adicionar. Por exemplo, “https://sso.online.tableau.com/public/sp/SSO/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb”.
    4. Clique no botão Avançar.
23. Na guia Associações de SAML permitidas, faça o seguinte:
    
    1. Verifique se as caixas de seleção POST e REDIRECT estão marcadas e remova as seleções das outras caixas de seleção.
    2. Clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_browser_protocol_settings.png)
24. Na guia Política de assinatura, clique no botão Avançar.
25. Na guia Política de criptografia, mantenha a seleção como está (Nenhum) e clique no botão Avançar.
26. Na guia Resumo, revise os detalhes e clique no botão Concluído.
27. Na página SSO do navegador, na guia Configurações de protocolo, clique no botão Avançar.
28. Na guia Resumo, revise os detalhes e clique no botão Concluído.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_browser_summary_top.png)  
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_browser_summary_bottom.png)
29. Na página Conexão SP, na guia Informações gerais, clique no botão Avançar.
30. Na guia Configurar SSO de navegador, clique no botão Avançar.
31. Na guia Credenciais, clique no botão Configurar credenciais.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_credentials.png)
32. Na guia Configurações da assinatura digital, siga _um_ destes procedimentos: 
    
    - Se você já tiver um certificado de assinatura válido existente, faça o seguinte:
        
        1. Na lista suspensa CERTIFICADO DE ASSINATURA, selecione o certificado existente e clique no botão Avançar.
        2. Pule para a etapa 38.
    - Se você não tiver um certificado de assinatura válido existente, faça o seguinte:
        
        1. Clique no botão Gerenciar certificados.
        2. Continue na etapa 33.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_credentials_digital_sig_settings.png)
33. Na página Gerenciamento de certificado, clique no botão Criar novo.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_credentials_certificate_management.png)
34. Na página Criar certificado, na guia Criar certificado, faça o seguinte:
    
    1. Em NOME COMUM, insira um nome. Por exemplo, “PingFedCert”.
    2. Em ORGANIZAÇÃO, insira um nome. Por exemplo, “Tableau”.
    3. Em PAÍS, insira o nome de um país.
    4. Clique no botão Avançar.
35. Na guia Resumo, verifique se a caixa de seleção TORNAR ESTE CERTIFICADO ATIVO está marcada e clique no botão Salvar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_credentials_cert_manage_cert_summary.png)
36. Na página Gerenciamento de certificado, clique no botão Concluído.
37. Na página Credenciais, faça o seguinte:
    
    1. Na lista suspensa CERTIFICADO DE ASSINATURA, selecione o certificado recém-criado.
    2. Clique no botão Avançar.
38. Na página Resumo, clique no botão Concluído.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_sp_connections_sp_credentials_digital_sig_settings_summary.png)
39. Na página Conexão SP, na guia Provisionamento de saída, clique no botão Avançar.
40. Na guia Ativação e resumo, revise os detalhes e clique no botão Concluído.

## Etapa 5: exportar metadados do PingFederate

Para concluir a configuração do SAML no Tableau Cloud, você precisará do arquivo de metadados SAML (.xml) do PingFederate para carregar no Tableau Cloud.

1. No console administrativo do PingFederate, selecione Sistema > Metadados de protocolo > Exportação de metadados.
2. Na página Exportação de metadados, na guia Função de metadados, mantenha a seleção como está, EU SOU O PROVEDOR DE IDENTIDADE (IDP), e clique no botão Avançar.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_metadata_export_role.png)
3. Na guia Modo de metadados, mantenha a seleção como está (USAR UMA CONEXÃO PARA GERAÇÃO DE METADADOS) e clique no botão Avançar.
4. Na guia Metadados da conexão, no menu suspenso, selecione a Conexão SP que você criou na Etapa 4.2 e clique no botão Avançar.
5. Na guia Assinatura de metadados, na lista suspensa CERTIFICADO DE ASSINATURA, selecione o certificado que você criou na Etapa 4.4 e clique no botão Avançar.
6. Na guia Exportação e resumo, clique no botão Exportar para baixar o arquivo de metadados do PingFederate e, em seguida, clique no botão Concluído.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pingfed_scim_metadata_summary.png)

## Etapa 6: concluir a configuração de SAML no Tableau Cloud

As etapas a seguir precisam ser executadas no Tableau Cloud.

1. De volta ao Tableau Cloud, na página Nova configuração, em 2\. Carregar metadados no Tableau, clique no botão Escolher um arquivo e navegue até o arquivo de metadados que você salvou no PingFederate na Etapa 5. Isso preenche automaticamente os valores de ID da entidade IdP e URL do serviço SSO.
2. Mapeie os nomes dos atributos (asserções) em 3\. Atributos do mapa para os nomes de atributos correspondentes no PingFederate.
3. Em 4\. Escolher padrão para exibições inseridas (opcional), selecione a experiência que você deseja habilitar quando os usuários acessam o conteúdo inserido. Para obter mais informações, consulte [Sobre habilitar a inserção do iFrame](#enable-iframe-embedding) na seção abaixo.
4. Clique no botão Salvar e continuar.

## Sobre habilitar a inserção do iFrame

**Observação:** se aplica somente ao Tableau Cloud.

Quando você habilita o SAML no site, é necessário especificar como os usuários fazem o logon para acessar as exibições inseridas nas páginas da Web. Essas etapas configuram o Okta para permitir a autenticação usando um quadro em linha (iFrame) para visualização inserida. A inserção por quadro embutido (iFrame) pode oferecer uma experiência de usuário mais simples ao fazer o logon na visualização de exibições inseridas. Por exemplo, se um usuário já está autenticado com seu provedor de identidade e a inserção iFrame está habilitada, o usuário autenticará facilmente com o Tableau Cloud ao navegar por páginas que contêm visualizações inseridas.

**Cuidado:** os quadros embutidos (iFrames) podem ser vulneráveis a ataques de roubo de cliques. _Roubo de clique_ é um tipo de ataque contra as páginas da Web, nos quais o invasor tenta fazer com que os usuários cliquem ou entrem em um conteúdo, ao exibirem a página de ataque em uma camada transparente sobre uma página não relacionada. No contexto do Tableau Cloud, um invasor pode tentar usar um ataque de roubo de clique para capturar as credenciais do usuário ou fazer com que o usuário altere as configurações. Para obter mais informações sobre os ataques de roubo de clique, consulte [Clickjacking](https://www.owasp.org/index.php/Clickjacking) no site Open Web Application Security Project.

## Observações para suporte SCIM com o PingFederate

- Devido a limitações no PingFederate, uma atualização de siteRole em um grupo não iniciará atualizações de siteRole nos usuários dentro desse grupo. Isso poderia resultar em uma atribuição de atributo siteRole obsoleta. Para contornar esse problema, você pode usar uma atualização de atributo não personalizada junto com a atualização de atributo siteRole para iniciar a atualização de siteRole. Isso pode ser feito manual ou automaticamente usando uma das seguintes opções:
    
    - Gerencie siteRoles somente no objeto de usuário.
    - Após uma atualização de grupo, atualize manualmente qualquer um dos atributos para esse usuário. Não precisa ser um atributo SCIM com suporte, como a função do site. Pode ser um atributo de descrição ou de nome.
    - Configure uma expressão OGNL no PingFederate e execute atualizações de associação ao grupo antes que o Ping Server seja iniciado. Depois que você iniciar o Ping Server, ele acionará uma atualização de atributo siteRole.
    - Configure uma expressão OGNL no PingFederate. Além disso, configure um grupo estático invertido e um trabalho cron para acionar as atualizações de siteRole.
- Uma expressão OGNL no PingFederate avaliará os atributos entre o usuário e sua associação de grupo para determinar seu siteRole.