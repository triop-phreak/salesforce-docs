---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6f4515bd3fb95a1c8c62cfd9b513cf475fb289bafe0b0714bff638dfc153c6a
title: Aanmelden bij Tableau Cloud Manager
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_signin.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5d9c212de1887deaa463fe2d17686292eceaf2cbfd8267ea6ea2a3c9d93ffdb
description: Sign in to Tableau Cloud Manager and navigate between sites and tenants after authenticating.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aanmelden bij Tableau Cloud Manager

Cloud-beheerders kunnen zich aanmelden bij Tableau Cloud Manager (TCM) via de Tableau Cloud-aanmeldingspagina. Als u toegang hebt tot meer dan één resource, zoals sites of tenants, kunt u na de verificatie via het sitekiezermenu tussen deze resources navigeren. Wanneer u als Cloud-beheerder wordt toegevoegd, ontvangt u een e-mail met een link om toegang te krijgen tot TCM. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie over het toevoegen van gebruikers.

## Aanmeldingsopties en -stappen

Afhankelijk van hoe Tableau Cloud Manager (TCM) is ingesteld, gebruikt u een van de volgende manieren (ook wel _verificatie_typen genoemd) om u aan te melden als Cloud-beheerder:

- **Eenmalige aanmelding**
    
    SSO (eenmalige aanmelding) betekent dat TCM zo is ingesteld dat u dezelfde gebruikersnaam en hetzelfde wachtwoord (referenties) gebruikt als voor andere toepassingen binnen uw bedrijf.
    
    Wanneer u SSO gebruikt, worden uw referenties buiten Tableau beheerd door een externe identiteitsprovider (IdP). Wanneer u zich aanmeldt bij TCM, laat de IdP Tableau weten dat u een goedgekeurde gebruiker bent. TCM ondersteunt verificatie via Google, OIDC, Salesforce en SAML.

- **Tableau met MFA**
    
    Wanneer MFA (meervoudige verificatie) is ingeschakeld met Tableau-verificatie (ook wel TableauID genoemd), gebruikt u een combinatie van uw 'Tableau met MFA'-referenties en een verificatiemethode om toegang te krijgen tot TCM.
    
    TableauID-referenties bestaan uit een e-mailadres en wachtwoord die u gebruikt om toegang te krijgen tot TCM. Met deze referenties krijgt u ook toegang tot andere inhoud op de Tableau-website, zoals whitepapers. Nadat u zich hebt geregistreerd voor MFA, kunt u een verificatiemethode kiezen. Zie [Registreren voor meervoudige verificatie](#mfa-register-user) voor meer informatie.

### Hoe weet u welk type referenties TCM gebruikt?

Als uw Tableau Cloud Manager (TCM) is ingesteld op SSO-referenties (eenmalige aanmelding), zal een Cloud-beheerder u daarvan op de hoogte stellen. U gebruikt dan dezelfde gebruikersnaam en hetzelfde wachtwoord als waarmee u zich aanmeldt bij andere toepassingen in uw organisatie.

Als TCM niet is ingesteld op SSO, kunt u zich aanmelden via Tableau met MFA. In dat geval ontvangt u een e-mailuitnodiging voor TCM. Wanneer u op de link in de e-mail klikt, kunt u uw wachtwoord aanmaken. Dat e-mailadres en wachtwoord worden uw TableauID. Vervolgens wordt u gevraagd om minstens één verificatiemethode te registreren om uw identiteit te bevestigen wanneer u zich aanmeldt.

### Aanmelden bij Tableau Cloud Manager

Voer een van de volgende handelingen uit, afhankelijk van het verificatietype:

#### Voor SSO

1. Ga naar de [Tableau Cloud Manager-aanmeldingspagina](https://cloudmanager.tableau.com/), voer uw e-mailadres in en klik op Aanmelden.
2. Voer de Uniform Resource Identifier (URI) in voor de Tableau Cloud Manager (TCM) waartoe u toegang wilt hebben en klik vervolgens op Doorgaan. U wordt doorgestuurd naar het aanmeldingsformulier voor de identiteitsprovider om de verificatie te voltooien.
    
    De URI is een unieke identificatiecode voor TCM en wordt na verificatie weergegeven in de URL. Bijvoorbeeld https://**cloudmanageruri**.cloudmanager.tableau.com. U kunt de URL als bladwijzer opslaan, zodat u snel naar die site kunt navigeren en u kunt verifiëren bij TCM.
    
    **Opmerking:** als u de URI van Cloud Manager niet meer weet, klikt u op URI vergeten en volgt u de instructies om uw e-mailadres te verifiëren. Er kan slechts één verificatiecode binnen een periode van vijf minuten worden uitgegeven. Als u de e-mail niet ziet, controleer dan uw spammap op een bericht van Tableau. Het is belangrijk dat u de code correct invoert, want meerdere foutieve pogingen leiden ertoe dat de code vervalt. Na verificatie wordt u doorgestuurd naar een lijst met de TCM en sites die aan uw gebruikersnaam zijn gekoppeld. U hoeft uw e-mailadres op deze client 30 dagen lang niet opnieuw te verifiëren.

#### Voor Tableau met MFA

1. Ga naar de [Tableau Cloud Manager-aanmeldingspagina](https://cloudmanager.tableau.com/), voer uw e-mailadres en wachtwoord in en klik daarna op Aanmelden.
2. Voer de Uniform Resource Identifier (URI) in voor de Tableau Cloud Manager (TCM) waartoe u toegang wilt hebben en klik vervolgens op Doorgaan.
3. Voer uw wachtwoord in en klik nogmaals op Aanmelden.
4. Ter voltooiing van het aanmeldingsproces volgt u de Tableau Cloud-prompt om uw identiteit te verifiëren met de methode die u tijdens de MFA-registratie hebt gekozen.
    
    - Zie [Registreren voor meervoudige verificatie](#mfa-register-user) als u zich voor het eerst aanmeldt bij TCM of wanneer u zich voor het eerst registreert voor MFA.
    - Als u bij het aanmelden bij TCM slechts één verificatiemethode hebt geregistreerd (ingebouwde verificatie, beveiligingssleutel of herstelcodes), wordt u gevraagd om een extra back-upverificatiemethode te registreren.

### Afmelden

Als u zich wilt afmelden, selecteert u uw weergavenaam in de rechterbovenhoek van een willekeurige pagina en selecteert u Afmelden.

![](/tableau/current/nl-nl/online/nl-nl/Img/to_signout.png)

Als Tableau Cloud Manager (TCM) gebruikmaakt van eenmalige aanmelding en u ziet geen optie om u af te melden, sluit u het browsertabblad of -venster. De koppeling Afmelden wordt niet weergegeven als TCM en de identiteitsprovider die de gebruikersinformatie van uw bedrijf beheert niet zijn geconfigureerd voor eenmalige afmelding.

## Uw aanmeldingsreferenties onthouden

Als u wilt dat Tableau Cloud uw gebruikersnaam onthoudt, selecteert u Mij onthouden op de aanmeldingspagina. De volgende keer dat u zich aanmeldt, wordt uw gebruikersnaam dan ingevuld, maar u moet nog wel steeds uw wachtwoord invoeren.

Voor SSO-verificatie onthoudt Tableau uw gebruikersnaam en stelt het een standaard Tableau Cloud Manager (TCM) in. Wanneer u zich weer aanmeldt, wordt uw gebruikersnaam ingevuld en wordt u doorgestuurd naar de IdP voor verificatie, zonder dat u wordt gevraagd de URI van Cloud Manager in te voeren.

In beide scenario's wordt de standaard-TCM vervangen als:

- U zich aanmeldt bij een andere TCM en Mij onthouden weer selecteert.
- U deep links (URL's die naar specifieke sites verwijzen) gebruikt om toegang te krijgen tot Tableau Cloud en Mij onthouden selecteert wanneer u zich aanmeldt bij die TCM.

Verwijder cookies via uw webbrowser als u wilt dat Tableau Cloud uw gebruikersinformatie vergeet.

## Registreren voor meervoudige verificatie

Meervoudige verificatie (MFA) is een vereiste beveiligingsmaatregel voor alle Tableau Cloud-accounts om de veiligheid van accounts te kunnen waarborgen. Met MFA ingeschakeld, moet u elke keer dat u zich aanmeldt bij Tableau Cloud Manager minstens één verificatiemethode registreren om uw identiteit te bevestigen.

MFA is een veilige methode voor accountverificatie waarbij u uw identiteit moet bewijzen door twee of meer soorten verificatiegegevens, ook wel 'factoren' genoemd, te verstrekken wanneer u zich aanmeldt bij Tableau Cloud. De eerste factor is de gebruikersnaam die en het wachtwoord dat u gebruikt om u aan te melden bij Tableau Cloud (d.w.z. uw TableauID-referenties). De extra factor is een code die wordt gegenereerd door een verificatie-app, zoals Salesforce-verificatie of een TOTP-app van derden (Time-Based One Time Passcode, ofwel op tijd gebaseerde eenmalige wachtwoordcode).

Zie [Verificatiemethoden voor meervoudige verificatie](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) (in het Engels) in de Help van Salesforce voor een vergelijking van de ondersteunde verificatiemethoden en een overzicht van de gebruiksvereisten.

Belangrijk:

- In de meeste gevallen zijn verificatiemethoden voor Tableau Cloud mobiele authenticatie-apps die u op een mobiele telefoon moet installeren.
- De optie Herstelcodes is pas beschikbaar nadat u uw eerste set verificatiemethoden hebt geregistreerd.

Registreren voor MFA:

1. Meld u aan bij Tableau Cloud Manager met uw gebruikersnaam en wachtwoord. U wordt gevraagd om u te registreren voor MFA.
2. Selecteer een verificatiemethode.
    
    Klik bijvoorbeeld op Salesforce-verificatie.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/mfa_methods_prompt.png)
3. Volg de stappen in het dialoogvenster om de geselecteerde verificatiemethode te koppelen aan uw Tableau Cloud-account.
    
    Als u bijvoorbeeld in stap 2 de Salesforce-verificatie-app hebt geselecteerd, wordt u gevraagd het volgende te doen:
    
    1. Download en installeer op een mobiel apparaat met iOS of Android de gratis Salesforce-verificatie-app via de App Store of Google Play.
    2. Nadat de installatie van de app is voltooid, opent u de app op het mobiele apparaat en tikt u op Een account toevoegen.
    3. Typ in Tableau Cloud de uitdrukking van twee woorden uit de app in het dialoogvenster en klik op Verbinding maken.
        
        ![](/tableau/current/nl-nl/online/nl-nl/Img/mfa_methods_sfauth_prompt.png)
4. Ter voltooiing van het aanmeldingsproces vraagt Tableau Cloud u om de aanvraag goed te keuren via de verificatie-app op het mobiele apparaat. Door het verzoek te accepteren, bevestigt u uw identiteit. Vervolgens wordt u doorgestuurd naar Tableau Cloud Manager.
    
    Ga bijvoorbeeld als volgt te werk als u de verificatiemethode Salesforce-verificatie gebruikt:
    
    1. Wanneer Tableau Cloud de volgende prompt weergeeft, reageert u op de pushmelding op uw mobiele apparaat.
        
        ![](/tableau/current/nl-nl/online/nl-nl/Img/mfa_desktop_prompt.png)
    2. Controleer in de Salesforce-verificatie-app of de aanvraaggegevens correct zijn.
    3. Tik op Goedkeuren. U wordt doorgestuurd naar Tableau Cloud Manager.