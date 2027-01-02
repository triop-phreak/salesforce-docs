---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fbe6c44a53cdc3aff4247364b660332726c9382baa91a4f290a9837a8b3363a
title: Verouderde inhoud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview-stale-content.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview-stale-content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42aa2119261f36bdafd81789faedad13b3324b01be5bfdf210ff27bc9a9983e2
description: Use the Stale Content view to identify and archive or delete content unused within a set time period.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verouderde inhoud

De weergave Verouderde inhoud kan worden gebruikt om inhoud te identificeren die niet is gebruikt of geopend in de opgegeven periode (weergegeven als Verouderde drempel voor toegang). U kunt deze periode in dagen instellen. De minimumwaarde voor de periode is 1 dag en de maximumwaarde is 120 dagen.

Deze weergave biedt ook informatie over de schijfruimte die wordt gebruikt door verouderde en actieve inhoud.

> [!IMPORTANT]
> 
> In eerdere versies van Tableau Server werden beheerweergaven allemaal in dezelfde werkmap weergegeven, op aparte tabbladen. De twee nieuwe beheerweergaven worden echter weergegeven als aparte werkmappen en maken geen deel uit van de bestaande werkmap voor de beheerweergave. U kunt naar de nieuwe beheerweergaven navigeren vanaf de pagina Server of Sitestatus:  
> ![De pagina Sitestatus van Tableau Cloud met een lijst met opties voor de sitestatus, waaronder een achtergronddashboard, statistieken voor ongebruikte inhoud en op inloggen gebaseerd licentiegebruik.](/tableau/current/nl-nl/server-linux/nl-nl/Img/new-admin-views-nav.png)

## Samenvatting en filters

![Uit een staafdiagram blijkt dat verouderde inhoud 47% van de totale serverruimte in beslag neemt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-stale-content.png)

**A** - Bovenaan de weergave ziet u een verklaring die de hoeveelheid ruimte samenvat die wordt gebruikt door verouderde inhoud, vergeleken met de totale gebruikte ruimte. De totale gebruikte ruimte wordt gedefinieerd als de totale schijfruimte die wordt gebruikt door actieve en verouderde inhoud.

**B** - Deze samenvatting wordt gevolgd door een grafiek met een verdere uitsplitsing van de soorten verouderde inhoud en inhoud die als actief wordt beschouwd, oftewel inhoud die is geopend in de periode onder de drempelwaarde voor verouderde inhoud. U kunt op het staafdiagram klikken en de data filteren die in de weergave worden weergegeven.

**C** - U kunt aanvullende filteropties bekijken en toepassen door op het filterpictogram te klikken. Dit filtervenster bevat:

• Drempelwaarde voor verouderde inhoud

• Site

• Project

• Inhoudseigenaar

• Grootte

• Inhoudstype

![Met het deelvenster Filters kunt u inhoud sorteren op criteria zoals drempelwaarde voor verouderde inhoud, site, project, eigenaar van de inhoud, grootte en type inhoud.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-stale-content-filters.png)

Deze filters worden op de gehele weergave toegepast.

## Details

De weergave Verouderde inhoud heeft drie secties met details, zoals hieronder beschreven:

1. **De sectie linksboven** toont u de totale ruimte die wordt gebruikt voor de geselecteerde inhoud. Op de x-as wordt het aantal dagen weergegeven dat is verstreken sinds de inhoud voor het laatst is geopend en op de y-as ziet u de grootte. Het diagram toont ook de drempelwaarde voor verouderde inhoud.
    
    Stel de gewenste drempelwaarde voor verouderde inhoud in en gebruik deze weergave om de meest verouderde inhoud te identificeren. Klik op **Verouderde werkmappen** of **Verouderde databronnen** in de balk bovenaan om te filteren op de gewenste inhoud. Selecteer de markeringen rechts van de Verouderde drempel voor toegang om meer details over de inhoud te zien. De details worden linksonder weergegeven.
    
    ![Een lijndiagram geeft de totale ruimte weer die door alle verouderde inhoud wordt ingenomen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-stale-content-top-left-section.png)
2. **De sectie rechtsboven** toont u de hoeveelheid ruimte die wordt gebruikt door elke geselecteerde inhoud. Als u bijvoorbeeld Verouderde werkmappen selecteert, wordt de ruimte weergegeven die door elke verouderde werkmap wordt gebruikt. U kunt deze sectie gebruiken om erachter te komen welke inhoud het meest verouderd is of de meeste ruimte in beslag neemt.
    
    In deze sectie kunt u inhoud identificeren die al lange tijd niet is gebruikt. Klik op **Verouderde werkmappen** of **Verouderde databronnen** op de balk bovenaan. Selecteer de oudste set ongebruikte inhoud (markeringen verder naar rechts) om meer details te bekijken. De details worden linksonder weergegeven. Dit kan uw volgende set inhoud zijn die u kunt archiveren of verwijderen, aangezien dit inhoud is die niemand heeft gebruikt, ongeacht de grootte.
    
    ![Een spreidingsdiagram geeft visueel de correlatie weer tussen het aantal dagen sinds de laatste toegang en de ruimte die door elk object wordt gebruikt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-stale-content-top-right-section.png)
3. **De sectie onderaan** toont gedetailleerde informatie over de geselecteerde inhoud, zoals hieronder weergegeven:
    
    ![Een sorteerbare tabel met zeven kolommen: Inhoudstype, Naam, Site, Project, Eigenaar, Aanmaakdatum en Datum laatste gebruik.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-stale-content-bottom-section.png)

## Verouderde inhoud archiveren of verwijderen

Vanaf 2020.3 bevat de beheerweergave Verouderde inhoud een functie waarmee u inhoud als verouderd kunt selecteren en taggen. U kunt inhoud selecteren in de sectie onderaan of in de sectie rechtsboven. Wanneer u een selectie maakt, ziet u het aantal objecten en het type inhoud dat is geselecteerd, zoals te zien in de onderstaande schermafbeelding. Klik op de knop Objecten taggen om de geselecteerde inhoud te taggen.

**Opmerking:** u kunt maximaal 1000 objecten tegelijk taggen.

In de onderstaande schermafbeelding wordt inhoud die de afgelopen 160 dagen of langer niet is geopend, geselecteerd om te worden getagd als verouderde inhoud.

![Een dashboard met 179 werkmappen en 29 databronnen die als verouderde inhoud kunnen worden gehighlight.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-stale-content-select-content-to-tag.png)

Om alle getagde inhoud te vinden, navigeert u in de webinterface van Tableau Server naar Verkennen. Selecteer het filter **Verouderde inhoud** om alle inhoud te zien die de tag Verouderde inhoud heeft. U kunt nu de inhoud selecteren en deze verplaatsen naar een project dat u gebruikt voor archivering of de inhoud verwijderen.

![Aantal werkmappen dat als verouderd is getagd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/content-stale-content-tag.png)

Als u Advanced Management op uw Tableau Server hebt staan, kunt u Content Migration Tool van Tableau gebruiken om het archiveren van verouderde inhoud volgens een regelmatige planning te beheren. U kunt bijvoorbeeld een plan ontwikkelen dat volgens een regelmatige planning wordt uitgevoerd en automatisch inhoud kan herkennen die is getagd als Verouderde inhoud en deze naar een archiefproject kan verplaatsen. Na een bepaalde tijd kan de inhoud van dit project uit het systeem worden verwijderd. Zie [Migratieplannen: Werkmappen](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_workbooks.htm) voor meer informatie.