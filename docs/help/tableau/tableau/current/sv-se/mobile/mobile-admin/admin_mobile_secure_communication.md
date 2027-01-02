---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b545ea582bd57636cb7e379626c7e278a2ee6fd93ee6195ea1f4f48a5ab56b18
title: Skydda kommunikation och data för Tableau Mobile
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/mobile/mobile-admin/admin_mobile_secure_communication.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_secure_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b053dc29abc010cf7ab367db309971e664ed9e8e0883be0eff823a55dd7d9d3a
description: Innan du driftsätter Tableau Mobile försäkrar du dig om att era konfidentiella data är skyddade
---
[Hoppa till huvudinnehåll](#main-content)

# Skydda kommunikation och data för Tableau Mobile

Innan du driftsätter Tableau Mobile försäkrar du dig om att era konfidentiella data är skyddade.

## Konfigurera säkerhetspolicyer för Tableau Mobile-appen

Från och med december 2022 kan Tableau Cloud-säkerhetspolicyerna för Tableau Mobile justeras. Dessa policyer hjälper till att hålla data säkra genom att kontrollera om mobila enheter har äventyrats och begränsa vissa interaktioner med appen. Se [Säkerhetsinställningar för Tableau Mobile-appen](https://help.tableau.com/current/online/sv-se/mobile_security_settings-admin.htm) i Tableau Cloud-hjälpen för mer information.

Policyerna gäller endast standardversionen av Tableau Mobile och inte MAM-versionerna av appen. Om en MAM-app har driftsatts ska du använda de [appkonfigurerade parametrarna](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_ace.htm) specifikt för Tableau Mobile, utöver ditt MAM-systems inställningar, för att göra appen säker.

## Kryptera kommunikation med SSL

Som ett första steg konfigurerar du Tableau Server att använda SSL (Secure Sockets Layer) och ett SSL-certifikat som mobilenheterna litar på. Mer information finns i [Konfigurera extern SSL](https://help.tableau.com/current/server/sv-se/ssl_config.htm) i hjälpen för Tableau Server.

Certifikat som utfärdas av någon av de stora betrodda certifikatutfärdarna som VeriSign och GlobalSign är säkra och betros av mobilenheter. Men du kan också använda ett certifikat som utfärdats av er organisations interna certifikatutfärdare. Om du vill upprätta en förtroenderelation mellan något av certifikaten och företagets mobilenheter [läser du det här i Tableaus kunskapsbas](https://kb.tableau.com/articles/howto/connecting-tableau-mobile-to-tableau-server-using-ssl?lang=sv-se).

## Datakryptering på mobilenheter

När du har krypterat kommunikationen mellan Tableau Mobile och Tableau Server behöver du inte göra något mer för att kryptera Tableau-data på mobila enheter. Från och med version 2022.425.6173 krypterar Tableau Mobile autentiseringstoken, plats- och serverinformation samt data och metadata som lagras för offlineinnehåll automatiskt. Detta betyder att även om en enhet blir stulen kan oauktoriserade användare inte komma åt känsliga data.

Tableau Mobile krypterar inte data om ingen känslig information lagras, som användarinställningar, spårnings-GUID:er samt analys- och kraschdata. Data som lagras tillfälligt på enheten medan innehåll delas krypteras inte heller, eftersom dessa data tas bort så snart delningen har slutförts.

## Ansluta mobilanvändare till Tableau Server bakom brandväggen

Vilket som är den bästa metoden för att skydda nätverket beror på om ni använder MAM (Mobile Application Management) eller MDM (Mobile Device Management).

- Om ni använder MAM konfigurerar ni en säker tunnel.
- Om ni använder MDM konfigurerar ni VPN per app.
- Om ni inte hanterar enheter använder ni standard-VPN eller en omvänd proxyserver.

### Ansluta med en säker tunnel

Med de unika iOS-apparna Tableau Mobile för BlackBerry och Tableau Mobile för Workspace ONE kan användarna ansluta till Tableau Server genom att helt enkelt logga in i mobilappen. Om du vill konfigurera den säkra tunnel som krävs läser du följande material från MAM-leverantören:

- [Enable Secure Connect Plus](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/network-connections/setting-up-enterprise-connectivity/mca1418926684379) i hjälpen för BlackBerry Dynamics.
- [Introduction to VMware Tunnel](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Tunnel_Linux/GUID-AWT-TUNNEL-INTRODUCTION.html) i hjälpen för Workspace ONE.

### Ansluta med ett virtuellt privat nätverk (VPN)

Med mobilenheter kan du använda ett virtuellt privat nätverk (VPN) som en helhetslösning eller integrerat i ett MDM-verktyg som Workspace ONE, MobileIron, XenMobile eller Intune. Med de här MDM-verktygen kan du skapa flera VPN-profiler med unika trafikregler, som du kan använda med olika typer av enheter och till och med individuella appar. Med VPN per app får ni högsta möjliga säkerhet.

Använd följande resurser från MDM-leverantörerna för att konfigurera globala alternativ och alternativ för VPN per app:

- Workspace ONE-hjälp för [iOS](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/2203/iOS_Platform/GUID-iOSProfileOverview.html#virtual-private-network-vpn-profile-for-ios) och [Android](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Android\(Legacy\)_Platform/GUID-AWT-ANDROIDPROFILEVPN.html)
- [Hjälp för MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Configurations.htm) (se även [Per-app VPN](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Per-App_VPN_Configuration.htm).)
- [Hjälp för Citrix Endpoint Management](https://docs.citrix.com/en-us/xenmobile/xenmobile-service/policies/vpn-policy.html) (hette tidigare XenMobile)
- [Hjälp för Microsoft Intune](https://docs.microsoft.com/sv-se/intune/vpn-settings-configure)

### Ansluta med en omvänd proxyserver

En omvänd proxyserver hanterar all trafik som kommer från internet till Tableau Server. I kombination med SSL autentiserar en omvänd proxyserver trafik samtidigt som serverns IP-adress döljs för klienterna. Stegvisa konfigurationsanvisningar finns i Tableau Server-hjälpen för [Windows](https://help.tableau.com/current/server/sv-se/proxy.htm#reverse-proxy-server) eller [Linux](https://help.tableau.com/current/server-linux/sv-se/proxy.htm#reverse-proxy-server). Var särskilt uppmärksam på den information som krävs för mobilklienter.

![Ett diagram som visar anslutningen av en mobil enhet till en datakälla via en brandvägg, omvänd proxy och Tableau Server.](/tableau/current/sv-se/mobile/mobile-admin/sv-se/Img/mobile_security.png)