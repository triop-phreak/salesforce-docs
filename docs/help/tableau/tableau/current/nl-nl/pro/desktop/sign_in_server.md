---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a6b189f110e1f86cbe0579ca89c90eeeb605c943d590acdc9a8f35e18cc0494
title: Aanmelden bij Tableau Server of Online
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67044977b0bdb3bbf4434ac608e6302f7d956d1af262d46e66691581e6f9ea86
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aanmelden bij Tableau Server of Tableau Cloud vanuit Tableau Desktop

U moet u aanmelden om toegang te krijgen tot content op Tableau Server of Tableau Cloud.

**Opmerking:** u kunt Tableau Desktop Free Edition niet gebruiken om u aan te melden bij Tableau Server of Tableau Cloud.Zie [Vergelijking van de functies van Tableau Desktop Public Edition, Free Edition en Professional Edition](https://help.tableau.com/current/pro/desktop/nl-nl/desktop_comparison.htm "Link naar het Help-onderwerp over Desktop-versies") voor meer informatie over de gratis editie.

## Aanmelden vanuit Tableau Desktop

> [!TIP]
> 
> Het menu **Server** is van toepassing op zowel Tableau Cloud als Tableau Server.

### Aanmelden bij Tableau Cloud vanuit Tableau Desktop

1. Selecteer in Tableau Desktop**Server** > **Aanmelden**.Klik op **Tableau Cloud** in de linkerbenedenhoek.
    
    ![Een aanmeldingsvenster voor Tableau Server met velden voor serveradres, gebruikersnaam en wachtwoord.Het vervolgkeuzemenu 'Snel verbinding maken' is geopend en het serveradres is gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/online_quickconnect.png)
2. Als uw site is ingesteld voor het gebruik van Tableau-verificatie, voert u uw gebruikersnaam (e-mailadres) en wachtwoord in dat u voor Tableau Cloud gebruikt. Klik vervolgens op Aanmelden.
    
    Als meervoudige verificatie (MFA) is ingeschakeld bij Tableau-verificatie, wordt u gevraagd uw identiteit te verifiëren met de verificatie die u tijdens het MFA-registratieproces hebt geselecteerd.Nadat uw identiteit is geverifieerd, wordt u doorgestuurd naar uw site.
    
    **Opmerkingen:** 
    
    - Zie [Registreren voor meervoudige verificatie](https://help.tableau.com/current/online/nl-nl/to_signin.htm#mfa_register_user) als u zich voor het eerst aanmeldt bij Tableau Cloud of zich voor MFA registreert.
    - U moet Tableau Desktop 2021.1 of hoger gebruiken om MFA met Tableau-verificatie te kunnen gebruiken.
    - U kunt zich vanuit Tableau Desktop niet aanmelden bij Tableau Cloud Manager (TCM).
3. Als u toegang hebt tot meerdere sites, selecteert u de site die u wilt gebruiken.
    
    ![Een Tableau Cloud-aanmeldingspagina met een gebruikersnaam, een vervolgkeuzemenu voor siteselectie en een aanmeldingsknop.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/online_signin.png)

### Aanmelden bij Tableau Server vanaf Tableau Desktop

1. Selecteer in Tableau DesktopServer > Aanmelden.Voer de naam of het adres van uw Tableau-server in en klik vervolgens op Verbinden.
    
    ![Aanmeldingsvenster voor Tableau Server met een serveradresveld, een verbindingsknop en een annuleringsknop](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/desktopserversignin.png)
2. Voer een van de volgende handelingen uit, afhankelijk van of uw Tableau Server is geconfigureerd voor [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm):
    
    - Voer uw gebruikersnaam en het wachtwoord in en klik op Aanmelden.Als u toegang hebt tot meerdere sites, selecteert u de site die u wilt gebruiken.U kunt ook de naam van de site invoeren en ernaar zoeken.
        
        ![Het Tableau-aanmeldscherm met velden voor gebruikersnaam en wachtwoord.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/idpools_no_landing_page.png)
    - Selecteer op de landingspagina van Tableau Server de aanmeldingsoptie die op u van toepassing is, voer uw gebruikersnaam en wachtwoord in en klik vervolgens op Aanmelden.
        
        ![De aanmeldingspagina van Tableau met aparte opties voor algemene contractanten en adviseurs om in te loggen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/idpools_landing_page.png)

## Tableau Desktop automatisch verbonden houden met Tableau Cloud of Tableau Server

Wanneer u verbinding maakt met Tableau Cloud of Tableau Server, houdt Tableau Desktop u aangemeld van sessie tot sessie, tenzij u zich afmeldt.De volgende keer dat u Tableau Desktop start, wordt u automatisch aangemeld bij uw meest recente verbinding.U kunt eenvoudig overschakelen naar andere beschikbare server- en siteverbindingen.

U kunt op twee plaatsen zien op welke server en site u bent aangemeld, en als wie u bent aangemeld:

- In het menu **Server** worden de server en de site weergegeven waarop u bent aangemeld.Afmelden (gebruikersnaam) geeft aan als wie u bent aangemeld.
    
    ![Een Tableau Server-menu met opties om een werkmap te openen, data te publiceren, af te melden en meer.Het menu toont ook de huidige inlogstatus van de gebruiker.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/qs_connecteddesktop_2.png)
- De statusbalk geeft deze informatie ook weer.Beweeg de muis over de gebruikersnaam om de huidige server en site te zien.

### Van server wisselen, van site wisselen

Om van server te wisselen klikt u in het menu Server op Aanmelden bij een andere server en voert u de servernaam en uw aanmeldreferenties in.

Als u toegang hebt tot meerdere sites, klikt u in het menu Server op Aanmelden op een andere site.Deze optie is alleen beschikbaar voor Tableau Server\-sites.

![Er verschijnt een venster waarin een gebruiker wordt weergegeven die is aangemeld bij een Tableau-server. U krijgt de keuze om u aan te melden bij een andere server of om u af te melden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/qs_connecteddesktop_3.png)

### Afmelden of alle opgeslagen verbindingen wissen

Wanneer u zich aanmeldt bij een server en site, slaat Tableau Desktop uw referenties op in een beveiligd token dat uw verbinding onthoudt.Zodra dit token is geplaatst, kunt u direct toegang krijgen tot de server, zonder dat u zich hoeft aan te melden.

Klik op Server > Afmelden om uw aanmeldreferenties voor de huidige verbinding te wissen.Als u al uw bestaande serververbindingen wilt verwijderen, klikt u op Help > Instellingen en prestaties > Opgeslagen serveraanmeldingen wissen.

![Een menu met opties om opgeslagen serveraanmeldingen te wissen en automatische productupdates uit te schakelen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/qs_connecteddesktop_4.png)

Als u nooit wilt dat serveraanmeldingen worden opgeslagen, kan een Tableau Server-beheerder de serverinstellingen wijzigen om verbonden clients niet toe te staan.Houd er rekening mee dat deze instelling ook van invloed is op andere Tableau-clients, zoals Tableau Mobile.Zie [Verificatie voor verbonden apparaten](https://help.tableau.com/current/server/nl-nl/help.htm#devices_connected_credentials.htm) in de Tableau Server Help voor meer informatie.

### Problemen oplossen

#### De fout 'Servercertificaat wordt niet vertrouwd'

Bij het aanmelden bij Tableau Cloud vanuit Tableau Desktop met Tableau-referenties (TableauID) kan de volgende fout optreden:

'S_ervercertificaat wordt niet vertrouwd._'

Dit probleem kan optreden wanneer het lokale netwerk niet is geconfigureerd om toegang te verlenen tot de vereiste Tableau Cloud-domeinen.Om dit probleem op te lossen, neemt u contact op met uw sitebeheerder om het netwerk zo te configureren dat de vereiste domeinen voor toegang tot de Tableau Cloud-browser zijn toegestaan.Zie [Vereiste adressen, proxy's en poorten](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_proxy.htm) in de implementatiegids voor Tableau Desktop en Tableau Prep voor een volledige lijst van de benodigde domeinen.

## Gebruikersaccounts wisselen van Tableau Desktop (alleen Kerberos-verificatie)

Als uw organisatie gebruikmaakt van Tableau Desktop met Kerberos-verificatie en het lukt niet, dan wordt u gevraagd een gebruikersnaam en wachtwoord op te geven.Als u zich voor testdoeleinden wilt aanmelden als een andere gebruiker, voert u de volgende stappen uit:

1. Selecteer Van gebruiker wisselen in het menu Server.
    
    ![Tableau Server-menu met de optie 'Van gebruiker wisselen' gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_tableauserver5.png)
2. Geef in het dialoogvenster Aanmelden bij Tableau Server de nieuwe gebruikersnaam en het nieuwe wachtwoord op.

Om later aan te melden met uw normale referenties, selecteert u Server > **Wisselen naar Zelf**.

![Tableau Server-menu met de optie 'Wisselen naar Zelf' gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_tableauserver4.png)

## Rechtstreeks aanmelden bij Tableau Cloud of Tableau Server

De manier waarop u uw Tableau Cloud- of Tableau Server-site vanuit een browser opent, kan variëren afhankelijk van de configuratie van uw organisatie.Mogelijk moet u naar de URL van uw site of server gaan (zoals online.tableau.com of https://mytableauserver) of misschien maakt u gebruik van een service voor eenmalige aanmelding.

### Aanmelden met een ander gebruikersaccount in een browser

Als u bent aangemeld bij het verkeerde account, kunt u overschakelen naar een ander account.

1. Klik op Afmelden in het gebruikersmenu in de rechterbovenhoek van de pagina.
    
    ![Afmeldoptie](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_menus.png)
    
    **Opmerking:** als u de opdracht Afmelden niet ziet in het gebruikersmenu van Tableau Server, moet u de afmeldinterface gebruiken die door de externe identiteitsprovider (IdP) van uw organisatie wordt aangeboden.Neem contact op met de beheerder voor meer informatie.
2. Typ uw gebruikersnaam en het wachtwoord en klik op Aanmelden.
    
    ![Het Tableau-inlogscherm.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/sign_in.png)

### Aanmelden bij een specifieke site in een browser (alleen Tableau Server)

Als u lid bent van meerdere sites, wordt u gevraagd er een te selecteren wanneer u zich aanmeldt bij de server.Klik op een zichtbare sitenaam of zoek naar een naam om een selectie te maken uit een lijst met overeenkomende sites.

![Doorzoeken van Tableau-site.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/site_login_1.png)

De naam van de huidige site wordt weergegeven in de sitekiezer.

![Sitenaam weergegeven in sitemenu](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/site_menu_user_ex.png)