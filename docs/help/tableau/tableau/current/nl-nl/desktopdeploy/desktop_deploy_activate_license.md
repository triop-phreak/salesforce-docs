---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0029279c20db35b81ab0aa39ce6f0e9f388e4cf9106728fd7020f3ed207fad7
title: Registreren en activeren via de gebruikersinterface
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af93934cacd2a18532aa8c7470e1b41d3d851081f05b0dc73b6e35fc748897c8
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Registreren en activeren via de gebruikersinterface

Nadat het installatieproces is voltooid, is de volgende stap het registreren en activeren van uw product.

**Opmerking:** u hoeft Tableau Desktop niet te activeren, maar u wordt wel gevraagd om u aan te melden bij Tableau.com om u te registreren.

U kunt uw licentie activeren aan de hand van de volgende opties:

- **Vanuit de gebruikersinterface**: Volg de instructies in dit onderwerp. U hebt de productcode nodig die u eerder hebt opgeslagen. Als de computer waarop u het product installeert internettoegang heeft, leidt het installatieproces u door de activering van het product.
- **Met Licentiebeheer op basis van inloggen**: Als u Tableau Server gebruikt met een productcode die is ingeschakeld voor licentiebeheer op basis van inloggen, kunt u Tableau Desktop en Tableau Prep Builder met één klik activeren. Zie [Licentiebeheer op basis van inloggen](https://help.tableau.com/current/server/nl-nl/license_lblm.htm) voor meer informatie.
- **Offline installeren**: Als u het product installeert op een computer die geen internettoegang heeft of als uw bedrijfsfirewall of proxy de toegang tot de site `licensing.tableau.com` beperkt, volgt u de aanvullende instructies bij [Uw product offline activeren](#offline) om het activeringsproces te voltooien. Om Tableau Prep Builder offline te activeren, moet u Tableau Desktop gebruiken.
- **Vanuit de opdrachtregel**: Zie [Tableau Desktop en Tableau Prep Builder activeren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm#license) en [Tableau Desktop en Tableau Prep Builder registreren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm#register) voor instructies.
- **Online activeren**: Als u Tableau Cloud hebt, meldt u zich aan bij Tableau Cloud om te activeren en gebruikt u Tableau Desktop of Tableau Prep Builder. Zie [Uw Tableau Cloud-site activeren](https://www.tableau.com/nl-nl/support/online-admin/license-based-management) voor meer informatie.

**Opmerking**: Zie [Productcodes verplaatsen of deactiveren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_move_or_deactivate.htm) om uw productcode te verplaatsen of te deactiveren.[Productcodes verplaatsen of deactiveren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_move_or_deactivate.htm)

Als u een klant bent van Tableau Cloud of een Tableau Server-klant met LBLM (licentiebeheer op basis van inloggen) ingeschakeld of u een Creator-licentie hebt gekocht, volgt u deze stappen.

1. Nadat het installatieproces is voltooid, opent u Tableau Desktop. Dit start het formulier Registratie voor Tableau waar u uw product kunt registreren en activeren.
2. Vul de velden op het registratieformulier in en klik vervolgens op Tableau activeren.
    
    ![Het aanmeldingsformulier voor de proefversie van Tableau Prep Builder.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Selecteer een van de volgende opties:
    
    - Tableau gratis gebruiken: gebruik Tableau Desktop Free Edition wanneer u maar wilt. Activeer op elk gewenst moment een betaalde licentie om toegang te krijgen tot alle functies, inclusief delen en publiceren.
    - Activeren met een productcode: Gebruik deze optie als u via de gebruikersinterface activeert en over een productcode beschikt.
    - Activeren door u aan te melden bij een server: Gebruik deze optie als u gebruikmaakt van licentiebeheer op basis van inloggen om uw product te activeren.
    
    ![Activeringsscherm van Tableau met opties voor het gebruik van een productsleutel of het aanmelden bij een server](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_offline_act.png)

- **Tableau gratis gebruiken**: meld u aan bij of maak een Tableau-account om Tableau Desktop Free Edition te installeren.
- **Activeren met een productcode**: Als u activeert met een productcode, verwijder dan alle bestaande tekst in Productcodeveld invoeren. Kopieer uw productcode (vanaf de locatie waar u deze hebt opgeslagen tijdens de procedure [De productcode vinden](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_key.htm)), plak deze in het tekstvak en klik op Activeren.
    
    ![Tableau-activeringspagina waarop om een productsleutel wordt gevraagd.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_activation_product_key.png)
    
    Er verschijnt een tweede scherm om het activeringsproces te voltooien. Klik op Doorgaan om het proces te voltooien.
    
    ![Een groen vinkje bevestigt dat Tableau succesvol is geactiveerd.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_activation_success.png)
    
    Als Tableau geen verbinding kan maken met de site die de productcode verifieert, kan Tableau de activering niet voltooien en moet u het product offline activeren. Volg de instructies bij [Uw product offline activeren](#offline) om het activeringsproces te voltooien.

- **Activeren door u aan te melden bij een server**: Als u activeert met licentiebeheer op basis van inloggen, voert u de URL van uw server in en klikt u op Verbinding maken.
    
    ![Het aanmeldvenster van de Tableau-server met velden om uw serveradres in te voeren en knoppen om verbinding te maken of te annuleren.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_activate_reg.png)
    
    Meld u aan bij uw server, voltooi indien nodig de registratiepagina en klik op Registreren.
    
    ![Tableau-aanmeldingspagina met velden voor gebruikersnaam, wachtwoord en een aanmeldknop.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_activate_lblm2.png)

- **Activeren door u aan te melden bij een server voor Tableau Cloud**: Als u activeert met Tableau Cloud klikt u op Tableau Cloud.
    
    ![Het aanmeldvenster van de Tableau-server met velden om uw serveradres in te voeren en knoppen om verbinding te maken of te annuleren.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_activate_reg.png)
    
    Meld u aan bij uw account van Tableau Cloud.
    
    ![Tableau Cloud-inlogscherm met een formulier waarop gebruikers hun e-mailadres kunnen invoeren en zich kunnen aanmelden.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_activate_cloud.png)

1. Start Tableau Prep Builder.
2. Selecteer op de pagina Activering een van de volgende opties:
    
    - Een proefversie starten: Selecteer deze optie als u geen productcode hebt, maar Tableau Prep Builder wel wilt proberen.
    - Activeren met een productcode: Gebruik deze optie als u via de gebruikersinterface activeert en over een productcode beschikt.
    - Activeren door u aan te melden bij een server: Gebruik deze optie als u gebruikmaakt van licentiebeheer op basis van inloggen om uw product te activeren.
    - Een licentie kopen: Selecteer deze optie om naar de Tableau-website te gaan en een licentie te kopen.
    
    ![In het activeringsvenster van Tableau Prep Builder wordt uitgelegd hoe u de software activeert.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/prep_activate.png)

- **Activeren met een productcode**: Als u activeert met een productcode, verwijder dan alle bestaande tekst in Productcodeveld invoeren, kopieer uw productcode (vanaf de locatie waar u deze hebt opgeslagen vanuit de procedure [De productcode vinden](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_key.htm)), plak deze in het tekstvak en klik vervolgens op Activeren.

> ![Activeringsdialoogvenster voor productcode van Tableau Prep Builder.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/prep_productkey.png)

> Vul het registratieformulier in en klik vervolgens op Registreren.
> 
> ![Het aanmeldingsformulier voor de proefversie van Tableau Prep Builder.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Activeren met licentiebeheer op basis van inloggen**: Als u activeert met licentiebeheer op basis van inloggen voert u de URL in voor uw Tableau Server of Tableau Cloud en klikt u op Verbinding maken.

> ![Activeringsscherm van Tableau Prep Builder met een prompt voor de server-URL om het product te activeren.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_prep_activate.png)

> Meld u aan bij uw server.

> ![Tableau-aanmeldingspagina met velden voor gebruikersnaam, wachtwoord en een aanmeldknop.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_activate_lblm2.png)
> 
> Klanten van Tableau Cloud worden omgeleid om zich aan te melden bij de Cloud-server.
> 
> ![Tableau Cloud-inlogscherm met een formulier waarop gebruikers hun e-mailadres kunnen invoeren en zich kunnen aanmelden.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_activate_cloud.png)

> Vul indien nodig de registratiepagina in en klik op Registreren. Wanneer uw registratie is voltooid, wordt Tableau Prep Builder geopend en kunt u beginnen met het voorbereiden van uw data.

> Nieuw bij Tableau Prep Builder? Probeer de [Zelfstudie om aan de slag te gaan](https://help.tableau.com/current/prep/nl-nl/help.htm#prep_get_started.htm) om te leren hoe u uw eerste flow kunt maken.

## Uw product offline activeren

**Opmerking:** Apple Silicon-installatieprogramma's voor Tableau Desktop en Tableau Prep Builder ondersteunen momenteel geen offline activering. Deze functionaliteit is gepland voor een toekomstige release. Als u offline wilt activeren, gebruik dan de op Intel gebaseerde installatieprogramma's.

Als u het product installeert op een computer die geen internettoegang heeft of als uw bedrijfsfirewall of proxy de toegang tot de site `licensing.tableau.com` beperkt, moet u de onderstaande stappen volgen om de activering van uw product te voltooien. Om alle stappen in deze procedure te kunnen uitvoeren, hebt u een andere computer met internettoegang nodig.

Als u versies aan het upgraden bent en u hebt betaald voor onderhoud sinds de laatste keer dat de offline activering is voltooid (alleenTableau Desktop), neem dan contact op met de [Tableau-klantenservice](mailto:customerservice@tableau.com) via e-mail om een bijgewerkte productcode te ontvangen voordat u doorgaat met offline activering.

Om Tableau Prep Builder offline te activeren, hebt u uw productcode en Tableau Desktop\-versie 2018.1 of hoger nodig, geïnstalleerd op dezelfde computer die offline is.

1. Klik in het dialoogvenster Tableau activeren op Activeren met een productcode.
    
    ![Activeringsscherm van Tableau met opties voor het gebruik van een productsleutel of het aanmelden bij een server](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_offline_act.png)
2. Voer uw productcode in en klik op Activeren.
    
    ![Een Tableau-activeringsvenster. Voer een productsleutel in om de software te activeren. Er is een link naar de Tableau Support-site beschikbaar.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/Offline_activate_prod_key.png)
3. Tableau vraagt u een bestand op te slaan dat u kunt gebruiken voor offline activering. Klik op Opslaan.
    
    ![Een foutmelding bij het activeren van Tableau.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/OfflineActivation_SaveDialog.png)
    
    **Opmerking:** Als u het offline activeringsproces uitvoert vanwege firewall- of proxybeperkingen, wordt u mogelijk niet gevraagd het activeringsbestand op te slaan. Koppel in dat geval de computer handmatig los van het netwerk en start deze procedure vervolgens opnieuw, zodat u wordt gevraagd het activeringsbestand op te slaan.
4. Sla het bestand op een locatie op die u vanaf een computer met internettoegang kunt bereiken. Gebruik de standaardbestandsnaam (`offline.tlq`).
5. Klik op **Afsluiten**.
6. Open een webbrowser op een computer met internettoegang en ga naar de pagina [Activering](http://www.tableau.com/nl-nl/support/activation) op de Tableau-website.
7. Voltooi de instructies voor Offline activering om uw bestand `offline.tlq` in te dienen en maak een bestand `activation.tlf`.
8. Sla het bestand `activation.tlf` op en kopieer het vervolgens naar de computer waarop u Tableau Desktop hebt geïnstalleerd.
9. Dubbelklik op de offline computer op het bestand `activation.tlf` om de offline activering uit te voeren.

1. Start Tableau Desktop.
2. Selecteer in het bovenste menu Help > Productcodes beheren.
3. In het dialoogvenster Productcodes beheren klikt u op Activeren.
    
    ![Dialoogvenster Productcodes beheren met de knop Activeren gehighlight.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/prep_offlineactivate.png)
4. Klik op Activeren met een productcode, voer uw Tableau Prep Builder-productcode in en klik vervolgens op **Activeren**.
    
    ![Activeringsscherm van Tableau met opties voor het gebruik van een productsleutel of het aanmelden bij een server](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop detecteert dat u offline bent en toont het volgende bericht. Klik op Opslaan om een activeringsbestand te maken.
    
    ![Offline Tableau Prep-activeringsvenster waarin wordt aangegeven dat het product niet kan worden geactiveerd.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/prep_offline_activation2.png)
6. Sla het bestand op een locatie op waartoe u toegang hebt vanaf de offline computer. Gebruik de standaardbestandsnaam (`offline.tlq`).
7. Open een webbrowser op een computer met internettoegang en ga naar de pagina [Activering](http://www.tableau.com/nl-nl/support/activation) op de Tableau-website.
8. Volg de instructies en selecteer het bestand (`offline.tlq`) dat u zojuist hebt gemaakt en upload het om een bestand `activation.tlf` te maken. U hebt dit bestand nodig om Tableau Prep Builder te activeren.
    
    ![Stappen voor probleemoplossing bij offline Tableau Prep-activering.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/prep_offline_activation3.png)
9. Klik op Activeringsbestand uploaden. U zou een bevestigingsvenster moeten zien waarin staat dat het uploaden gelukt is.
    
    ![Bevestigingsbericht dat de activering van Tableau Prep is gelukt.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/prep_offline_activation4.png)
10. Klik in het bevestigingsvenster op de link om het activeringsbestand te downloaden en het activeringsproces te voltooien.
11. Kopieer het bestand activation.tlf naar de computer waarop Tableau Prep Builder is geïnstalleerd.
12. Dubbelklik op de offline computer op het bestand activation.tlf om de offline activering uit te voeren.
13. Sluit Tableau Desktop af.
14. Start Tableau Prep Builder. U wordt gevraagd het registratieprocesformulier in te vullen om het product te registreren. Als u eerder een Tableau-product hebt geregistreerd, worden de velden mogelijk automatisch ingevuld.