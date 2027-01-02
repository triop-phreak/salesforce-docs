---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07b7c22807cf43a1b64ea09a7ed5d0c032d9124fb42c00d6eee97ca67ca633af
title: Configurações de segurança do aplicativo Tableau Mobile
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 231b9939352d036cc98db2651fe8c35ad7421c07cfcdc1059edbfad6d3a78df0
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Pular para o conteúdo principal](#main-content)

# Configurações de segurança do aplicativo Tableau Mobile

Ajuste as políticas de segurança do Tableau Server para o aplicativo Tableau Mobile. Essas políticas ajudam a manter seus dados seguros verificando se os dispositivos móveis estão comprometidos e limitando determinadas interações com o aplicativo Tableau Mobile.

As políticas se aplicam apenas à versão padrão do Tableau Mobile, não às versões MAM do aplicativo. Se você implantou um aplicativo MAM, use o específico do Tableau Mobile, além das configurações do seu sistema MAM, para proteger o aplicativo.

## Configurações de segurança

Defina as configurações de segurança do Tableau Mobile na página de configurações do site do Tableau Server ou usando a API REST. Para obter mais informações sobre a API REST, consulte [Referência de configurações móveis](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_mobile_settings.htm) na ajuda da API REST do Tableau.

Para acessar a página de configurações do site:

1. Entre no seu site do Tableau Server como administrador.
2. No painel de navegação, selecione Configurações.
3. Selecione a guia Mobile.

A partir de , as configurações do Server 2023.1 relacionadas à segurança do dispositivo móvel estão disponíveis.

Essas configurações incluem a detecção das seguintes condições:

- Detecção de jailbreak
    
    Essa configuração é habilitada por padrão no nível Crítico e detecta se o aplicativo está sendo executado em um dispositivo com jailbreak ou raiz.
- Detecção de malware (somente dispositivos Android)
    
    Essa configuração é habilitada por padrão no nível Crítico e detecta se o dispositivo contém malware.
    
    > [!IMPORTANT]
    > 
    > Em setembro de 2025, o Tableau Mobile descontinuou o suporte para a configuração de detecção de malware. A configuração de detecção de malware foi removida da página de configurações do Tableau Cloud em setembro de 2025 e da página de configurações do Tableau Server no Tableau Server versão 2025.2.3. Qualquer configuração da definição de detecção de malware em versões anteriores do Tableau Server não tem efeito no aplicativo Tableau Mobile.
- Máximo de dias offline sem atualização de política
    
    Essa configuração é habilitada por padrão em nível Crítico com um máximo padrão de 14 dias. Ela determina se o aplicativo pode ser usado em um dispositivo que está offline (e, portanto, sem uma atualização de política) por mais tempo do que o máximo configurado.
- Impedir a depuração
    
    Essa configuração está ativada por padrão e não pode ser desativada. Ela detecta se o dispositivo possui um depurador anexado a ele.
- Compartilhamento de tela e capturas de tela (somente dispositivos Android)
    
    Essa configuração é habilitada por padrão e determina se um usuário do aplicativo Tableau Mobile pode compartilhar capturas de tela ou usar o compartilhamento de tela com o aplicativo.

Você pode alterar o nível de gravidade da configuração de Detecção de Jailbreak:

- **Aviso**: aplique a política e, se ela falhar, mostre uma mensagem de bloqueio que pode ser descartada.
- **Erro**: aplique a política e, se ela falhar, mostre uma mensagem de bloqueio até que o problema seja resolvido.
- **Crítico**: aplique a política e, se ela falhar, mostre uma mensagem de bloqueio e o aplicativo decidirá como lidar com o logoff/limpar a sessão por meio dos provedores. Esse é o padrão.