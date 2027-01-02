---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb70235a6cdae5eecf0b195e22f8b62de93f1fd7dd71e935b0cef444297c5fe2
title: Tableau Prep Conductor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/sv-se/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 756768921a23acff90fc4559d6dba45698a9790a07d4b9f7053370451000775b
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Prep Conductor

Med Tableau Prep Conductor kan du utnyttja schemaläggnings- och spårningsfunktionen som är tillgänglig i Tableau Cloud till att köra dina flöden automatiskt och uppdatera flödesutdata. Tableau Prep Conductor ingår som en del av Data Management och måste aktiveras så att dina flöden kan schemaläggas för körning.

**Obs!** Data Management krävs endast om du planerar att köra flöden enligt ett schema eller ställa in e-postaviseringar. Du behöver inte Data Management\-licensen för att publicera flöden och köra dem manuellt på webben. Som Creator kan du också skapa och redigera flöden direkt på din server. Mer information om att redigera flöden på webben finns i [Tableau Prep på webben](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

Flöden som skapas i Tableau Prep Builder måste publiceras till Tableau Cloud innan de kan schemaläggas för körning. Att publicera flöden liknar att publicera datakällor och arbetsböcker. Du kan paketera filer med flödet eller ange en direktanslutning till datakällor så att flödesindata kan uppdateras när data ändras. Om ditt flöde ansluter till databaser ska du ange autentiseringstyp och ställ in inloggningsuppgifter så att du får åtkomst till data.

Du kan också publicera ett flöde att dela med andra eller för att fortsätta redigera det på webben. Du kan t.ex. publicera ett ofullständigt flöde till Tableau Cloud och sedan öppna flödet på webben i redigeringsläge och fortsätta att arbeta med det. Du kan också skapa ett flöde med enbart inmatningssteg (som är korrekt konfigurerade) och dela det med medarbetare som sedan kan ladda ner flödet till sina datorer och skapa och publicera sina egna flöden.

Om flödena ska kunna köras måste de innehålla utdatasteg och inte ha några fel eller inkompatibla funktioner. Mer information om hur man publicerar ett flöde finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm). Mer information om inkompatibilitet finns i [Versionskompatibilitet med Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_conductor_compatibility.htm).

I följande tabell visas de flödeshanteringsfunktioner som är tillgängliga med och utan Data Management och Tableau Prep Conductor aktiverade.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> Med Tableau Prep Conductor aktiverat</th><th>Ingen <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Visa och övervaka informationen om ditt flöde, inklusive den senaste aktiviteten på <span class="uicontrol">innehållssidorna</span>.</p></li><li>Redigera ditt flöde (från och med version 2020.4).</li><li><p>Visa flödeskörningarnas resultat och eventuella fel på fliken <span class="uicontrol">Körningshistorik</span>.</p></li><li><p>Använd <span class="uicontrol">Administrationsvyer</span> om du vill övervaka server- och platsaktivitet inklusive en ny vy som spårar flödesprestandahistorik.</p></li><li><p>Kör flöden med REST API</p></li><li><p>Visa detaljerade aviseringar för misslyckade flödeskörningar.</p></li><li><p>Konfigurera e-postaviseringar så att e-postmeddelanden skickas till flödesägarna med information om när och varför flödet inte kunde köras.</p><p>Mer information om hur du ställer in varningar finns i <a href="https://help.tableau.com/current/online/sv-se/prep_conductor_monitor_flow.htm">Övervaka flödets status och prestanda.</a></p></li></ul></td><td><ul><li><p>Visa informationen om ditt flöde, inklusive den senaste aktiviteten på <span class="uicontrol">innehållssidorna</span>.</p></li><li><p>Redigera ditt flöde (från och med version 2020.4).</p></li><li><p>Visa och redigera dina anslutningar på fliken <span class="uicontrol">Anslutningar</span>.</p></li></ul></td></tr></tbody></table>

## Aktivera Tableau Prep Conductor på Tableau Cloud

När du har köpt och licensierat Data Management måste du aktivera Prep Conductor i Tableau Cloud. Mer information finns i [](https://help.tableau.com/current/online/sv-se/prep_conductor_configure_online)[Aktivera Tableau Prep Conductor på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/prep_conductor_configure_online.htm) och [Licens för Data Management](https://help.tableau.com/current/online/sv-se/dm_license.htm)

## Andra artiklar i det här avsnittet