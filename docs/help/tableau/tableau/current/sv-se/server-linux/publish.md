---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c3a5adda6caf8361fbcf433be2237a691f423718edf384a050a594eb6e01ea6
title: Scheman för extraktuppdatering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2537f0aaf168290909ed29a6c67bd740edd9a74af604cd180c238c961347bca
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Scheman för extraktuppdatering

Tableau Desktop\-utvecklare och dataförvaltare kan skapa och publicera _extrakt_.Extrakt är kopior eller delmängder av de ursprungliga uppgifterna.Eftersom extrakt importeras till datamotorn fungerar arbetsböcker som ansluter till extrakt i allmänhet snabbare än de som ansluter till livedata.Extrakt kan också öka funktionaliteten.

## Innan du uppdaterar extrakt

När en extraktuppdatering utförs av extrakt som skapats i Tableau 10.4 eller tidigare (dvs. ett .tde-extrakt) uppgraderas extraktet automatiskt till ett .hyper-extrakt.Även om det finns många fördelar med att uppgradera till ett .hyper-extrakt kan du inte öppna extraktet med tidigare versioner av Tableau Desktop.Tableau 2024.2 är den sista versionen där allt .tde-baserat innehåll kan öppnas.Mer information finns i [Extraktuppgradering till .hyper-format](https://help.tableau.com/current/server-linux/sv-se/extracting_upgrade.htm).

## Konfigurera uppdateringsscheman

Som serveradministratör kan du aktivera schemaläggning för extraktuppdateringsuppgifter och sedan skapa, ändra och tilldela scheman på nytt.Allmänna schemaläggningsalternativ som du ändrar på servern är tillgängliga som en del av publiceringsprocessen när en Tableau Desktop\-användare publicerar ett extrakt.

Scheman som du skapar har följande alternativ:

Prioritet

Prioriteten avgör i vilken ordning uppdateringsuppgifter körs, där 0 är den högsta prioriteten och 100 är den lägsta prioriteten.Prioriteten är som standard inställd på 50.

Verkställandeläge

Verkställandeläget anger för Tableau Server bakgrundsprocessorn om uppdateringar ska köras parallellt eller seriellt.Scheman som körs parallellt använder alla tillgängliga bakgrundsprocesser och seriella scheman som körs på endast en bakgrundsprocess.Ett schema kan dock innehålla en eller flera uppdateringsuppgifter, och varje uppgift kommer endast att använda en bakgrundsprocess, oavsett om den är i parallellt eller seriellt läge.Detta innebär att ett schema i parallellt verkställandeläge kommer att använda alla **tillgängliga** bakgrundsprocessorer för att köra uppgifterna under det parallellt, men varje uppgift kommer endast att använda en bakgrundsprocessor.Ett seriellt schema använder endast en bakgrundsprocess för att köra en uppgift i taget.

Som standard är verkställandeläget inställt på parallellt, så att uppdateringsuppgifterna avslutas så snabbt som möjligt.Du kanske vill ställa in verkställandeläget till seriellt (och ställa in en lägre prioritet) om du har ett mycket stort schema som förhindrar andra scheman från att köras.

Frekvens

Du kan ställa in frekvensen till per timme, dagligen, veckovis eller månadsvis.

Mer information finns i [Skapa eller ändra ett schema](https://help.tableau.com/current/server-linux/sv-se/schedule_manage_create.htm).

## Uppdatera extrakt manuellt

I Tableau Server-webbmiljön kan både server- och platsadministratörer köra extraktuppdateringar on-demand på sidan Schema :

- Välj schemat och klicka på Åtgärder > Kör nu.

Du kan också uppdatera extraktfrån kommandoraden med tabcmd-kommandot `refreshextracts`.Mer information finns i [tabcmd-kommandon](https://help.tableau.com/current/server-linux/sv-se/tabcmd_cmd.htm).

## Uppdatera extrakt från Tableau Desktop

Tableau Desktop\-användare kan uppdatera extrakt som de publicerar och äger.De kan göra detta på följande sätt:

- Vid publiceringstillfället: När en författare publicerar en arbetsbok eller datakälla som använder ett extrakt, kan författaren lägga till den i serverns uppdateringsschema.Uppdateringen kan vara en fullständig eller en inkrementell uppdatering.
    
    Inkrementella uppdateringar refererar till en kolumn i extraktet som har en datatyp med datum, datum/tid eller heltal, exempelvis en tidsstämpel.Tableau använder denna kolumn för att identifiera nya rader som måste läggas till i extraktet.För mer information, se [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#extracting_refresh.htm) och [Schemalägga extraktuppdateringar när du publicerar en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#publish_workbooks_schedules.htm) i Tableau Hjälp.
- **Användargränssnitt:** I Tableau Desktop kan du använda kommandona Uppdatera från källa, Lägg till data från fil och Lägg till data från datakälla för att ladda upp ett tillägg till eller uppdatera ett extrakt på Tableau Server.En användare kanske vill göra detta om Tableau Server inte har tillräckliga uppgifter för att komma åt underliggande data.Mer information finns i [Uppdatera extrakt på Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#extracting_push.htm) i Tableau Hjälp.
- **Dataextrakt kommandoradsverktyg:** Dataextrakt kommandoradsverktyg installeras med Tableau Desktop.Du kan använda det för att lägga till eller uppdatera ett publicerat extrakt.För mer information, se [Tableau dataextrakt kommandoradsverktyg](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#extracting_TDE.htm) i Tableau Hjälp.

## Andra artiklar i det här avsnittet