---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d5a6eaefc9388559e726c5dfe7cf51a4281166f3abfc76755a706ce6925b08c
title: Comunicação e dados seguros para o Tableau Mobile
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/mobile/mobile-admin/admin_mobile_secure_communication.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_secure_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74d546c089dc5b2ac5ad3289f40123183e560fe77ae02a93b5875d203908f012
description: Antes de implantar o Tableau Mobile, verifique se os dados confidenciais estarão protegidos
---
[Pular para o conteúdo principal](#main-content)

# Comunicação e dados seguros para o Tableau Mobile

Antes de implantar o Tableau Mobile, verifique se os dados confidenciais estarão protegidos.

## Configurar as políticas de segurança do aplicativo Tableau Mobile

A partir de dezembro de 2022, você pode ajustar as políticas de segurança do Tableau Cloud para o Tableau Mobile. Essas políticas ajudam você a manter seus dados seguros, verificando se os dispositivos móveis estão comprometidos e limitando determinadas interações com o aplicativo. Para obter mais informações, consulte o [Configurações de segurança do aplicativo Tableau Mobile](https://help.tableau.com/current/online/pt-br/mobile_security_settings-admin.htm) na ajuda do Tableau Cloud.

As políticas se aplicam apenas à versão padrão do Tableau Mobile, não às versões MAM do aplicativo. Se você implantou um aplicativo MAM, use os [parâmetros appconfig](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_ace.htm) específicos do Tableau Mobile, além das configurações do sistema MAM, para proteger o aplicativo.

## Comunicação criptografada com SSL

Como uma primeira etapa, configure o Tableau Server para usar SSL (Secure Sockets Layer) e um certificado SSL que o seus dispositivos móveis confiem. Para obter detalhes, consulte [Configurar SSL externo](https://help.tableau.com/current/server/pt-brs/ssl_config.htm) na ajuda do Tableau Server.

Os certificados emitidos por autoridades de terceiros importantes, como VeriSign e GlobalSign, são seguras e confiáveis pelos dispositivos móveis. Mas você também pode usar um certificado emitido pela autoridade de certificado corporativo interna da sua empresa. Para estabelecer a confiança entre o tipo de certificado e os dispositivos móveis da sua empresa, [consulte essas opções na base de dados de conhecimento do Tableau](https://kb.tableau.com/articles/howto/connecting-tableau-mobile-to-tableau-server-using-ssl?lang=pt-br).

## Criptografia de dados em dispositivos móveis

Depois de criptografar a comunicação entre o Tableau Mobile e o Tableau Server, você não precisa realizar mais etapas para criptografar os dados do Tableau em dispositivos móveis. A partir da versão 2022.425.6173, o Tableau Mobile criptografa automaticamente tokens de autenticação, informações de site e servidor e dados e metadados armazenados para conteúdo offline. Isso significa que, mesmo que um dispositivo seja roubado, usuários não autorizados não poderão acessar dados confidenciais.

O Tableau Mobile não criptografa dados onde não há informações confidenciais armazenadas, como configurações do usuário, GUIDs de rastreamento e dados analíticos e de falhas. Ele também não criptografa dados armazenados temporariamente no dispositivo durante o processo de compartilhamento de conteúdo, pois esses dados são removidos assim que o processo de compartilhamento é concluído.

## Conectar usuários móveis ao Tableau Server atrás do seu firewall

O método recomendado para a segurança do acesso à rede depende do uso do gerenciamento de aplicativo móvel (MAM) ou gerenciamento de dispositivo móvel (MDM).

- Se usar o MAM, defina um túnel seguro.
- Se usar o MDM, defina o VPN por aplicativo.
- Se você não gerencia dispositivos, use o VPN padrão ou um servidor de proxy reverso.

### Conectar usando um túnel seguro

Com os aplicativos iOS exclusivos, o Tableau Mobile para BlackBerry e o Tableau Mobile para Workspace ONE, os usuários podem se conectar ao Tableau Server fazendo logon no aplicativo móvel. Para configurar o túnel seguro necessário, consulte estes recursos de seu fornecedor MAM:

- [Habilitar o Secure Connect Plus](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/network-connections/setting-up-enterprise-connectivity/mca1418926684379) na ajuda do BlackBerry Dynamics.
- [Introdução ao Túnel VMware](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Tunnel_Linux/GUID-AWT-TUNNEL-INTRODUCTION.html) na ajuda do Workspace ONE.

### Conexão usando uma rede privada virtual

Com dispositivos móveis, é possível usar uma VPN como uma solução independente ou integrada a uma ferramenta MDM, como o Workspace ONE, o MobileIron, o XenMobile ou o InTune. Essas ferramentas de MDM permitem que você crie vários perfis de VPN com regras de tráfego exclusivas aplicáveis a diferentes tipos de dispositivos e, até mesmo, a aplicativos individuais. A VPN por aplicativo proporciona a segurança máxima.

Os seguintes recursos de fornecedores do MDM ajudam a configurar as opções globais e por VPN de aplicativo:

- Ajuda do Workspace ONE para [iOS](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/2203/iOS_Platform/GUID-iOSProfileOverview.html#virtual-private-network-vpn-profile-for-ios) e [Android](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Android\(Legacy\)_Platform/GUID-AWT-ANDROIDPROFILEVPN.html)
- [Ajuda do MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/pt/desktop/Configurations.htm) (Veja também [VPN por aplicativo](http://mi.extendedhelp.mobileiron.com/53/all/pt/desktop/Per-App_VPN_Configuration.htm).)
- [Ajuda de gerenciamento do endpoint do Citrix](https://docs.citrix.com/pt-br/xenmobile/xenmobile-service/policies/vpn-policy.html) (antigo XenMobile)
- [Ajuda do Microsoft Intune](https://docs.microsoft.com/pt-br/intune/vpn-settings-configure)

### Conexão usando um servidor proxy reverso

Um servidores proxy reverso gerencia todo tráfego proveniente da Internet para o Tableau Server. Juntamente com o SSL, um proxy reverso autentica o tráfego, enquanto oculta o endereço IP do servidor dos clientes. Para a configuração passo a passo, consulte a Ajuda do Tableau Server para [Windows](https://help.tableau.com/current/server/pt-br/proxy.htm#reverse-proxy-server) ou [Linux](https://help.tableau.com/current/server-linux/pt-br/proxy.htm#reverse-proxy-server), e preste atenção especial aos detalhes necessários para clientes móveis.

![Um diagrama que ilustra a conexão de um dispositivo móvel com uma fonte de dados por meio de um firewall, um proxy reverso e do Tableau Server.](/tableau/current/pt-br/mobile/mobile-admin/pt-br/Img/mobile_security.png)