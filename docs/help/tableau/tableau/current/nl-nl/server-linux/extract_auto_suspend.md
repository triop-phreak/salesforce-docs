---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8ddfb73806d91874035236df4a928b5d85f7a5822b0587f82d29073652e346d
title: Extractvernieuwingen voor inactieve werkmappen en databronnen automatisch opschorten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5d7a9334b1c3d67b242c80113719e4e57ceab02ac8940e07940809eac4ce956
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extractvernieuwingen voor inactieve werkmappen en databronnen automatisch opschorten

Om resources te besparen, kan Tableau extractvernieuwingstaken voor inactieve werkmappen en gepubliceerde databronnen automatisch opschorten.Deze functie is alleen van toepassing op volledige extractvernieuwingen en alleen op vernieuwingstaken die vaker dan één keer per week worden uitgevoerd.

De functie is niet van toepassing op:

- Incrementele extractvernieuwingen
- Wekelijkse of minder vaak uitgevoerde vernieuwingstaken
- Gepubliceerde databronnen die worden bijgewerkt door Bridge.

Serverbeheerders kunnen configureren hoe lang een werkmap inactief moet zijn voordat extractvernieuwingstaken worden opgeschort.Zie [De functie voor het opschorten van extractvernieuwingen configureren](#Config_auto-suspend) hieronder voor meer informatie.

**Opmerking:** Ondersteuning voor het automatisch opschorten van extractvernieuwingen voor databronnen is beschikbaar vanaf Tableau Server versie 2023.3.

Als een van de volgende gebeurtenissen zich voordoet in een werkmap, wordt de afteltimer voor inactiviteit van de werkmap opnieuw ingesteld:

- De werkboekbladen worden bekeken
- Er wordt een datagestuurde melding of abonnement ingesteld op de werkmap
- De werkmap wordt gedownload
- De werkmap wordt verplaatst of krijgt een andere eigenaar

Voor een gepubliceerde databron geldt dat de inactiviteitsteller opnieuw wordt ingesteld na elke gebeurtenis waarbij data uit de databron wordt opgehaald.Deze omvatten:

- Er wordt een werkmapweergave geladen die met de databron is verbonden
- De pagina Data opvragen wordt bezocht
- Tableau Desktop verbinding maken met de databron
- Er wordt een werkmap geopend in webauthoring die een gepubliceerde databron gebruikt, zelfs zonder de werkmap te publiceren
- Er worden Tableau Prep-flows uitgevoerd (inclusief geplande Prep Conductor-uitvoeringen) die een databron als flowinvoer gebruiken
- In geval van een Tableau Pulse-statistieksamenvatting of gebruikersweergave die gebruikmaakt van een gepubliceerde databron
- In geval van door de gebruiker geactiveerde 'Nu uitvoeren'-vernieuwingen van een databron

## De functie voor het opschorten van extractvernieuwingen configureren

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Ga naar het tabblad Algemeen van de pagina Instellingen voor de site:
    
    - Als u één site hebt, klikt u bovenaan het browservenster op Instellingen en Algemeen.
    - Als u meerdere sites hebt, selecteert u de site die u wilt configureren en klikt u op Instellingen en Algemeen.
3. Op de pagina Algemeen doet u het volgende:
    
    - Onder Extractvernieuwingstaken automatisch opschorten, selecteert u het selectievakje Extractvernieuwingstaken voor inactieve werkmappen automatisch opschorten.
    - Geef het aantal dagen (van 7 tot en met 100) op dat een werkmap inactief moet zijn voordat extractvernieuwingstaken worden opgeschort.De standaardwaarde is 32 dagen.
    - Klik op **Opslaan**.

## Meldingen

E-mailmeldingen worden op de volgende tijdstippen naar de eigenaar van de werkmap of databron verzonden:

- Drie dagen voordat het schema voor extractvernieuwingen wordt opgeschort
- Wanneer het schema voor extractvernieuwingen wordt opgeschort

## Opgeschorte extractvernieuwingen

Opgeschorte extractvernieuwingen worden niet automatisch hervat als iemand de werkmap gebruikt.Dit moet handmatig worden gedaan door een server- of sitebeheerder.

Om onderbroken extractvernieuwingen te bekijken en te hervatten:

1. Meld u aan bij de site als beheerder en klik op **Taken**.
2. Klik op het tabblad **Extractvernieuwingen**.
3. Selecteer een of meer items.
4. Selecteer **Hervatten** in het menu **Acties**.