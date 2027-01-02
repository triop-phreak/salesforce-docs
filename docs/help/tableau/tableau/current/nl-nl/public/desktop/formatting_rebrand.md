---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50d868151110a6bc916e30545bf1934dfdcd383c5e3bf5435455db5c7a26cf5d
title: De vormgeving van een dashboard aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af02fe25e7050660790ac093396070251290eb76e0e413fe498de0268d4d226f
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# De vormgeving van een dashboard aanpassen

Tableau Desktop heeft best practices voor visualisatie ingebouwd in de standaard opmaakinstellingen, zodat uw visualisaties er vanaf het begin geweldig uitzien.Maar misschien wilt u de opmaakinstellingen voor een dashboard wijzigen, bijvoorbeeld om deze af te stemmen op de huisstijl van uw organisatie.

In dit artikel leest u hoe u de vormgeving van het dashboard van een fictieve organisatie, genaamd Citywide Bike Share, kunt aanpassen.De kleuren van het merk zijn turquoise, oranje en grijs en het lettertype is Century Gothic.De algehele uitstraling is licht en overzichtelijk, en natuurlijk draait het allemaal om fietsen!

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Voor</th><th style="text-align: left;">Na</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/formatting_rebrand_before.png" alt="Een kaart, staafdiagrammen en een lijndiagram die het gedrag van gebruikers van deelfietsen in Chicago illustreren."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/formatting_rebrand_after.png" alt="Een dialoogvenster voor het bewerken van grote en kleine maatstrepen."></td></tr></tbody></table>

## De lettertypen en de lettertypekleur van uw titels wijzigen

Lettertypen en kleuren vormen doorgaans een belangrijk onderdeel van de huisstijl van een organisatie.De snelste manier om een snelle, grootschalige wijziging in alle titels in uw dashboard door te voeren, is door ze op werkmapniveau te wijzigen.Een werkmap is de grootst mogelijke container voor opmaakinstellingen.

1. Klik op Opmaken > Werkmap.
2. Breng uw wijzigingen aan onder Lettertypen in het deelvenster Werkmap opmaken.
    
    Hier hebben we het lettertype gewijzigd in Century Gothic en de kleur van het lettertype in turquoise.We hebben ervoor gekozen om elke titel in de werkmap te wijzigen, maar u kunt ook het uiterlijk van afzonderlijke titels wijzigen.
    
    ![Een opnieuw opgemaakte kaart, staafdiagrammen en een lijndiagram die het gedrag van gebruikers van deelfietsen in Chicago illustreren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand1.png)
    
    Als het lettertype dat u wilt gebruiken niet standaard is opgenomen in Tableau, kunt u het toevoegen.Zie [Aangepaste lettertypen gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_create_custom_fonts.htm) voor details.

## De kleuren van markeringen wijzigen

Markeringen vertegenwoordigen data in een weergave.In dit scenario van het aanpassen van de vormgeving tonen de markeringen locaties voor fietsdeeldiensten.Het wijzigen van de kleur van de markeringen is een andere manier om de huisstijl van uw organisatie over te brengen aan uw doelgroep.Voor bepaalde typen markeringen kunt u ook halo's toevoegen en opmaken. Dit zijn gekleurde ringen rond een markering.

1. Ga naar een weergave op uw dashboard en klik op Ga naar blad via het snelkoppelingsmenu van de weergave.
2. Klik in de weergave op Kleur op de kaart Markeringen.
3. Maak uw nieuwe kleurkeuze.
    
    Hier hebben we de markeringen op de kaart van Chicago Ride Share gewijzigd naar grijs met een turquoise halo:
    
    ![Een opnieuw opgemaakte kaart, staafdiagrammen en een lijndiagram die het gedrag van gebruikers van deelfietsen in Chicago illustreren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand2.png)
4. Herhaal de bovenstaande stappen voor elke weergave in uw dashboard.

Als u een kleur wilt gebruiken die niet beschikbaar is, kunt u uw eigen aangepaste kleurenpalet maken.Zie [Aangepaste kleurenpaletten maken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_create_custom_colors.htm) voor details.Hier hebben we bijvoorbeeld de kleuren in het staafdiagram gewijzigd door een aangepast uiteenlopend kleurenpalet te maken.

![Een opnieuw opgemaakte kaart, staafdiagrammen en een lijndiagram die het gedrag van gebruikers van deelfietsen in Chicago illustreren, met het dialoogvenster met uiteenlopende kleuren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand3.png)

Met slechts een paar wijzigingen in lettertypen en kleuren van markeringen, krijgt de merkstrategie van het dashboard al vorm.

![Een opnieuw opgemaakte kaart, staafdiagrammen en een lijndiagram die het gedrag van gebruikers van deelfietsen in Chicago illustreren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand4.png)

## Uw knopinfo aanpassen

De knopinfo verschijnt wanneer u de muisaanwijzer over een markering beweegt.Standaard wordt knopinfo voor de meeste weergaven getoond.Het tonen van knopinfo is een geweldige manier om uw merk te versterken en een beter verhaal te vertellen.

Dit is hoe de knopinfo van de kaart er standaard uitzag:

![Een opnieuw opgemaakte kaart en knopinfo waarop een ander kleurenschema is toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand6.png)

1. Ga naar het werkblad van de weergave en klik op Werkblad > Knopinfo.
2. Controleer of de knopinfo de details bevat die u wilt weergeven.U kunt het lettertype, de volgorde, de bewoording, de uitlijning en de kleur wijzigen.
    
    Voor dit scenario van aanpassen van de vormgeving hebben we het aantal items verminderd dat in de knopinfo wordt weergegeven, zodat gebruikers sneller kunnen zien waar ze het meest in geïnteresseerd zijn. We hebben ook een paar items opnieuw geformuleerd en de kleur oranje toegevoegd als contrasterende, merkspecifieke kleur:
    
    ![Twee dialoogvensters Knopinfo bewerken die op verschillende manieren zijn opgemaakt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand5.png)
    
    Dit is hoe de knopinfo van de kaart er nu uitziet:
    
    ![Een opnieuw opgemaakte kaart en knopinfo waarop een ander kleurenschema is toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand7.png)

## Een afbeelding of logo toevoegen

Door uw eigen afbeeldingen toe te voegen, kunt u het merk van uw organisatie ook in een werkmap verwerken.U kunt bijvoorbeeld een logo importeren en dit bovenaan uw dashboard gebruiken in plaats van de standaarddashboardtitel weer te geven.

Om de titel te verwijderen en een afbeelding toe te voegen:

1. Stop in het deelvenster Dashboard met het weergeven van de dashboardtitel door het selectievakje Dashboardtitel tonen in de linker benedenhoek te wissen.
    
    ![Deelvenster Objecten met de optie Dashboardtitel tonen niet aangevinkt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand10.png)
2. Sleep het object Afbeelding naar het gebied waarin u uw logo wilt weergeven.Mogelijk moet u ook andere dashboardobjecten aanpassen of verwijderen.
    
    ![Sleep een afbeelding naar een dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand13.gif)  
    Klik op de afbeelding om de animatie opnieuw af te spelen
    
    Hier ziet u onze definitieve, opnieuw vormgegeven werkmap:
    
    ![Een opnieuw opgemaakte kaart, staafdiagrammen en een lijndiagram die het gedrag van gebruikers van deelfietsen in Chicago illustreren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_rebrand14.png)