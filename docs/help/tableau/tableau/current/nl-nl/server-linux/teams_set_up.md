---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f67c18bf04c787676d1e3c87c64e815a6e207d5bed9d8a91cb5c777161bbfb0
title: De Tableau-app instellen voor Microsoft 365
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7208ccda20debc78084820f3c452e17483cb41413a48960c015c5d7715777501
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Tableau-app instellen voor Microsoft 365

Met de Tableau-app voor Microsoft 365 kunnen uw gebruikers hun data bekijken en begrijpen zonder dat ze hun workflow moeten verlaten. Met de Teams-app kunnen uw gebruikers werken met Tableau-weergaven (visualisaties) en -statistieken, en Tableau Pulse-samenvattingen en -meldingen ontvangen voor de statistieken die ze volgen. Met de Word- en PowerPoint-invoegtoepassingen kunnen uw gebruikers schermafbeeldingen van weergaven en statistieken toevoegen aan hun documenten en dia's, en deze schermafbeeldingen vernieuwen om ze actueel te houden. Met de Excel-invoegtoepassing kunt u data uit Tableau-weergaven en gepubliceerde databronnen exporteren naar een werkblad, deze op aanvraag vernieuwen en Excel-data terug naar Tableau Cloud publiceren.

Als Tableau-beheerder installeert en configureert u de app om uw bestaande Tableau-site te verbinden met uw Microsoft 365-implementatie. U kunt de app voor Tableau Cloud rechtstreeks vanuit Microsoft Apps Marketplace installeren. Als u de app voor Tableau Server wilt installeren, moet u de app downloaden en sideloaden.

Zie [Toegang tot Tableau-inhoud in Microsoft 365](https://help.tableau.com/current/server-linux/nl-nl/teams_explore.htm) voor informatie over het gebruik van de Tableau-app voor Microsoft 365. Dit artikel gaat over het instellen van de app.

Opmerking: als u de taal in Tableau of Microsoft 365 hebt ingesteld op een andere ondersteunde Tableau-taal dan Engels (VS), ziet u mogelijk tekst in het Engels die niet is gelokaliseerd.

## Zie ook

- [Veelgestelde vragen over Tableau-apps op GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [Releaseopmerkingen op GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Zelfstudie om aan de slag te gaan op YouTube](https://www.youtube.com/watch?v=nsa123RgCO0)

## Vereisten

Om de Tableau-app voor Microsoft 365 in te stellen, hebt u de volgende apps, accounts en configuraties nodig.

- Tableau Cloud of Tableau Server versies 2023.1 of hoger
- Een sitebeheerdersaccount voor Tableau Cloud, of een serverbeheerdersaccount voor Tableau Server
- Een Microsoft 365 voor Enterprise-abonnement
- Microsoft Teams, Word en PowerPoint
- Een Microsoft 365-beheerdersaccount
- Gebruikerslicenties voor zowel Tableau als Microsoft 365 die aan elkaar zijn gekoppeld op basis van een van de gebruikerstoewijzingskenmerken
- IP-adresbereiken `4.152.0.0/15` en `20.2.0.0/16` toegevoegd aan uw toelatingslijst (alleen als IP-filtering is ingeschakeld op uw Tableau Cloud-site)

### Gebruikerstoewijzingskenmerken

Om eenmalige aanmelding met Tableau mogelijk te maken, wijst u de gebruikersaccounts in Microsoft 365 toe aan de gebruikersaccounts in Tableau. U kunt deze toewijzing instellen met behulp van kenmerken uit de Microsoft Teams SDK of uit het Microsoft Entra-profiel van een gebruiker.

#### Kenmerken van de Microsoft Teams SDK

| Kenmerk | Beschrijving |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/nl-nl/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | Het e-mailadres van de Microsoft Teams-gebruiker. In sommige gevallen verschilt deze waarde van het e-mailadres dat is gedefinieerd in Microsoft Entra. |
| [User Principal Name](https://learn.microsoft.com/nl-nl/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | De primaire manier waarop gebruikers zich aanmelden bij Microsoft Entra. |

#### Microsoft Entra-profielkenmerken

| Kenmerk | Beschrijving |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/nl-nl/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | Komt overeen met het kenmerk `user.mail` en vertegenwoordigt het e-mailadres van de gebruiker. |
| [Mail Nickname](https://learn.microsoft.com/nl-nl/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | Komt overeen met het kenmerk `user.mailNickname` en vertegenwoordigt een alias voor de gebruiker. |
| [Employee ID](https://learn.microsoft.com/nl-nl/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | Komt overeen met het kenmerk `user.employeeId` en vertegenwoordigt een werknemers-id die door de organisatie is toegewezen. |
| [On-Premise Distinguished Name](https://learn.microsoft.com/nl-nl/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | Komt overeen met het kenmerk `user.onPremiseDistinguishedName` en vertegenwoordigt de onderscheidende naam (DN) die is gesynchroniseerd vanuit een on-premises Active Directory. |
| [On-Premise User Principal Name](https://learn.microsoft.com/nl-nl/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | Komt overeen met het kenmerk `user.onPremiseUserPrincipalName` en vertegenwoordigt de userPrincipalName die is gesynchroniseerd vanuit een on-premises Active Directory. |
| [On-premise SAM Account Name](https://learn.microsoft.com/nl-nl/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | Komt overeen met het kenmerk `user.onPremiseSamAccountName` en vertegenwoordigt de samAccountName die is gesynchroniseerd vanuit een on-premises Active Directory. |
| [Extension Attribute X](https://learn.microsoft.com/nl-nl/graph/extensibility-overview?tabs=http) | Met Microsoft Entra kunt u maximaal 15 extra kenmerken toevoegen aan het Entra-profiel van een gebruiker. Als de Tableau-gebruikersnaam niet bestaat in Microsoft Entra, gebruikt u een uitbreidingskenmerk om de Tableau-gebruikersnaam voor elke Entra-gebruiker op te slaan. |

### Aanvullende vereisten voor Tableau Server

De Tableau-app gebruikt API-aanroepen om te communiceren met Tableau Server en om interactieve inhoud in te sluiten. Deze aanroepen moeten Tableau Server kunnen bereiken.

- Als Tableau Server zich achter een firewall bevindt, moet u inkomende HTTP-aanvragen met de IP-bereiken 4.152.0.0/15 en 20.2.0.0/16 toestaan.
- Zorg ervoor dat gebruikers op dezelfde manier toegang hebben tot Tableau Server als tot Microsoft 365.
    - Als gebruikers een VPN nodig hebben om toegang te krijgen tot Microsoft 365, moet Tableau Server via dezelfde VPN toegankelijk zijn.
    - Als gebruikers via het openbare internet toegang hebben tot Microsoft 365, dan moet Tableau Server ook via het openbare internet toegankelijk zijn.
    - Als gebruikers via mobiele apps toegang hebben tot Microsoft 365, moet Tableau Server ook toegankelijk zijn vanaf mobiele apparaten.

## De app voor Tableau Server installeren

Om de app voor Tableau Server te installeren, moet u eerst het app-manifest bewerken om de hostnaam aan te passen. Vervolgens kunt u ervoor kiezen om de Microsoft Teams-app en de Word- en PowerPoint-invoegtoepassingen te installeren. Zie de [Handleiding voor de installatie van Tableau Cloud](https://help.tableau.com/current/online/nl-nl/teams_set_up.htm) voor het installeren van de app voor Tableau Cloud.

### Download en bewerk het app-manifest

1. Ga naar GitHub en [download het app-manifest](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip).
2. Extraheer de bestanden uit het manifestbestand `tableau-server-app-for-teams.zip`.
3. Open het bestand `manifest.json` in een teksteditor.
4. Zoek in `manifest.json` naar `*.online.tableau.com` en vervang dat domein door de hostnaam van uw Tableau Server-omgeving. Als uw Tableau Server-URL `https://analytics.company.com` is, dan is de hostnaam `analytics.company.com`.
5. Sla uw wijzigingen op naar `manifest.json`.
6. Comprimeer de bestanden in de map `tableau-app-for-teams-server` om een zip-bestand te maken waarin uw wijzigingen zijn opgenomen.

### De Teams-app implementeren

#### Het app-manifest uploaden naar Microsoft Teams

Het app-beleid van uw organisatie bepaalt of u Microsoft Teams-apps kunt installeren. Voor het installeren van apps is mogelijk een Microsoft 365-beheerdersaccount vereist.

1. Open het [Microsoft Teams-beheercentrum](https://admin.teams.microsoft.com).
2. Ga naar het navigatiedeelvenster en selecteer Teams-apps > Apps beheren.
3. Selecteer Acties > Nieuwe app uploaden.
4. Upload het bestand `tableau-server-app-for-teams.zip` dat u hebt bewerkt. U ontvangt een bevestigingsbericht met een link om de app te beheren.

#### Installeer en pin de app vast voor uw gebruikers

U kunt de app installeren om deze beschikbaar te maken voor al uw gebruikers of een deel daarvan. U kunt de app ook vastzetten, zodat deze in de app-balk wordt weergegeven voor uw gebruikers.

1. Open het [Microsoft Teams-beheercentrum](https://admin.teams.microsoft.com).
2. Ga naar het navigatiedeelvenster en selecteer Teams-apps > Beleidsinstellingen.
3. Onder Geïnstalleerde apps selecteert u Apps toevoegen. Voeg vervolgens de Tableau-app toe.
4. Desgewenst (optioneel) kunt u onder Vastgezette apps de optie Apps toevoegen selecteren en vervolgens de Tableau-app toevoegen.
5. Sla uw wijzigingen op.

Nadat u de Tableau-app hebt toegevoegd, kan het tot 24 uur duren voordat de app beschikbaar is voor uw gebruikers.

### De Word-, Excel- en PowerPoint-invoegtoepassingen installeren

Tijdens de installatie van de app voor Microsoft Teams worden de Word-, Excel- en PowerPoint-invoegtoepassingen niet geïnstalleerd. U kunt de invoegtoepassingen afzonderlijk installeren in het Microsoft 365-beheercentrum.

1. Open het [Microsoft 365-beheercentrum](https://admin.cloud.microsoft.com).
2. Selecteer de optie Agents > Alle agents in het navigatievenster.
3. Select Aangepaste agent uploaden.
4. Upload het bestand `tableau-server-app-for-teams.zip` dat u hebt bewerkt.
5. Kies of u de app voor alle gebruikers of voor specifieke gebruikers wilt publiceren en of u de app vooraf wilt installeren.
6. Accepteer de machtigingen.
7. Controleer en voltooi de implementatie.

Na het voltooien van de implementatie kan het tot 72 uur duren voordat de invoegtoepassingen beschikbaar zijn voor uw gebruikers.

## De Tableau-app configureren

Nadat u de Tableau-app hebt geïnstalleerd, vraagt Microsoft Teams u om de app in te stellen. U moet uw sitedata configureren om de app te verbinden met uw Tableau-site.

### 1\. Een verbonden app maken

De Tableau-app voor Microsoft 365 gebruikt een verbonden app om gebruikers te verifiëren met eenmalige aanmelding. U maakt deze verbonden app in Tableau Cloud of Tableau Server.

1. Maak een app in Tableau Cloud of Tableau Server die met een directe vertrouwensrelatie is verbonden. Zie [Verbonden apps configureren met een directe vertrouwensrelatie voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm) of [Verbonden apps configureren met een directe vertrouwensrelatie voor Tableau Server](https://help.tableau.com/current/server/nl-nl/connected_apps_direct.htm#create-a-connected-app) voor meer informatie.
    
    - Als u de toelatingslijst met domeinen voor de verbonden app beperkt tot alleen opgegeven domeinen, voegt u de volgende domeinen toe aan de toelatingslijst.
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - Als uw gebruikers de app vanaf andere Microsoft-platforms willen openen, voegt u extra domeinen toe uit de lijst met [Microsoft 365-URL's](https://learn.microsoft.com/nl-nl/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide).
2. Schakel de verbonden app in.
3. Genereer een geheim voor een verbonden app.
4. Kopieer de client-ID, geheim-ID en geheime waarde van de verbonden app. Bewaar deze waarden. U hebt ze nodig wanneer u uw Tableau-site in Microsoft 365 configureert.

### 2\. Uw siteconfiguratie toevoegen aan de Tableau-app

Wanneer u de Tableau-app opent in Microsoft Teams, en u hebt de app nog niet geconfigureerd, dan ziet u een configuratiescherm. Om de configuratieopties van de site te openen in Word en PowerPoint, selecteert u de knop Instellingen onderaan het deelvenster voor invoegen.

1. Voer bij Label een naam in voor de site. Deze naam wordt getoond aan gebruikers van de Microsoft 365-app. Als u geen label invoert, geeft de app de sitenaam weer. Dit veld is optioneel.
2. Bij Tableau-sitenaam voert u de sitenaam in zoals deze in de URL voor uw site wordt weergegeven. Voor de URL `https://us-west-2b.online.tableau.com/#/site/mysitename/home` bijvoorbeeld voert u het volgende in: `mysitename`. Als u de app verbindt met Tableau Server en de standaardsite wilt gebruiken, laat u dit veld leeg.
3. Voor de Basis-URL voert u het gedeelte van de site-URL in dat eindigt op `tableau.com`, bijvoorbeeld, `https://us-west-2b.online.tableau.com`.
4. Bij Gebruikerstoewijzingskenmerk selecteert u het Microsoft Entra-kenmerk dat wordt gebruikt om de gebruiker te verifiëren met eenmalige aanmelding.
5. Bij Verbonden-app-ID, Geheim-ID van verbonden app en Geheime waarde van de verbonden app, plakt u de waarden die u hebt gekopieerd toen u de verbonden app maakte.
6. Selecteer Siteconfiguratie toevoegen.

De Tableau-app test de verbinding voordat de configuratiedata worden opgeslagen. De siteconfiguratie wordt niet toegevoegd als de app geen verbinding kan maken met Tableau. Deze fout kan worden veroorzaakt doordat de verbonden app niet kan verifiëren of niet is ingeschakeld, doordat de sitedata onjuist zijn of omdat het account dat u gebruikt geen Tableau-beheerdersaccount is. Het kan ook betekenen dat de app geen verbinding kan maken met Tableau Server omdat deze zich achter een firewall bevindt.

## Sitesconfiguraties toevoegen of verwijderen

Nadat u een siteconfiguratie hebt toegevoegd, kunt u extra sites toevoegen of een bestaande siteconfiguratie verwijderen.

1. Selecteer in de Tableau-app voor Microsoft Teams het tabblad Configuratie. Of selecteer de knop **Instellingen** in het deelvenster met invoegtoepassingen van Word of PowerPoint.
2. Selecteer onder Configuratie het tabblad Tableau-siteconfiguratie.
3. Als u een site wilt toevoegen, selecteert u Sitedetails toevoegen. Als u een site wilt verwijderen, selecteert u het verwijderpictogram voor de site. Deze opties worden alleen weergegeven als u sitebeheerder bent van de Tableau-site waarmee u momenteel bent verbonden.