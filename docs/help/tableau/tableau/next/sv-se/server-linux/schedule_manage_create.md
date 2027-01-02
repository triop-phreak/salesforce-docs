---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3dacf964697f189aaf3c23b91ed5771576baf34395b7132a27e9b2e230cde409
title: Skapa eller ändra ett schema
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39b6d4c62297d7820702bd89de95904af62ad5e27f2f8f8c4d5a9d41b961caa7
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa eller ändra ett schema

Sidan Scheman är endast tillgänglig för Tableau Server-administratörer. Här visas en lista över scheman där namn, typ, omfattning, antal, beteende (samtidigt eller seriell bearbetning) visas samt när de ska köras.

**Obs!** Vid aktivering av anpassade scheman för prenumerationer på en eller flera platser får användarna möjlighet att styra schemat för deras prenumerationer på dessa platser. Mer information finns i [Aktivera anpassade scheman för prenumerationer](https://help.tableau.com/v0.0/server-linux/sv-se/schedule_enable_custom.htm).

## Så här skapar du ett nytt schema

1. Klicka på Scheman på en plats.
2. Klicka på **Nytt schema**.

![En dialogruta för skapa ett schema med platsstatus, analys och inställningar. En lista över platsstatusalternativ, inklusive en instrumentpanel för bakgrundsprocessorn, statistik för oanvänt innehåll och inloggningsbaserad licensanvändning.](/tableau/next/sv-se/server-linux/sv-se/Img/new-schedule-create.png)

4. Ange ett beskrivande Namn för schemat.
5. Välj vilken **typ av uppgift** som ska hanteras i schemat – uppdatera extrakt, köra flöden eller leverera prenumerationer.
6. Du måste ange en prioritetsordning mellan 1 och 100 där 1 är högsta prioritet. Denna prioritet tilldelas uppgifterna som standard. Om det finns två väntande uppgifter i kön bedömer bakgrundsprocessorn prioritet för extraktuppdatering och flöden samt schemaprioritering för prenumerationen för att välja vilken som ska köras först. Mer information finns i [Hur schemalagda serverjobb prioriteras](https://help.tableau.com/v0.0/server-linux/sv-se/task_prioritization.htm).
7. Körning: välj om schemat ska köras parallellt eller seriellt. Scheman som körs parallellt körs i alla tillgängliga bakgrundsprocessor-processer så att de kan slutföras snabbare.
    
    **Obs!** Scheman som tillhör samma arbetsbok körs alltid seriellt, även om du väljer parallellt.
8. Avsluta definition av schemat. Scheman kan definieras som per timme, dagliga, veckovisa eller månatliga. **Frekvensen** fylls i automatiskt baserat på vilka val du gör.
    
    ![En navigeringsmeny med platsstatus, analys och inställningar. En lista över platsstatusalternativ, inklusive en instrumentpanel för bakgrundsprocessorn, statistik för oanvänt innehåll och inloggningsbaserad licensanvändning.](/tableau/next/sv-se/server-linux/sv-se/Img/new-schedule-monthly.png)
9. Klicka på Skapa.

## Så här justerar du ett befintligt schema

1. Gå till sidan Scheman.
2. Välj ett befintligt schema, klicka på pilen i listrutemenyn Åtgärder och välj sedan **Redigera inställningar**.
    
    ![En lista över schemalagda extraktuppdateringar, med alternativ för att redigera inställningar, köra nu, byta namn eller radera.](/tableau/next/sv-se/server-linux/sv-se/Img/sched8.png)
3. Slutför schemajusteringen och klicka på Spara.

## Regler för att skapa och justera scheman

Här följer regler som du måste följa vid skapande av nya scheman eller justering av befintliga.

**Obs!** Om dina befintliga scheman inte följer dessa regler måste du justera dem. Underlåtenhet att göra detta kan leda till oväntade beteenden och att uppgifterna inte körs enligt schema.

- Scheman som ska köras var 15:e och 30:e minut måste ha start- och sluttider i timmar. Exempel på timme: kl. 05.00 till 06.00.

- Återkommande dagliga scheman måste ha samma start- och slutminut. Till exempel: kl. 10.35 till 16.35. Du kan använda olika timmar. Om det dagliga schemat endast ska utföras en gång om dagen behövs däremot bara en starttid.

## Se även

[Hantera uppgifter](https://help.tableau.com/v0.0/server-linux/sv-se/task.htm)

[Scheman för extraktuppdatering](https://help.tableau.com/v0.0/server-linux/sv-se/publish.htm)

[Schemalägga flödesuppgifter](https://help.tableau.com/v0.0/server-linux/sv-se/prep_conductor_schedule_flow_task.htm)