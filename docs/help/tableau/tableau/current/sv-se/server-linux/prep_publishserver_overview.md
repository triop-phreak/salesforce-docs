---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a38f546aa2c0cfb65cab568e2558c1a7a59d1cc970cd541cadcc6a17e2eaec9a
title: Tableau Prep Conductor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef2d781b3dc3edaaa59eaaca1e6dbba3c3d36cfe938be3b24d72980d65661ca5
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Prep Conductor

Med Tableau Prep Conductor kan du utnyttja schemaläggnings- och spårningsfunktionen som är tillgänglig i Tableau Server till att köra dina flöden automatiskt och uppdatera flödesutdata. Tableau Prep Conductor ingår som en del av Tableau Data Management som introducerades i Tableau Server version 2019.1 och som måste aktiveras så att dina flöden kan schemaläggas för körning.

Mer information om Tableau Prep Conductor-processen i Tableau Server finns i [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/sv-se/server_process_prep_conductor.htm)

**Obs!** Från och med version 2020.4 krävs Data Management\-licensen för att köra flöden enligt ett schema och när REST API används för att köra flöden.  
Data Management krävs inte längre för att publicera flöden och köra dem manuellt på webben, och som Creator kan du skapa och redigera flöden direkt på din server.  

Flöden som skapas i Tableau Prep Builder måste publiceras till Tableau Server innan de kan schemaläggas för körning.

Publicering av flöden liknar publicering av datakällor och arbetsböcker med Tableau Desktop. Du kan paketera filer med flödet eller ange en direktanslutning till datakällor så att flödesindata kan uppdateras när data ändras. Om ditt flöde ansluter till databaser ska du ange autentiseringstyp och ställ in inloggningsuppgifter så att du får åtkomst till data.

Du kan också publicera ett flöde att dela med andra eller för att fortsätta redigera det på webben. Du kan t.ex. publicera ett ofullständigt flöde till Tableau Server och sedan öppna flödet på webben i redigeringsläge och fortsätta att arbeta med det. Du kan också skapa ett flöde med enbart inmatningssteg (som är korrekt konfigurerade) och dela det med medarbetare som sedan kan ladda ner flödet till sina datorer och skapa och publicera sina egna flöden.

Om flödena ska kunna köras måste de innehålla utdatasteg och inte ha några fel eller inkompatibla funktioner. Mer information om hur man publicerar ett flöde finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm). Mer information om inkompatibilitet finns i [Versionskompatibilitet med Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_conductor_compatibility.htm).

Det är enkelt att följa dina flödens status. Om det blir fel på ett flöde på grund av fel, till exempel att en beräkning inte är giltig eller en anslutning har misslyckats, kan du lösa problemet direkt i Tableau Server. Du kan redigera anslutningen eller redigera flödet för att lösa felet och därefter publicera om det för att fortsätta där du slutade.

I följande tabell visas de flödeshanteringsfunktioner som är tillgängliga med och utan Data Management och Tableau Prep Conductor aktiverade.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> Med Tableau Prep Conductor aktiverat</th><th>Ingen <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Visa och övervaka informationen om ditt flöde, inklusive den senaste aktiviteten på <span class="uicontrol">innehållssidorna</span>.</p></li><li><p>Redigera ditt flöde (från och med version 2020.4).</p></li><li><p>Visa flödeskörningarnas resultat och eventuella fel på fliken <span class="uicontrol">Körningshistorik</span>.</p></li><li><p>Använd <span class="uicontrol">Administrationsvyer</span> om du vill övervaka server- och platsaktivitet inklusive en ny vy som spårar flödesprestandahistorik.</p></li><li><p>Kör flöden med REST API.</p></li><li><p>Visa detaljerade aviseringar för misslyckade flödeskörningar.</p></li><li><p>Konfigurera e-postaviseringar så att e-postmeddelanden skickas till flödesägarna med information om när och varför flödet inte kunde köras.</p><p>Mer information om hur du ställer in varningar finns i <a href="https://help.tableau.com/current/server/sv-se/prep_conductor_monitor_flow.htm">Övervaka flödets status och prestanda</a>.</p></li></ul></td><td><ul><li><p>Visa informationen om ditt flöde, inklusive den senaste aktiviteten på <span class="uicontrol">innehållssidorna</span>.</p></li><li><p>Redigera ditt flöde (från och med version 2020.4).</p></li><li><p>Visa och redigera dina anslutningar på fliken <span class="uicontrol">Anslutningar</span>.</p></li></ul></td></tr></tbody></table>

## Aktivera Tableau Prep Conductor på Tableau Server

Innan du kan börja publicera flöden på din Tableau Server finns det inställningar på server- och webbplatsnivå som du måste konfigurera eller verifiera för att förbereda Tableau Server för publicering, schemaläggning och övervakning.

Läs följande avsnitt för att lära dig hur du skaffar en licens till och aktiverar Tableau Prep Conductor.

- [Aktivera och konfigurera Tableau Prep Conductor på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_config_server_overview.htm): I det här avsnittet får du lära dig steg för steg hur du aktiverar och konfigurerar Tableau Prep Conductor och förbereder Tableau Prep Conductor för publicering, schemaläggning, samt hantering och underhåll av flöden.
- [Licens för Data Management](https://help.tableau.com/current/server-linux/sv-se/dm_license.htm)

## Andra artiklar i det här avsnittet