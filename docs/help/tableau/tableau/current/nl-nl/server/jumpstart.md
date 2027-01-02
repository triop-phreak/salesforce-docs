---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c647bcf01a934827759a53524c88740376c2a25dd77675d81d82fdfe5d4ee31b
title: Snelstartinstallatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/nl-nl/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9272fe4d8f91b4cd1571058e71475aef00fd34c577085de0e40e9671a1c52f4a
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snelstartinstallatie

In dit onderwerp worden alle stappen beschreven die nodig zijn om een eenvoudige, snelle installatie van Tableau Server uit te voeren. Het doel van de hier beschreven configuratie is om de snelste en eenvoudigste manier te bieden om Tableau Server te installeren. Gebruik deze procedure als oefening om de installatie, het beheer en de gebruikerservaring van Tableau Server uit te proberen voordat u de server daadwerkelijk implementeert.

**Belangrijk**: Gebruik deze procedure niet als een op zichzelf staande resource voor de implementatie van Tableau Server in een productieomgeving. Raadpleeg de inhoud op [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm) om Tableau Server in een productieomgeving te implementeren.

Met de procedures in dit onderwerp installeert u een instantie van Tableau Server voor Windows met behulp van een lokaal identiteitenarchief.

## Voordat u begint

Bekijk het onderwerp [Voor de installatie...](https://help.tableau.com/current/server/nl-nl/requ.htm). Bij deze procedure wordt ervan uitgegaan dat u Windows op conforme hardware hebt geïnstalleerd en dat u voldoet aan de omgevingsvereisten die in dat onderwerp worden gespecificeerd.

Houd er rekening mee dat de computer waarop u de installatie uitvoert, moet voldoen aan de minimale hardwarevereisten die in [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm) zijn gespecificeerd. Het installatieprogramma installeert Tableau Server niet op systemen die niet voldoen aan de minimale hardwarevereisten.

## Stap 1: Tableau Server installeren en Tableau Services Manager starten

1. Dubbelklik op het installatiebestand.
2. Volg de instructies op het scherm om de installatie te voltooien en de toepassing te installeren.
    
    ![Image van de installatie waarmee u het bestandspad kunt wijzigen](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-path.png)
    
    Het standaardinstallatiepad is `C:\Program Files\Tableau\Tableau Server`. U kunt een andere locatie kiezen, inclusief een andere schijf, door naar een nieuw pad te bladeren of dit te typen.
    
    Als u een prompt krijgt van Windows Defender Firewall, klik dan op Toegang verlenen. Het kan zijn dat u dit meerdere keren moet doen om de installatie te voltooien.
3. Klik op Volgende.
    
    ![Image van de installatie waarmee u het installatietype kunt wijzigen](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-type.png)
    
    Op de pagina Serverinstallatietype kunt u opgeven of u het eerste knooppunt van een serverinstallatie installeert, of extra knooppunten in een installatie met meerdere knooppunten. U hoeft deze standaardinstelling (Een nieuwe Tableau Server-installatie maken.) niet te wijzigen, tenzij u een Tableau Server met meerdere knooppunten installeert. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm) als u een Tableau Server met meerdere knooppunten installeert.
4. Klik op Volgende.
    
    ![Image van de installatie waarmee u het installatietype kunt wijzigen](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-activation-type.png)
    
    Selecteer op de pagina Type productactivering of u de ATR-service (authorization-to-run) wilt gebruiken om Tableau Server te activeren en klik vervolgens op Installeren.
5. Klik op Afronden nadat de installatie is voltooid. Vervolgens wordt de TSM-configuratiewebpagina geopend op de computer waarop u Tableau Server installeert.

## Stap 2: Tableau Server activeren en registreren

Voordat u Tableau Server kunt configureren, moet u een licentie ervan activeren en registreren. Zie [Tableau Server activeren en registreren](https://help.tableau.com/current/server/nl-nl/activate.htm) voor meer informatie.

1. [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm).
2. Voer op de pagina **Activeren** uw productcode in of plak deze en klik op **Productcode activeren**.
    
    Nadat uw productcode is geactiveerd, verschijnt deze onder **Geactiveerde productcodes**.
    
    ![Een activeringsscherm voor Tableau Server, met een veld voor het invoeren van de 20-cijferige licentiecode voor het product.](/tableau/current/nl-nl/server/nl-nl/Img/install_01_activate.png)
3. Als u een andere productcode wilt activeren, voert u de nieuwe productcode in en klikt u vervolgens op Productcode activeren. Nadat uw productcode is geactiveerd, verschijnt deze onder Geactiveerde productcodes.
4. Wanneer u klaar bent met het activeren van de productcodes, klikt u op Volgende.
    
    **Opmerking:** als de productcodes die u hebt geactiveerd, niet de benodigde capaciteit hebben, bijvoorbeeld niet genoeg cores of alleen een productcode voor de rol Viewer, geeft Tableau Services Manager het dialoogvenster Onvoldoende licenties toegepast weer. Klik op Nog een productcode activeren om nog een productcode toe te voegen en de capaciteit van de Tableau Server-installatie te vergroten.
    
    ![Een melding dat de activering van productcodes voor Tableau Server-implementatie onvoldoende is.](/tableau/current/nl-nl/server/nl-nl/Img/install_01_insufficient_product_keys.png)
5. Voer op de pagina Registreren uw informatie in de velden in en klik op Registreren.
    
    ![Registratiestap van de activeringswizard voor Tableau Server, met verplichte velden voor het invullen van contactgegevens, bedrijfsgegevens en regionale gegevens.](/tableau/current/nl-nl/server/nl-nl/Img/install_02_register.png)

## Stap 3: Het lokale identiteitenarchief configureren

U moet de identiteitenarchiefinstellingen configureren. Deze procedure vereenvoudigt de installatie door het identiteitenarchief in te stellen op lokale verificatie. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server/nl-nl/config_general.htm) voor meer informatie over het aanpassen van deze standaardinstellingen.

![Een configuratieformulier met aanpasbare installatie-instellingen.](/tableau/current/nl-nl/server/nl-nl/Img/config_setup_default_win.png)

Nadat u de opties op deze pagina hebt geconfigureerd, klikt u op Initialiseren.

Het initialisatieproces kan enige tijd duren. Wanneer de initialisatie is voltooid, wordt de volgende pagina weergegeven:

![Het dialoogvenster Initialisatie voltooid.](/tableau/current/nl-nl/server/nl-nl/Img/config_setup_initialize_complete.png)

## Stap 4: Een beheerdersaccount toevoegen

De laatste stap bij het activeren van Tableau Server is het toevoegen van het initiële beheerdersaccount. De beheerder heeft volledige toegang tot de server, inclusief de mogelijkheid om gebruikers, groepen en projecten te beheren. Meer details vindt u op [Een beheerdersaccount toevoegen](https://help.tableau.com/current/server/nl-nl/startup.htm).

Nadat de initialisatie van Tableau Server is voltooid, geeft het installatieprogramma een pagina weer waarin u de Tableau Server-beheerder kunt aanmaken.

Geef een naam en wachtwoord op die u voor het beheerdersaccount wilt gebruiken.

Als u op afstand installeert, moet u zich aanmelden bij TSM op de fysieke computer waarop Tableau Server wordt geïnstalleerd, of u kunt op afstand verbinding maken met de computer en de tabcmd-opdracht [initialuser](https://help.tableau.com/current/server/nl-nl/tabcmd_cmd.htm#initialu) uitvoeren vanuit een shell.

Gebruik het beheerdersaccount dat u in deze stap hebt gemaakt om toegang te krijgen tot de beheerwebpagina's van Tableau Server. Zie [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server/nl-nl/sign_in_server_admin.htm).

## Stap 5: Uw installatie valideren

Dit is een optionele stap, maar als u een goede manier zoekt om te valideren dat Tableau Server correct is geïnstalleerd en correct werkt, kunt u de ingebouwde [Beheerweergaven](https://help.tableau.com/current/server/nl-nl/adminview.htm) in Tableau Server bekijken.