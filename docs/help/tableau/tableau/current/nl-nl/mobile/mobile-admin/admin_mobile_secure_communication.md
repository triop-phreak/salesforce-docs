---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 596b6e84d8f3bc7831653e256b9cde4942c9f413ad59aa0790a58de7196d14cf
title: Communicatie en data beveiligen voor Tableau Mobile
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/mobile/mobile-admin/admin_mobile_secure_communication.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_secure_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f67ea7ce19042cc5cc88d56fa35b4a6543f32ead4f29d14d0a66510b4ba4dce4
description: Zorg ervoor dat uw vertrouwelijke gegevens veilig zijn voordat u Tableau Mobile implementeert
---
[Doorgaan naar hoofdinhoud](#main-content)

# Communicatie en data beveiligen voor Tableau Mobile

Zorg ervoor dat uw vertrouwelijke gegevens veilig zijn voordat u Tableau Mobile implementeert.

## Beveiligingsinstellingen van de Tableau Mobile-app

Vanaf december 2022 kunt u het Tableau Cloud-beveiligingsbeleid voor Tableau Mobile aanpassen. Met dit beleid kunt u uw gegevens veilig houden door te controleren of mobiele apparaten zijn aangetast en door bepaalde interacties met de app te beperken. Zie [Beveiligingsinstellingen Tableau Mobile-app](https://help.tableau.com/current/online/nl-nl/mobile_security_settings-admin.htm) in de Help bij Tableau Cloud voor meer informatie.

Het beleid is alleen van toepassing op de standaardversie van Tableau Mobile, niet op de MAM-versies van de app. Als u een MAM-app hebt geïmplementeerd, gebruikt u naast de instellingen van het MAM-systeem de specifieke [appconfig-parameters](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_ace.htm) voor Tableau Mobile om de app te beveiligen.

## Communicatie met SSL versleutelen

Configureer als eerste stap Tableau Server om Secure Sockets Layer en een SSL-certificaat te gebruiken dat door uw mobiele apparaten wordt vertrouwd. Zie [Externe SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config.htm) in de Help bij Tableau Server voor meer informatie.

Certificaten die zijn uitgegeven door grote externe autoriteiten als VeriSign en GlobalSign, zijn veilig en worden door mobiele apparaten vertrouwd. Maar u kunt ook een certificaat gebruiken dat is uitgegeven door de interne, zakelijke certificeringsinstantie van uw organisatie. [Zie deze opties in de Tableau Knowledge Base](https://kb.tableau.com/articles/howto/connecting-tableau-mobile-to-tableau-server-using-ssl?lang=nl-nl) om vertrouwen tot stand te brengen tussen beide typen certificaten en de mobiele apparaten van uw bedrijf.

## Dataversleuteling op mobiele apparaten

Nadat u de communicatie tussen Tableau Mobile en Tableau Server hebt versleuteld, hoeft u geen verdere stappen meer te ondernemen om Tableau-data op mobiele apparaten te versleutelen. Vanaf versie 2022.425.6173 versleutelt Tableau Mobile automatisch verificatietokens, site- en serverinformatie en data en metadata die voor offline inhoud zijn opgeslagen. Dit betekent dat zelfs als een apparaat wordt gestolen, ongeautoriseerde gebruikers geen toegang tot gevoelige data hebben.

Tableau Mobile versleutelt geen data waarin geen gevoelige informatie wordt opgeslagen, zoals gebruikersinstellingen, tracking-GUID's en analyse- en crashdata. Er worden ook geen data versleuteld die tijdelijk op het apparaat zijn opgeslagen tijdens het delen van inhoud, omdat die data worden verwijderd zodra het deelproces is voltooid.

## Mobiele gebruikers achter uw firewall met Tableau Server verbinden

De aanbevolen methode voor het beveiligen van de toegang tot uw netwerk is afhankelijk van uw gebruik van het beheer van mobiele toepassingen (MAM) of van het beheer van mobiele apparaten (MDM).

- Als u MAM gebruikt, stelt u een beveiligde tunnel in.
- Als u MDM gebruikt, stel dan een VPN per app in.
- Als u geen apparaten beheert, gebruikt u dan een standaard VPN of een reverse-proxyserver.

### Verbinding maken met een beveiligde tunnel

Met de unieke iOS-apps Tableau Mobile voor BlackBerry en Tableau Mobile voor Workspace ONE kunnen gebruikers eenvoudig verbinding met Tableau Server maken door zich aan te melden bij de mobiele app. Raadpleeg deze bronnen van uw MAM-leverancier om de noodzakelijke beveiligde tunnel te configureren:

- [Secure Connect Plus inschakelen](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/network-connections/setting-up-enterprise-connectivity/mca1418926684379) in BlackBerry Dynamics Help.
- [Inleiding tot VMware Tunnel](https://docs.vmware.com/nl/VMware-Workspace-ONE-UEM/services/Tunnel_Linux/GUID-AWT-TUNNEL-INTRODUCTION.html) in Workspace ONE Help.

### Verbinding maken met een virtueel privénetwerk

Met mobiele apparaten kunt u een VPN gebruiken als zelfstandige oplossing of geïntegreerd in een MDM-tool zoals Workspace ONE, MobileIron, XenMobile of Intune. Met deze MDM-tools kunt u meerdere VPN-profielen maken met unieke verkeersregels die u kunt toepassen op verschillende apparaattypen en zelfs individuele apps. VPN per app biedt maximale beveiliging.

De volgende bronnen van MDM-leveranciers helpen u bij het configureren van hun opties voor globaal VPN en VPN per app:

- Workspace ONE Help voor [iOS](https://docs.vmware.com/nl/VMware-Workspace-ONE-UEM/2203/iOS_Platform/GUID-iOSProfileOverview.html#virtual-private-network-vpn-profile-for-ios) en [Android](https://docs.vmware.com/nl/VMware-Workspace-ONE-UEM/services/Android\(Legacy\)_Platform/GUID-AWT-ANDROIDPROFILEVPN.html)
- [MobileIron Help](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Configurations.htm) (zie ook [VPN per app](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Per-App_VPN_Configuration.htm).)
- [Citrix Endpoint Management Help](https://docs.citrix.com/en-us/xenmobile/xenmobile-service/policies/vpn-policy.html) (vroeger XenMobile)
- [Microsoft Intune Help](https://docs.microsoft.com/nl-nl/intune/vpn-settings-configure)

### Verbinding maken met een reverse-proxyserver

Een reverse-proxyserver beheert al het verkeer dat van internet naar Tableau Server komt. In combinatie met SSL verifieert reverse-proxy het verkeer terwijl het IP-adres van de server voor clients verborgen blijft. Zie Tableau Server Help bij [Windows](https://help.tableau.com/current/server/nl-nl/proxy.htm#reverse-proxy-server) of [Linux](https://help.tableau.com/current/server-linux/nl-nl/proxy.htm#reverse-proxy-server)voor stapsgewijze installatie, en let speciaal op de gegevens die vereist zijn voor mobiele clients.

![Een diagram dat de verbinding via een firewall, reverse proxy en Tableau Server van een mobiel apparaat met een databron aangeeft.](/tableau/current/nl-nl/mobile/mobile-admin/nl-nl/Img/mobile_security.png)