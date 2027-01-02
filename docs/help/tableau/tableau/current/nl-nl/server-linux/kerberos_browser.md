---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c55612e6fddf1afe90e3b7efa63f062b22606287f3f6bc923a799c9e18eaa8e
title: Tableau-clientondersteuning voor Kerberos SSO
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/kerberos_browser.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/kerberos_browser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1c1609c843faa28ea37823ad8fc090069130e20cef99a671526d2966c6f4662
description: Understand Tableau client and OS support for Kerberos single sign-on.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-clientondersteuning voor Kerberos SSO

In dit artikel worden enkele vereisten en nuances beschreven voor het gebruik van Kerberos Single Sign-On (SSO) met Tableau Server, afhankelijk van de specifieke Tableau-client en het besturingssysteem.De Tableau-clients die in dit artikel aan bod komen, zijn onder meer veelgebruikte webbrowsers, Tableau Desktop en de Tableau Mobile-app.

## Algemene browserclientondersteuning

Om browsergebaseerde Kerberos Single Sign-On (SSO) te gebruiken, moet aan het volgende worden voldaan:

- Kerberos moet ingeschakeld zijn op Tableau Server.
- De gebruiker moet een gebruikersnaam en wachtwoord hebben om zich aan te melden bij Tableau Server.
    
    **Opmerking:** Wanneer Kerberos SSO mislukt, kunnen gebruikers terugvallen op hun gebruikersnaam en wachtwoord, als er een terugvaloptie is ingesteld.
- De gebruiker moet via Kerberos worden geverifieerd bij Active Directory op de clientcomputer of het mobiele apparaat.Concreet betekent dit dat ze een Kerberos Ticket Granting Ticket (TGT) hebben.

## Tableau Desktop en browserclients

Op Windows of Mac kunt u Kerberos SSO gebruiken om u aan te melden bij Tableau Server vanaf de volgende versies van Tableau Desktop of browser.Waar aangegeven, is aanvullende configuratie vereist.

Windows

- Tableau Desktop 10.3 of hoger wordt ondersteund.
- Internet Explorer: ondersteund, kan configuratie vereisen; zie [Opmerking 1](#note1)
- Chrome: ondersteund, kan configuratie vereisen; zie [Opmerking 1](#note1)
- Firefox: vereist configuratie; zie [Opmerking 2](#note2)
- Safari: niet ondersteund

Mac OS X

- Tableau Desktop 10.3 of nieuwer
- Safari: ondersteund
- Chrome: zie [Opmerking 3](#note3)
- Firefox: zie [Opmerking 2](#note2)
- Internet Explorer: niet ondersteund

## Tableau Mobile-appclients

Op een iOS- of Android-apparaat kunt u de volgende versies van Tableau Mobile of mobiele browsers gebruiken om Kerberos-verificatie voor Tableau Server te gebruiken:

iOS

- Tableau Mobile-app: zie [Opmerking 4](#note4)
- Safari: zie [Opmerking 4](#note4)
- Chrome: niet ondersteund

Android: zie [Opmerking 5](#note5)

- Tableau Mobile-app
- Chrome

## Opmerkingen over het besturingssysteem en de browser

In de volgende opmerkingen worden configuratievereisten of problemen met specifieke combinaties van besturingssysteem en client beschreven.

### Opmerking 1: Internet Explorer of Chrome op Windows-bureaublad

Kerberos SSO wordt ondersteund in zowel Internet Explorer als Chrome, maar vereist configuratie in Windows-internetopties:

1. Schakel Geïntegreerde Windows-verificatie in.
2. Controleer of de URL van Tableau Server zich in de lokale intranetzone bevindt.
    
    Internet Explorer kan soms intranetzones detecteren en deze instelling configureren.Als de URL van Tableau Server niet is gedetecteerd en geconfigureerd, moet u de URL handmatig toevoegen aan de lokale intranetzone.

Geïntegreerde Windows-verificatie inschakelen:

1. Open **Internetopties** in het configuratiescherm van Windows.
2. Scrol op het tabblad **Geavanceerd** naar beneden naar het gedeelte **Beveiliging**.
3. Selecteer **Geïntegreerde Windows-verificatie inschakelen**.
4. Klik op **Toepassen**.

De URL van Tableau Server verifiëren of toevoegen aan de lokale intranetzone:

1. Open **Internetopties** in het configuratiescherm van Windows.
2. Selecteer op het tabblad **Beveiliging** de optie **Lokaal intranet** en klik vervolgens op **Sites**.
3. Klik in het dialoogvenster **Lokaal internet** op **Geavanceerd**.
    
    Zoek in het veld **Websites** naar de interne Tableau Server-URL.
    
    In sommige organisaties gebruiken IT-beheerders een jokerteken (\*) om interne URL's op te geven.De volgende URL bevat bijvoorbeeld alle servers in de interne `example.lan`\-naamruimte in de lokale intranetzone:
    
    `https://*.example.lan`
    
    De volgende afbeelding toont een specifieke URL van `https://tableau.example.lan`.
    
    ![Het dialoogvenster Lokaal intranet voor het toevoegen van websites aan een zone of het verwijderen van websites uit een zone.](/tableau/current/nl-nl/server-linux/nl-nl/Img/kerberos_intranet_zone.png)
4. Als de URL van Tableau Server URL met jokerteken niet is opgegeven in het veld **Websites**, voert u de URL van Tableau Server in het veld **Deze website aan de zone toevoegen** in en klikt u op **Toevoegen** en vervolgens op **OK**.
    
    Als de URL van Tableau Server al in de lijst met Websites staat, kunt u het dialoogvenster eenvoudig sluiten.

### Opmerking 2: Firefox op Windows of Mac OS X-bureaublad

U kunt Firefox met Kerberos SSO op Windows of Mac gebruiken om u aan te melden bij Tableau Server.Om dit te doen, moet u de volgende stappen uitvoeren om Firefox te configureren voor ondersteuning van Kerberos:

1. Voer in Firefox `about:config` in de adresbalk in.
2. Klik op **Ik zal voorzichtig zijn, dat beloof ik** wanneer u wordt gewaarschuwd over het wijzigen van geavanceerde instellingen.
3. Voer `negotiate` in het vak Zoeken in.
    
    ![Voorbeeld van een Tableau Server-configuratiepagina in Firefox.](/tableau/current/nl-nl/server-linux/nl-nl/Img/kerberos_firefox.png)
4. Dubbelklik op **network.negotiate-auth.allow-non-fqdn** en stel vervolgens de waarde in op **true**.
5. Dubbelklik op **network.negotiate-auth.trusted-uris** en voer de volledig gekwalificeerde domeinnaam (FQDN) van Tableau Server in.Bijvoorbeeld `tableau.example.com`.

### Opmerking 3: Chrome op Mac OS X-bureaublad

Volgens de documentatie van Chrome werkt Kerberos SSO op een Mac wanneer u Chrome start vanuit een terminalvenster met de volgende opdracht:

`open -a "Google Chrome.app" --args --auth-server-whitelist="tableauserver.example.com"`

waarbij `tableauserver.example.com` de URL voor Tableau Server in uw omgeving is.

Onze tests hebben echter inconsistente resultaten opgeleverd.Als u Kerberos SSO op een Mac wilt gebruiken, raden wij u aan Safari of Firefox te gebruiken.Zie het gedeelte _Integrated Authentication_ van [HTTP authentication](http://www.chromium.org/developers/design-documents/http-authentication) op de site van The Chromium Projects.

**Opmerking**: Gebruikers kunnen nog steeds Chrome op Mac OS X gebruiken om zich aan te melden bij Tableau Server, maar ze worden mogelijk gevraagd om hun gebruikersnaam en wachtwoord in te voeren (eenmalige aanmelding werkt mogelijk niet).

### Opmerking 4: Mobile Safari of Tableau Mobile op iOS

Kerberos SSO wordt ondersteund als iOS is geconfigureerd voor Kerberos.Op het iOS-apparaat moet een Kerberos-verificatieconfiguratieprofiel zijn geïnstalleerd.Meestal wordt dit gedaan door een IT-groep van het bedrijf.Tableau-ondersteuning kan u niet helpen met het configureren van iOS-apparaten voor Kerberos.Zie het [onderwerp over verificatie](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_sso.htm#kerberos-ios-and-tableau-server-only) in de _Tableau Mobile-implementatiegids_.

### Opmerking 5: Android-platform

Kerberos SSO wordt niet ondersteund in de Tableau Mobile-app op het Android-besturingssysteem.U kunt nog steeds uw Android-apparaat en de Tableau Mobile-app of een ondersteunde mobiele browser gebruiken om verbinding te maken met Tableau Server als Kerberos een terugvaloptie heeft ingesteld voor wanneer SSO geen verificatie met gebruikersnaam en wachtwoord accepteert.In dit scenario worden gebruikers niet via Kerberos geverifieerd, maar worden ze gevraagd hun referenties in te voeren bij het openen van Tableau Server.

### Meer informatie

- _Tableau Mobile-implementatiegids_: [Verificatie en toegang beheren voor Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_sso.htm)
- Zie _Webbrowsers_ onder [Technische specificaties van Tableau Server](https://www.tableau.com/nl-nl/products/techspecs#paragraph-id--211678)