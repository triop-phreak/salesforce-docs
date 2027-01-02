---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ce5b0de08cfd0ea24d51fc9f6b0fa9ac237d66c27ab07a35adb47b6d9b301e1
title: Projecten toevoegen en inhoud ernaar verplaatsen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3fddc9ae4fba5fbe34bb55436a053d39c5e394d161bf9c78527e663a650af86
description: Add top-level and nested projects and move content between them.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Projecten toevoegen en inhoud ernaar verplaatsen

Tableau-inhoud (zoals werkmappen of databronnen) moet zich in een project bevinden. Vanaf Tableau Server 2022.3 en Tableau Cloud oktober 2022 kunnen externe assets (zoals databases en tabellen) zich ook in projecten bevinden als Databeheer een licentie heeft en Catalog is ingeschakeld. Server- en sitebeheerders kunnen projecten op het hoogste niveau aan een site toevoegen of eruit verwijderen en gepubliceerde inhoud van het ene project naar het andere verplaatsen. Projectleiders met de juiste siterollen kunnen onderliggende projecten toevoegen of verwijderen en inhoud verplaatsen tussen projecten waarvoor ze projectleiderstoegang hebben.

Dit artikel beschrijft de stappen voor het maken en verplaatsen van projecten. Wij raden u aan ook de volgende gerelateerde inhoud te lezen:

- Zie [Projecten gebruiken om toegang tot inhoud te beheren](https://help.tableau.com/current/server-linux/nl-nl/projects.htm) voor meer informatie over projecten en wanneer of waarom u ze moet gebruiken.
- Voordat u projecthiërarchieën gaat maken, moet u vertrouwd raken met [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#projectpermissions).
- Zie [Beheer op projectniveau](https://help.tableau.com/current/server-linux/nl-nl/projects.htm#project-admin) voor informatie over de specifieke siterollen die volledige projectleiderstoegang toestaan.

## Een project op het hoogste niveau of een onderliggend (genest) project toevoegen

1. Terwijl u bent aangemeld bij Tableau Server als beheerder of projectleider, selecteert u Verkennen en voert u vervolgens een van de volgende handelingen uit:
    
    - Selecteer Nieuw > Project om een nieuw project op het hoogste niveau te maken (alleen beheerders kunnen dit doen).
    - Navigeer naar en open het project waarin u een subproject wilt maken en selecteer vervolgens Nieuw > Project. Als u niet zeker weet waar u het onderliggende project kunt vinden, selecteert u Alle projecten in het vervolgkeuzemenu naast Verkennen of gebruikt u de filters in de rechterbovenhoek.
2. Voer een naam en beschrijving in voor het project en klik vervolgens op Maken.
    
    ![Nieuw projectdialoogvenster met velden voor een projectnaam en -beschrijving.](/tableau/current/nl-nl/server-linux/nl-nl/Img/projects_new1.png)
    
    U kunt opmaak en hyperlinks in de projectbeschrijving opnemen. Selecteer **Opmaaktips weergeven** voor syntaxis. U kunt ook [Een projectafbeelding toevoegen](https://help.tableau.com/current/server-linux/nl-nl/custom_projectimage.htm).
    
    Wanneer u een projectbeschrijving invoert, voegt u een spatie toe tussen hoofdletters en haakjes om de inhoud ervan weer te geven, bijvoorbeeld 'PROJECT (a)'. Als u deze spatie weglaat, ontstaan er weergaveproblemen in de projectbeschrijving.
    
    **Opmerking:** Als u een projectbeschrijving later wilt bewerken, selecteert u deze om deze te openen, selecteert u het informatiepictogram naast de naam en klikt u vervolgens op **Bewerken**.

## Gebruik de projectstructuur om door projecten te navigeren

Standaard wordt in het deelvenster Verkennen een projectstructuur weergegeven, zodat u eenvoudig door uw projecten kunt navigeren. U kunt de projectstructuur gebruiken om subprojecten binnen een projectmap te vinden. U kunt de projectstructuur ook gebruiken om naar projecten te zoeken.  

![De projectstructuur in het Explorer-venster in Tableau Cloud.](/tableau/current/nl-nl/server-linux/nl-nl/Img/Cloud_ProjectTree.png)  

U kunt de projectstructuur verbergen en zichtbaar maken door op het pictogram voor de projectstructuur in het deelvenster Verkennen te klikken.  
  
![Het pictogram in het venster Verkennen in Tableau Cloud.](/tableau/current/nl-nl/server-linux/nl-nl/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Opmerking:** Om te zorgen dat de projectstructuur zichtbaar is, moet u op de pagina Verkennen een browservensterbreedte van ten minste 1441 px aanhouden. Bij een smaller venster (1440 px of kleiner) of een beeldscherm met een lagere resolutie is de projectstructuur niet zichtbaar.

## Een asset naar een ander project verplaatsen

1. Zoek in de sectie Verkennen naar de asset die u wilt verplaatsen. U kunt de filters in de rechterbovenhoek gebruiken om te zoeken, of u kunt door de projecthiërarchie navigeren.
2. Selecteer in het menu Acties(…) van de werkmap de optie Verplaatsen.
3. Selecteer het nieuwe project voor de werkmap en klik vervolgens op Inhoud verplaatsen.
    
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/projects_move_project.png)
    
    Als u een project verplaatst, verplaatst u alles wat zich erin bevindt, inclusief onderliggende projecten en de bijbehorende assets.

### Hoe het verplaatsen van projecten machtigingen beïnvloedt

Wanneer u een project verplaatst, worden de projectleidersmachtigingen aangepast aan de nieuwe projectomgeving.

- Wanneer de hiërarchie van het doelproject **Vergrendeld** is, worden eerdere projectleidersmachtigingen verwijderd en worden nieuwe projectleidersmachtigingen verleend op basis van de machtigingen die zijn ingesteld op het hoogste niveau van de doelhiërarchie.
- Wanneer de hiërarchie van het doelproject **Aanpasbaar** is, worden eerdere impliciet verleende projectleidersmachtigingen verwijderd, blijven expliciet ingestelde projectleidersmachtigingen behouden en worden nieuwe projectleidersmachtigingen verleend op basis van de machtigingen die zijn ingesteld op het hoogste niveau van de doelhiërarchie.

Wanneer u een project en assets verplaatst, kan dit gevolgen hebben voor de machtigingen. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#moveproject) voor meer informatie.

## Een project verwijderen

Wanneer u een project verwijdert, wordt alle Tableau-inhoud in het project ook verwijderd. Als u een project wilt verwijderen, maar niet de inhoud ervan, verplaatst u de inhoud naar een ander project en verwijdert u vervolgens het project.

Externe assets, zoals databases en tabellen, worden niet verwijderd, maar verplaatst naar het Standaardproject voor externe assets. (In Tableau Server 2022.3 en eerder zijn de assets te vinden in Externe assets.)

**Belangrijk**

- U kunt het verwijderen van een project niet ongedaan maken.
- Wanneer u een project verwijdert, wordt alle Tableau-inhoud ervan verwijderd, inclusief onderliggende projecten en hun inhoud, maar geen externe assets.
- U kunt het Standaard project of het Standaardproject voor externe assets niet verwijderen.

Een project verwijderen:

1. Zoek in de sectie Verkennen naar het project dat u wilt verwijderen. Als u niet zeker weet waar u het project kunt vinden, selecteert u Alle projecten in het vervolgkeuzemenu naast Verkennen of gebruikt u de filters in de rechterbovenhoek.
2. Selecteer in het menu Acties(…) van het project de optie Verwijderen.
3. Bevestig dat u het project wilt verwijderen.

## Vereisten voor het verplaatsen van assets

Het verplaatsen van een asset is feitelijk hetzelfde als het verwijderen ervan uit het ene project en het publiceren ervan in een ander project. Voor niet-beheerders zijn de benodigde machtigingen voor het bronproject anders dan die voor het doelproject.

### Vereiste siterol

Om assets te kunnen verplaatsen, moeten gebruikers een van de volgende siterollen hebben:

- Serverbeheerder (alleen Tableau Server)
- Sitebeheerder Creator of Sitebeheerder Explorer
- Creator of Explorer (kan publiceren)

Gebruikers met de siterol Serverbeheerder of Sitebeheerder hebben geen aanvullende mogelijkheden nodig.

### Vereiste machtigingen voor het project waar gebruikers inhoud _naartoe_ verplaatsen

Niet-beheerders moeten gemachtigd zijn om te Publiceren voor het doelproject.

### Vereiste machtigingen voor het project _waarvan_ gebruikers inhoud verplaatsen

Niet-beheerdergebruikers moeten

- De projecteigenaar, projectleider of inhoudseigenaar voor het oorspronkelijke project zijn
    
    OR
- Gemachtigd zijn om de inhoud te Verplaatsen (of de databroneigenaar voor databronnen zijn). Bij het verplaatsen van een database met de bijbehorende tabellen moet de gebruiker beschikken over de mogelijkheid Verplaatsen voor zowel de database _als_ de bijbehorende tabellen.

Zie [Inhoud verplaatsen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#MoveContent) voor meer informatie over het verplaatsen van assets.