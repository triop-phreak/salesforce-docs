---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8bf7940bf210c6471cef584a8d25c6aed86723bdb56782cfab984d0be94aca8
title: Konfigurera en Lightning-webbkomponent för Tableau-vyer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/sv-se/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18c0cf85ebb1b57ae5889e8860c1e54eb3f01e34fd71107ebe390a48dede90c8
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera en Lightning-webbkomponent för Tableau-vyer

Med Lightning-webbkomponenter för Tableau-vyer kan Salesforce-kunder dra och släppa inbäddade Tableau-vyer från Tableau Cloud eller Tableau Server till Salesforce Lightning-sidor. Lightning-webbkomponenten för Tableau-vyer har stöd för inbäddning på sidorna App, Start och Post samt Experience Cloud-sidor.

Anvisningar om hur du aktiverar en Lightning-webbkomponenten i Tableau Pulse, lägger till en betrodd URL, konfigurerar friktionsfri autentisering och värdmappning samt lägger till en komponent på en Lightning-sida finns i [Konfigurera Tableau Lightning-webbkomponenter](https://help.tableau.com/current/online/sv-se/lwc_seamless_auth.htm).

När du har lagt till en Lightning-webbkomponenten för en Tableau-vy på din Lightning-sida konfigurerar du komponentfälten.

KomponentfältBeskrivning<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentfält</strong></td><td><strong>Beskrivning</strong></td></tr><tr><td>URL för Tableau-vyn</td><td><p>Det här fältet är obligatoriskt. Ange URL:en för den Tableau-vy som du vill bädda in.</p><p>Du hittar URL:en genom att öppna en ny flik och leta upp den Tableau-vy som du vill bädda in. Välj <span class="uicontrol">Dela</span> och sedan <span class="uicontrol">Kopiera länk</span>.</p><p><strong>Obs! </strong>URL:en måste vara för en vy, inte en arbetsbok.</p></td></tr><tr><td>Aktivera enkel inloggning</td><td>Du måste markera den här rutan om du använder tokenbaserad autentisering.</td></tr><tr><td>Plats-ID</td><td>Det här fältet krävs för friktionsfri autentisering om det inte finns en värdmappning specificerad för den URL som används i fältet <span class="uicontrol">Tableau-vy</span>. Om det finns en värdmappning för Tableau-platsen ignoreras innehållet i det här fältet.</td></tr><tr><td>Visa flikar</td><td>Markera rutan om du vill visa flikar.</td></tr><tr><td>Visa verktygsfält</td><td>Markera rutan om du vill visa verktygsfältet.</td></tr><tr><td>Höjd</td><td>Höjd i pixlar.</td></tr><tr><td>Anpassade frågeparametrar</td><td>Används för att lägga till anpassade parametrar och för statisk filtrering av vyn. Ange som Fältnamn=Fältvärde (till exempel Tillverkare=3M eller Region=Norr).</td></tr><tr><td>Namn på UAF-definitioner</td><td><strong>Sidorna App, Start och Post</strong><p>Välj bland UAF-anspråksdefinitioner som har konfigurerats i Tableau-inställningarna för UAF-anspråksdefinitioner.</p><p>Så här lägger du till en definition:</p><ol><li value="1"><p>Välj <span class="uicontrol">Välj&nbsp;…</span>.</p></li><li value="2"><p>Använd pilarna för att flytta tillgängliga definitioner till fältet <span class="uicontrol">Valda</span>.</p></li><li value="3"><p>Välj <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Experience Cloud-sidor</strong></p><p>Tillhandahåll en kommaavgränsad lista med namn på UAF-anspråksdefinitioner. Om du vill kopiera definitionsnamn går du via Salesforce-appen till inställningssidan för <span class="uicontrol">Tableau UAF Claims Definition</span> (Anspråksdefinition för Tableau-UAF) och väljer <span class="uicontrol">Copy</span> (Kopiera).</p></td></tr><tr><td>Felsökningsläge</td><td>Markera rutan för att aktivera felsökningsläge.</td></tr><tr><td>Växel för att tvinga fram uppdatering</td><td>Vid felsökning kan du växla den här kryssrutan av och på beroende på om du vill uppdatera enbart den här komponenten eller hela sidan för Lightning-appbyggaren eller alla komponenter på Lightning-sidan.</td></tr><tr><td>Ange komponentsynlighet: Filter</td><td><p>Skapa filter som anger när komponenten ska visas. Du kan till exempel filtrera på en specifik användare, behörighet eller enhetsformfaktor.</p><p>Så här lägger du till ett filter:</p><ol><li value="1">Välj <span class="uicontrol">Lägg till filter</span>.</li><li value="2">Välj <span class="uicontrol">Välj</span> för att välja ett fält att filtrera på.</li><li value="3">Slutför valen och välj sedan <span class="uicontrol">Klart</span>.</li><li value="4">Välj <span class="uicontrol">Klart</span> för att spara filtret.</li></ol><p><strong>Viktigt</strong>: Du måste ange fältnamn som de är definierade i datakällan. Om datakällan till exempel är på engelska, men datakällans fält är översatta till japanska för en användare, måste användaren ange det ursprungliga engelska fältnamnet.</p></td></tr></tbody></table>

### Fält som bara finns på postsidor

Med följande fält kan du filtrera dynamiskt på upp till två fält. Du kan till exempel filtrera på ”Konto-ID” med hjälp av kryssrutan och ”Län/landskap” med de avancerade filtren.

KomponentfältBeskrivning

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentfält</strong></td><td><strong>Beskrivning</strong></td></tr><tr><td>Filtrera på post-ID</td><td>Används för dynamisk filtrering av vyn med hjälp av post-ID. Namnet på fältet i datakällan för vyn måste matcha formatet för ”Typ av post-ID”, och matchningen är skiftlägeskänslig. Om Lightning-sidan till exempel är till för kontoposter, så måste fältet i vyn heta ”Konto-ID”.</td></tr><tr><td>Namn på dynamiskt Tableau-filter</td><td>Används för dynamisk filtrering med ett specifikt fält i den aktuella posten. Ange namnet på fältet i datakällan för vyn.</td></tr><tr><td>Värde för dynamiskt Salesforce-filter</td><td>Används för dynamisk filtrering med ett specifikt fält i den aktuella posten. Välj motsvarande fält i Salesforce-posten.</td></tr></tbody></table>

## Felsökning av komponenter i en Tableau-vy

Välj kugghjulsikonen på sidan som innehåller Lightning-webbkomponenten för Tableau-vyn och välj sedan Redigera sida.

1. Klicka på Lightning-webbkomponenten för Tableau-vyn för att öppna egenskapsredigeraren.
2. Bekräfta att fältet **URL för Tableau-vyn** innehåller en giltig URL för en Tableau-vy (inte en arbetsbok). Öppna dialogrutan Dela för en Tableau-vy och välj därefter Kopiera länk.
3. Kryssrutan för Aktivera enkel inloggning måste markeras.
4. Kontrollera fältet Plats-ID om ingen värdmappning har sparats för den här platsen. **Obs!** Fältet Plats-ID ignoreras om en värdmappning har definierats för platsen.

- För Tableau Cloud måste fältet fyllas i med det plats-ID som har kopierats från dialogrutan Dela för den inbäddade Tableau-vyn.
- För Tableau Server måste fältet vara tomt.

Information om andra Lightning-webbkomponenter i Tableau Pulse och friktionsfri autentisering samt felsökning finns i [Konfigurera Tableau Lightning-webbkomponenter](https://help.tableau.com/current/online/sv-se/lwc_seamless_auth.htm).