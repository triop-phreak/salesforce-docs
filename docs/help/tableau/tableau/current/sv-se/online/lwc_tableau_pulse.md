---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31f80076f0b557ffcafce772831f77c4f663f73d942eda2583472bf37dedf3e9
title: Konfigurera en Lightning-webbkomponent för Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/sv-se/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d175a4c2ba72f9ab2f8b550f263c15736471d563846fd0450959c90e62c1e9e5
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera en Lightning-webbkomponent för Tableau Pulse

Med Lightning-webbkomponenten i Tableau Pulse kan Salesforce-kunder dra och släppa inbäddade Tableau Pulse-mätvärden från Tableau Cloud till Salesforce Lightning-sidor. Lightning-webbkomponenten för Tableau Pulse har stöd för inbäddning på sidorna App, Start och Post samt för Experience Cloud-sidor och verktygsfältet i Salesforce.

Anvisningar om hur du aktiverar en Lightning-webbkomponenten i Tableau Pulse, lägger till en betrodd URL, konfigurerar friktionsfri autentisering och värdmappning samt lägger till en komponent på en Lightning-sida finns i [Konfigurera Tableau Lightning-webbkomponenter](https://help.tableau.com/current/online/sv-se/lwc_seamless_auth.htm).

När du har lagt till en Tableau Pulse Lightning-webbkomponenten på din Lightning-sida konfigurerar du komponentfälten.

KomponentfältBeskrivning<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentfält</strong></td><td><strong>Beskrivning</strong></td></tr><tr><td>URL för Tableau Pulse</td><td>Det här fältet är obligatoriskt. Ange URL:en för Tableau Pulse-sidan eller -mätvärdet som du vill bädda in.</td></tr><tr><td>Plats-ID</td><td>Det här fältet krävs för friktionsfri autentisering om det inte finns en värdmappning specificerad för den URL som används i fältet <strong>URL för Tableau Pulse</strong>. Om det finns en värdmappning för Tableau-platsen ignoreras innehållet i det här fältet.</td></tr><tr><td>Höjd</td><td>Höjd i pixlar. När höjden är inställd på standardvärdet 0 justeras den automatiskt för att passa den valda layouten.</td></tr><tr><td>Layout</td><td>Fastställer storleken och detaljnivån som visas. Välj mellan Fullständig, Komprimerad och Mini.</td></tr><tr><td>Namn på UAF-definitioner</td><td><p><strong>Sidorna App, Start och Post</strong></p><p>Välj bland UAF-anspråksdefinitioner som har konfigurerats i Tableau-inställningarna för UAF-anspråksdefinitioner.</p><p>Så här lägger du till en definition:</p><ol><li value="1"><p>Välj <span class="uicontrol">Välj&nbsp;…</span>.</p></li><li value="2"><p>Använd pilarna för att flytta tillgängliga definitioner till fältet <span class="uicontrol">Valda</span>.</p></li><li value="3"><p>Välj <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Experience Cloud-sidor och verktygsfältet i Salesforce</strong></p><p>Tillhandahåll en kommaavgränsad lista med namn på UAF-anspråksdefinitioner. Om du vill kopiera definitionsnamn går du via Salesforce-appen till inställningssidan för <span class="uicontrol">Tableau UAF Claims Definition</span> (Anspråksdefinition för Tableau-UAF) och väljer <span class="uicontrol">Copy</span> (Kopiera).</p></td></tr><tr><td>Felsökningsläge</td><td>Markera rutan för att aktivera felsökningsläge.</td></tr><tr><td>Växel för att tvinga fram uppdatering</td><td>Vid felsökning kan du växla den här kryssrutan av och på beroende på om du vill uppdatera enbart den här komponenten eller hela sidan för Lightning-appbyggaren eller alla komponenter på Lightning-sidan.</td></tr><tr><td>Ange komponentsynlighet: Filter</td><td><p>Skapa filter som anger när komponenten ska visas. Du kan till exempel filtrera på en specifik användare, behörighet eller enhetsformfaktor.</p><p>Så här lägger du till ett filter:</p><ol><li value="1">Välj <span class="uicontrol">Lägg till filter</span>.</li><li value="2">Välj <span class="uicontrol">Välj</span> för att välja ett fält att filtrera på.</li><li value="3">Slutför valen och välj sedan <span class="uicontrol">Klart</span>.</li><li value="4">Välj <span class="uicontrol">Klart</span> för att spara filtret.</li></ol><p><strong>Viktigt</strong>: Du måste ange fältnamn som de är definierade i datakällan. Om datakällan till exempel är på engelska, men datakällans fält är översatta till japanska för en användare, måste användaren ange det ursprungliga engelska fältnamnet.</p></td></tr><tr><td>Statiska filter</td><td>Lägg till statiska filter för Tableau Pulse-mätvärdet (till exempel Region=Norr).</td></tr></tbody></table>

### Fält som bara finns på postsidor

Med följande fält kan du filtrera dynamiskt på upp till två fält. Du kan till exempel filtrera på ”Konto-ID” med hjälp av kryssrutan och ”Län/landskap” med de avancerade filtren.

KomponentfältBeskrivning

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentfält</strong></td><td><strong>Beskrivning</strong></td></tr><tr><td>Filtrera på post-ID</td><td>Används för dynamisk filtrering av vyn med hjälp av post-ID. Namnet på fältet i datakällan för Tableau Pulse-mätvärdet måste matcha formatet för ”Typ av post-ID”, och matchningen är skiftlägeskänslig. Om Lightning-sidan till exempel är till för kontoposter, så måste fältet i Tableau Pulse-mätvärdet heta ”Konto-ID”.</td></tr><tr><td>Namn på dynamiskt Tableau-filter</td><td>Används för dynamisk filtrering med ett specifikt fält i den aktuella posten. Ange namnet på fältet i datakällan för Tableau Pulse-mätvärdet.</td></tr><tr><td>Värde för dynamiskt Salesforce-filter</td><td>Används för dynamisk filtrering med ett specifikt fält i den aktuella posten. Välj motsvarande fält i Salesforce-posten.</td></tr></tbody></table>

## Felsökning av Tableau Pulse-komponenter

Välj kugghjulsikonen på den sida som innehåller Lightning-webbkomponenten för Tableau Pulse och välj sedan Redigera sida.

1. Klicka på Lightning-webbkomponenten för Tableau Pulse för att öppna egenskapsredigeraren.
2. Bekräfta att fältet **URL för Tableau Pulse** innehåller en giltig URL för en Tableau Pulse-sida eller ett Tableau Pulse-mätvärde.
3. Kontrollera att fältet **Plats-ID** har fyllts i med plats-ID:t för Tableau-platsen. Du hittar plats-ID:t genom att öppna dialogrutan Dela för arbetsboken eller vyn från Tableau-platsen.

Information om andra Lightning-webbkomponenter i Tableau Pulse och friktionsfri autentisering samt felsökning finns i [Konfigurera Tableau Lightning-webbkomponenter](https://help.tableau.com/current/online/sv-se/lwc_seamless_auth.htm).