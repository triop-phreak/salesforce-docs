---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45b3f558d48f1525a57a395bf85e224c4786a4655a0e753f64b320cd23e555cd
title: Extractvernieuwingen voor inactieve werkmappen en databronnen automatisch opschorten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/nl-nl/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ceb452810a8b461b93f50baab4c12bd45b67f32189000f50b56c896aa227b3c
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extractvernieuwingen voor inactieve werkmappen en databronnen automatisch opschorten

Om resources te besparen, kan Tableau extractvernieuwingstaken voor inactieve werkmappen en gepubliceerde databronnen automatisch opschorten.Deze functie is alleen van toepassing op volledige extractvernieuwingen en alleen op vernieuwingstaken die vaker dan één keer per week worden uitgevoerd.

De functie is niet van toepassing op:

- Incrementele extractvernieuwingen
- Wekelijkse of minder vaak uitgevoerde vernieuwingstaken
- Gepubliceerde databronnen die worden bijgewerkt door Bridge.

Extractvernieuwingstaken voor een inactieve werkmap worden opgeschort als de werkmap 32 dagen inactief is geweest.

**Opmerking:** Ondersteuning voor het automatisch opschorten van extractvernieuwingen voor databronnen is beschikbaar vanaf de Tableau Cloud-release van juli 2023.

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

## Meldingen

E-mailmeldingen worden op de volgende tijdstippen naar de eigenaar van de werkmap of databron verzonden:

- Drie dagen voordat het schema voor extractvernieuwingen wordt opgeschort
- Wanneer het schema voor extractvernieuwingen wordt opgeschort

## Opgeschorte extractvernieuwingen

Opgeschorte extractvernieuwingen worden niet automatisch hervat als iemand de werkmap gebruikt.Dit moet handmatig door een sitebeheerder worden gedaan.

Om onderbroken extractvernieuwingen te bekijken en te hervatten:

1. Meld u aan bij de site als beheerder en klik op **Taken**.
2. Klik op het tabblad **Extractvernieuwingen**.
3. Selecteer een of meer items.
4. Selecteer **Hervatten** in het menu **Acties**.