---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38abaf9ad9eea123ba48f620688fb682123d305f7affc63e289fc6e8a015d6c6
title: Uw accountinstellingen beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/useracct.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 895477d1721910485660a8fd9605af21fddbbcbb60dd43b4a6bd8d04a526fae3
description: Manage your Tableau Cloud or Tableau Server account settings, credentials, and personal access tokens.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw accountinstellingen beheren

In Tableau Server en Tableau Cloud kunt u op de pagina Accountinstellingen uw referenties, e-mailinstellingen en gebruikersinterfaceopties op één centrale plek beheren.

## Naar uw pagina Mijn accountinstellingen gaan

Klik bovenaan een pagina op uw profielafbeelding of initialen en selecteer vervolgens **Mijn accountinstellingen**.

![Een vervolgkeuzemenu met de optie Mijn accountinstellingen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_menus_acct.png)

### Profielafbeelding

Om uw profielafbeelding te wijzigen, klikt u op de huidige afbeelding of initialen op de pagina met accountinstellingen.

![Een vervolgkeuzemenu met de optie Mijn accountinstellingen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_profile_image.png)

### Account

Onder Account ziet u de gebruikersnaam waarmee u zich aanmeldt bij Tableau Cloud of Tableau Server.

In Tableau Server kunt u naast E-mail een e-mailadres invoeren waarop u meldingen wilt ontvangen.

In Tableau Cloud kunt u naast E-mailadres een e-mailadres invoeren dat verschilt van uw gebruikersnaam.U kunt deze actie alleen uitvoeren als u een sitebeheerder bent en uw eigen e-mailadres wijzigt.Het e-mailadres wordt alleen gebruikt voor meldingen en niet voor aanmelding.

## Verificatiemethoden voor meervoudige verificatie beheren

Nadat [Tableau met MFA](https://help.tableau.com/current/online/nl-nl/to_signin.htm#mfa_register_user) is ingeschakeld en u uw verificatiemethode hebt geregistreerd, gebruikt u uw Tableau-referenties en verificatiemethode elke keer dat u zich aanmeldt bij Tableau Cloud.

Om verificatiemethoden toe te voegen of te verwijderen, kunt u op de link Mijn verificatiemethoden beheren klikken om het volgende te doen:

- Extra verificatiemethoden toevoegen voor back-updoeleinden
- Bestaande verificatiemethoden verwijderen als u ze niet meer nodig hebt

Zie [Verificatiemethoden beheren](https://help.tableau.com/current/online/nl-nl/to_signin.htm#mfa_manage_methods) in Help bij Tableau Cloud voor meer informatie.

## Uw referenties en wachtwoorden beheren

Wanneer u een werkmap of databron opent die een liveverbinding met data heeft en waarvoor u zich moet aanmelden, biedt Tableau aan om uw wachtwoord voor u op te slaan.Als u akkoord gaat, worden uw referenties opgeslagen in een cookie of een toegangstoken, afhankelijk van het datatype.U kunt deze referenties verwijderen als u de data niet meer gebruikt of als u het maximale aantal opgeslagen referenties hebt overschreden en ruimte wilt maken voor nieuwe referenties.

Voer onder Opgeslagen referenties een van de volgende handelingen uit:

- Selecteer de link Verwijderen naast een individueel toegangstoken.
- Selecteer **Alle opgeslagen referenties wissen**.

Wanneer u alle opgeslagen referenties wist, worden de volgende items uit uw gebruikersaccount verwijderd:

- Wachtwoorden die u hebt gebruikt om toegang te krijgen tot gepubliceerde databronnen of werkmappen die ermee zijn verbonden.
- Toegangstokens voor OAuth-dataverbindingen, bijvoorbeeld met data van Google of Salesforce.com.
    
    **Let op:** het verwijderen van een toegangstoken komt in feite neer op het 'vervangen van de sloten'.Als het token is opgeslagen met werkmappen of databronnen die u hebt gepubliceerd, wordt met het verwijderen van het token ook de toegang tot de data uit die werkmappen en databronnen verwijderd. Als het token is ingesloten in een extractverbinding en het extract volgens een schema wordt vernieuwd, kunnen de vernieuwingen pas worden voltooid als u de nieuwe referenties of toegangstoken in de verbinding hebt ingesloten.

## Persoonlijke toegangstokens aanmaken en beheren

Maak persoonlijke toegangstokens (PAT's) om geautomatiseerde taken te verifiëren met de Tableau REST API.Wij adviseren om voor elke automatiseringstaak waarvoor verificatie vereist is, een PAT te maken.Als u hiervoor PAT's maakt, wordt het beheer van veel geautomatiseerde taken vereenvoudigd als u een taak wilt verwijderen.Als u een taak direct wilt verwijderen, kunt u het PAT dat aan de taak is gekoppeld, intrekken.

**Opmerking:** als meervoudige verificatie (MFA) is ingeschakeld met Tableau-verificatie, zijn PAT's vereist.U moet een PAT gebruiken in plaats van een gebruikersnaam en wachtwoord om een Tableau REST API-aanmeldingsverzoek in te dienen bij Tableau Cloud.Zie [Tableau met MFA](https://help.tableau.com/current/online/nl-nl/to_signin.htm#mfa_register_user) in de Help bij Tableau Cloud voor meer informatie.

### Een persoonlijke toegangstoken maken

Voor deze procedure moet u een geheim naar een bestand kopiëren.Het geheim is de tekenreeks die u opneemt in uw automatiseringsscripts en die wordt gebruikt voor verificatie bij Tableau Cloud of Tableau Server.Behandel het geheim op dezelfde manier als een wachtwoord: bescherm het geheim en deel het niet met anderen.

1. Voer onder Persoonlijke toegangstokens een beschrijvende naam in voor het token in het veld Naam token en klik vervolgens op Token maken.
2. Klik in het dialoogvenster Persoonlijk toegangstoken op de knop Geheim kopiëren.
    
    ![Een dialoogvenster met uw geheime persoonlijke toegangstoken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pats_secret.png)
3. Plak het geheim in een bestand en bewaar dit op een veilige locatie.
4. Wanneer u klaar bent, klikt u op de knop Sluiten.

**Opmerking:** als u Tableau Server gebruikt, kunt u standaard maximaal 10 PAT's hebben.Opmerking: als u Tableau Cloud gebruikt, kunt u maximaal 104 PAT's hebben.

### Controleren wanneer een persoonlijke toegangstoken verloopt

De vervaldatum van PAT's in Tableau Cloud is afhankelijk van de site-instelling van het PAT.De standaardvervaldatum voor PAT's die op Tableau Server zijn gemaakt, is één jaar.

1. Zoek onder Persoonlijke toegangstokens de PAT-naam.
2. Controleer de vervaldatum naast de PAT-naam.

**Opmerking:** wanneer PAT's verlopen, worden ze uit uw pagina Mijn accountinstellingen verwijderd.

### Een persoonlijk toegangstoken intrekken

1. Zoek onder Persoonlijke toegangstokens de tokennaam die u wilt intrekken.
2. Klik op de knop Token intrekken (in Tableau Cloud) of Intrekken (in Tableau Server) naast de tokennaam.
3. Klik in het dialoogvenster Verwijderen op de knop Verwijderen om het PAT in te trekken.

## Verbonden clients verwijderen

De eerste keer dat u zich aanmeldt bij Tableau Server of Tableau Cloud vanaf een _verbonden client_ van Tableau zoals Tableau Desktop, Tableau Prep Builder of Tableau Mobile, wordt er een veilig vernieuwingstoken gemaakt en opgeslagen in uw account.Met dit vernieuwingstoken kunt u de site openen vanaf de verbonden client, zonder dat u zich telkens hoeft aan te melden.

U kunt een verbonden client (vernieuwingstoken) verwijderen als u deze niet meer gebruikt, of als u een nieuwe client wilt toevoegen, maar een foutmelding krijgt dat u al het maximale aantal verbonden clients gebruikt.Nadat u een verbonden client uit uw account hebt verwijderd, moet u de volgende keer dat u Tableau Server of Tableau Cloud vanaf die client opent, uw referenties opgeven.

- Klik in de sectie Verbonden clients naast de client die u wilt verwijderen op Verwijderen.

## Meldingsinstellingen wijzigen

Meldingen zijn berichten die u laten weten wanneer er iets gebeurt met inhoud die van u is, die met u is gedeeld of waarin u wordt @vermeld.

In de sectie Meldingen kunt u selecteren welke soorten meldingen u wilt ontvangen.U kunt meldingen als e-mail ontvangen, op de Tableau-site, of in uw Slack-werkruimte als uw beheerder uw site heeft verbonden met Slack.Welke soorten meldingen u ontvangt, zoals datameldingen, vermeldingen in opmerkingen en gedeelde berichten, zijn afhankelijk van uw site- en serverinstellingen.

Wanneer u Op Tableau inschakelt, kunt u meldingen bekijken door op het belpictogram in de rechterbovenhoek van uw browser te klikken en kunt u uw instellingen bijwerken door op het tandwielpictogram te klikken.

![Meldingen Mijn account voor gebruiker](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_menu_notifications_23_1.png)

**Opmerking:** configureer uw meldingsinstellingen opnieuw wanneer u een upgrade uitvoert van 2020.4 of lager naar 2021.1 en hoger.Oudere instellingen voor meldingen worden niet automatisch verplaatst naar de instelling Meldingen.

## Abonnementsinstellingen wijzigen

1. Selecteer onder **Tijdzone van abonnement** de tijdzone voor de planningen die u maakt.
2. Als u abonnementen wilt wijzigen, klikt u op **Abonnementen** bovenaan de pagina en selecteert u vervolgens een werkmap of weergave.
3. Vanuit het vervolgkeuzemenu Acties selecteert u **Planning wijzigen**, **Onderwerp wijzigen**, **De lege weergavemodus wijzigen** of **Afmelden**.
    
    (Met de optie lege weergave worden alleen abonnementsmails verzonden als er data in een weergave aanwezig zijn.Het is een goede keuze voor waarschuwingen met hoge prioriteit.)

## Datameldingen in- of uitschakelen

U kunt aangeven of u e-mailmeldingen voor meldingen op uw site vanwege herhaaldelijke fouten wilt in- of uitschakelen.

## Het bericht Databeheerfuncties in- of uitschakelen

(Alleen Tableau Cloud) Kies om het bericht voor Databeheer\-functies te verbergen of weer te geven.Als u de Databeheer\-licentie niet hebt gekocht, wordt informatie over de beschikbare functies weergegeven wanneer u bent aangemeld bij Tableau Cloud.

![Bericht Databeheer](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_DM.png)

## Uw startpagina wijzigen

Als u de startpagina wilt wijzigen die verschijnt wanneer u zich aanmeldt, navigeert u naar de gewenste pagina, klikt u op uw naam in het rechterbovengedeelte van de pagina en klikt u vervolgens op **Maak dit mijn startpagina**.Wijzigingen op uw startpagina worden doorgevoerd zodra de pagina een volgende keer volledig wordt geladen, of nadat u zich hebt afgemeld en vervolgens weer hebt aangemeld.

![Gebruikersaccountmenu](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_menus_startpage.png)

Als u wilt terugkeren naar de standaardstartpagina, klikt u op uw gebruikersnaam en vervolgens op Mijn accountinstellingen.Klik in het gedeelte voor de startpagina op **Standaardinstellingen herstellen**.(Hier wordt ook de URL van uw huidige startpagina weergegeven. Klik op de link om naar de pagina te gaan.)

![Instructies voor het wijzigen van de startpagina.Een knop met de tekst Standaardinstellingen herstellen....](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_startpage.png)

## Taal en landinstellingen wijzigen

De instelling Taal bepaalt welke taal u ziet voor de opties van de gebruikersinterface.Landinstelling heeft invloed op de weergave, bijvoorbeeld hoe getallen worden weergegeven of welke valuta wordt gebruikt.

Wijzig de Taal en Landinstelling en klik vervolgens op Wijzigingen opslaan.De taal en landinstellingen worden onmiddellijk bijgewerkt.

![Een formulier met velden voor taal- en landinstellingen en een knop om de wijzigingen op te slaan.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_langlocale.png)

**Opmerking:** als u Tableau Server gebruikt en een taal wilt selecteren die momenteel niet wordt ondersteund, neem dan contact op met uw beheerder.

## Tijdzone wijzigen voor geplande taken

Met deze instelling bepaalt u welke tijdzone wordt gebruikt voor de geplande taken die u maakt.Deze instelling is van toepassing op aangepaste schema's voor abonnementen, extractvernieuwingen en flowtaken.

Om de tijdzone te wijzigen, selecteert u uw voorkeurstijdzone in het vervolgkeuzemenu en klikt u vervolgens op Wijzigingen opslaan.Als uw tijdzone niet wordt vermeld, selecteert u Alle tijdzones weergeven.

![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/time_zone_scheduled_tasks.png)

## Uw weergavenaam, wachtwoord of e-mailadres in Tableau Server wijzigen

### Uw weergavenaam wijzigen

Als Tableau Server is geconfigureerd om het interne gebruikersbeheersysteem (lokale verificatie) te gebruiken in plaats van Active Directory, kunt u uw weergavenaam wijzigen.Selecteer de tekst van de weergavenaam en voer de nieuwe weergavenaam in. Klik vervolgens op Wijzigingen opslaan.

![Een formulier met velden voor uw gebruikersnaam, weergavenaam, e-mailadres en een knop om wijzigingen op te slaan.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_displayname1.png)

### Uw wachtwoord wijzigen

Als Tableau Server is geconfigureerd om het interne gebruikersbeheersysteem (lokale verificatie) te gebruiken in plaats van Active Directory, kunt u uw wachtwoord wijzigen door te klikken op Wachtwoord wijzigen.Klik op Wachtwoord opslaan om de wijzigingen op te slaan.

![Een formulier met velden voor uw gebruikersnaam, weergavenaam, e-mailadres en een knop om uw wachtwoord te wijzigen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_password1.png)

### Uw e-mailadres wijzigen

Als u zich abonneert op weergaven of datagestuurde meldingen op Tableau Server, wordt het bijbehorende e-mailaccount weergegeven op de pagina Mijn accountinstellingen.Voer het nieuwe e-mailadres in het tekstvak **E-mail** in en klik vervolgens op **Wijzigingen opslaan**.

![Een formulier met velden voor een gebruikersnaam, weergavenaam, e-mailadres en een knop om wijzigingen op te slaan.Er staat ook een link waarmee u uw wachtwoord kunt wijzigen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_email.png)

**Opmerking**: vanaf Tableau Server 2022.3.7 kunt u uw e-mailadres bijwerken als sitespecifieke SAML voor uw site is geconfigureerd.In Tableau Server 2022.3.6 en eerder kunnen alleen beheerders het e-mailadres van een gebruiker wijzigen.Als u uw e-mailadres niet kunt wijzigen, neem dan contact op met uw beheerder om een wijziging aan te vragen.

## Uw weergavenaam of wachtwoord wijzigen in Tableau Cloud

Als uw site niet is ingesteld voor eenmalige aanmelding (SSO), worden uw Tableau Cloud-weergavenaam en -wachtwoord gebaseerd op uw Tableau-referenties.Uw Tableau-referenties worden beheerd via uw Tableau-account. De referenties bieden u toegang tot Tableau Cloud, de Tableau-website, de klantenportal en andere bronnen.

#### Als u niet bent aangemeld bij Tableau Cloud en uw wachtwoord bent vergeten

Om uw wachtwoord opnieuw in te stellen, gaat u naar **https://online.tableau.com**, voert u de URI van uw site in (indien gevraagd), voert u het e-mailadres in dat u gebruikt om u aan te melden bij Tableau Cloud en klikt u vervolgens op de link Wachtwoord vergeten.Volg vervolgens de instructies in de e-mail die u ontvangt.

#### Als u bent aangemeld bij Tableau Cloud en u wilt uw wachtwoord of weergavenaam bijwerken

1. Open uw pagina Mijn accountinstellingen en klik op Wachtwoord wijzigen.
    
    Hiermee wordt u omgeleid naar de website van Tableau.
2. Meld u indien gevraagd aan met uw Tableau Cloud-referenties en selecteer vervolgens de link Wachtwoord wijzigen bovenaan op de pagina.
    
    - Typ in de daarvoor bestemde velden uw huidige en nieuwe wachtwoord, bevestig het nieuwe wachtwoord en klik op Wachtwoord wijzigen.
        
        ![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_online_change_password.png)
    - Als u uw weergavenaam wilt wijzigen, klikt u op Account beheren.
        
        ![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_online_dislpayname.png)
        
        Wijzig op de pagina Gebruikersprofiel uw voor- of achternaam, werk eventuele andere informatie bij die mogelijk verouderd is en klik op Bijwerken.

**Opmerking:** wanneer u uw weergavenaam of wachtwoord wijzigt, wordt u buiten Tableau Cloud omgeleid naar uw Tableau ID-accountprofiel.U kunt ook toegang krijgen tot uw Tableau ID-profiel door naar de [Tableau](http://www.tableau.com/nl-nl/)\-website te gaan en te klikken op Aanmelden.