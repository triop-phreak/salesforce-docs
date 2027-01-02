---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5c0cd6818e8dd92466029e73ab7853cb93b98e36aefb2c44c8a1625dc5b4ef4
title: Konfigurera integrering av arbetsflöde för externa åtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 413d0499414634e427b50eff6322824728d548ad19c56ba16727f0f09eceb159
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Externa åtgärder integration av arbetsflöden

**Obs!** Externa åtgärder i Tableau är beroende av funktionerna som tillhandahålls av Salesforce Flow.Funktionen skickar dina valda data till Salesforce Flow som körs på separat Salesforce-infrastruktur.Användningen av Salesforce Flow och andra Salesforce-produkter och -tjänster regleras i ditt avtal med Salesforce.

Mer information om hur du använder Externa åtgärder, finns i [Integrera Externa åtgärder](https://help.tableau.com/current/pro/desktop/sv-se/external_actions.htm).

## Utgåvor, platsroller och behörighetskrav

För att konfigurera och använda Externa åtgärder -arbetsflöden måste du och alla som ska använda arbetsflödena ha vissa platsroller och behörigheter i utgåvor av Salesforce och Tableau som stöder Externa åtgärder.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Produkt</th><th>Utgåvor</th><th>Platsroller och Behörigheter</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/sv-se/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/sv-se/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> eller <a href="https://www.tableau.com/sv-se/products/server" target="_blank">Tableau Server</a> version&nbsp;2022.3 eller senare</td><td><p><b>För att skapa eller redigera ett arbetsflöde: Platsrollen</b><a href="https://help.tableau.com/current/blueprint/sv-se/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> eller <a href="https://help.tableau.com/current/blueprint/sv-se/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (kan publicera) och behörighet att redigera och spara arbetsböcker (<a href="https://help.tableau.com/current/server-linux/sv-se/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/sv-se/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>För att skicka data</b>: Ladda ner behörigheten för sammanfattningsdata <img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>För att använda ett arbetsflöde:</b> Vilket platsroll som helst</p></td></tr><tr><td>Salesforce</td><td>Utgåvan Essentials, Professional, Enterprise, Performance, Unlimited eller Developer (se <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Salesforce-utgåvor</a>)</td><td><p><b>För att skapa eller redigera ett flöde:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Behörighet att hantera flöden</a></p><p><b>För att använda ett flöde:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Köra behörigheter för flöden</a> eller <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">Användarinställning för flöde på användarens detaljsida</a> eller inställningen <i>Åsidosätt standardbeteende och begränsa åtkomsten till aktiverade profiler eller behörighetsuppsättningar</i> i Flödesnod (Se <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">Hur fungerar flödessäkerhet?</a>)</p></td></tr></tbody></table>

## Driftsättningskrav för Externa åtgärder

För att använda Externa åtgärder\-arbetsflödestillägget måste Salesforce-administratören [skapa en ansluten app](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) i Salesforce för Tableau Server.

Domänen för Tableau-servern eller Tableau Cloud-platsen där tillägget kommer att driftsättas måste även läggas till i [godkännandelistan för Cross-Origin Resource Sharing (CORS) i Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Aktivera eller inaktivera Externa åtgärder

I Tableau 2022.3 och senare är Tableau funktionen Externa åtgärder aktiverad som standard.För att inaktivera funktionen kan du använda kommandoradsgränssnittet (CLI) i Tableau Services Manager (TSM) eller konfigurera inställningar på platsnivå.

### Använd TSM CLI

[Använd TSM CLI](https://help.tableau.com/current/server/sv-se/tsm.htm) för att konfigurera värdet för konfigurationsnyckeln `vizqlserver.workflow_objects_enabled` till `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

När du har ändrat konfigurationsnyckelns värde tillämpar du ändringen med kommandot `tsm pending-changes apply`.Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske.Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart.Du kan pausa meddelandet med alternativet `--ignore-prompt`, men alternativet påverkar inte omstarten.Om ändringarna inte kräver omstart används de utan någon kommandotolk.Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).

### Ändra inställningar på platsnivå

Se [Referens för platsinställningar](https://help.tableau.com/current/server/sv-se/sites_add.htm) för mer information om hur du anpassar inställningar på platsnivå i Tableau Server.