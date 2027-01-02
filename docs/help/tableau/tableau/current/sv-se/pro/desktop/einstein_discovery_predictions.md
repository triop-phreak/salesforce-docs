---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f29d4453c7441e172e3bc12f6de5b40264e41eb3d86d1f6aba7d174471805a3b
title: Integrera Einstein Discovery-prognoser i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a339f5324365e138e6041d316429dbabf77fc03fc4be537db6a1569f0686644
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Integrera Einstein Discovery-prognoser i Tableau

Ta fram dynamiska prediktioner från Einstein Discovery i dina Tableau-vyer och instrumentpaneler. I Tableau 2021.1 och senare kan du få tillgång till kraften i Einstein Discovery-prediktioner på följande sätt:

- Anslut till [Einstein Discovery-analystillägget](#Analytic) för att interagera med Einstein Discovery-drivna prediktiva modeller från Tableau.
- Bädda in prediktioner i en Tableau-arbetsbok genom att klistra in genererade [tabellberäkningsskript från Einstein Discovery](#Access) i beräknade fält i Tableau.
- Ge användarna dynamiska prediktioner on-demand baserat på deras Tableau-data med [Einstein Discovery-tillägg för instrumentpaneler](#Einstein).
- I Tableau Prep [lägger du till Einstein Discovery-prediktionssteg i flöden](https://help.tableau.com/current/prep/sv-se/prep_predictions.htm) för att berika flödet med prediktioner och som tillval, förbättringar och toppfaktorer.

**Obs**! Du kan få en introduktion till Einstein Discovery i Tableau på sidan [Einstein Discovery i Tableau](https://www.tableau.com/sv-se/products/add-ons/einstein-discovery) och en [demo](https://www.tableau.com/sv-se/learn/webinars/einstein-discovery-tableau-demo) på [tableau.com](https://www.tableau.com/sv-se/).

## Vad är Einstein Discovery?

Einstein Discovery är ett analysverktyg som utökar din dataanalys med kraften i artificiell intelligens med maskininlärningsmodeller och omfattande statistisk analys. Einstein Discovery går snabbt igenom miljontals rader med data för att hitta viktiga korrelationer, förutsäga resultat och föreslå sätt att förbättra de prediktiva resultaten.

Mer information om Einstein Discovery finns i [Gain Insight with Einstein Discovery (Få större insikt med Einstein Discovery)](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) i [Trailhead](https://trailhead.salesforce.com/en/home).

**Obs!** Einstein Discovery i Tableau drivs av [salesforce.com](https://www.salesforce.com/). I ditt avtal med [salesforce.com](https://www.salesforce.com/) kan du läsa om de villkor som gäller.

## Åtkomstkrav

För att konfigurera och använda Einstein Discovery-prognoser i Tableau behöver du och alla som kommer att använda prognoser i en Tableau-arbetsbok vissa licenser, åtkomst och behörigheter i Salesforce och Tableau.

#### Salesforce-krav

Tableau:s integration med Einstein Discovery stöds i Tableau version 21.1 eller senare. Integration kräver:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">krav</th><th class="table--plain" style="text-align: left;">beskrivning</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce-licens</b></p></td><td class="table--plain"><p>En av följande licenser:</p><ul><li>Licens för Einstein Discovery i Tableau</li><li>Tableau CRM Plus-licens</li><li>Licens för Einstein predictions</li></ul><p>De här licenserna är tillgängliga mot en extra kostnad.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce-användarkonto</b></p></td><td class="table--plain"><p>Konto som har konfigurerats för åtkomst till Einstein Discovery.</p><p>Om du använder licensen för Einstein Discovery i Tableau måste användarkontot ha tilldelats behörigheten <b>View Einstein Discovery Recommendations Via Connect API</b> (Visa Einstein Discovery-rekommendationer via API-anslutning).</p><p>Om du använder antingen licensen för Tableau CRM Plus eller för Einstein predictions.</p><ul><li>För att få prediktioner med hjälp av redan distribuerade Einstein Discovery-prediktioner måste kontot ha åtkomstbehörighet till systemet <b>Visa Einstein</b> Discovery-rekommendationer.</li><li>För att kunna bygga, distribuera och hantera prognoser i Einstein Discovery måste kontot ha tilldelats behörigheten <b>Hantera Einstein Discovery</b>.</li></ul><p>Mer information om hur du konfigurerar användarkonton finns i <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Länk till hjälpavsnittet Set Up Einstein Discovery (Konfigurera Einstein Discovery) i Salesforce-hjälpen." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Set Up Einstein Discovery (Konfigurera Einstein Discovery)</a> i Salesforce-hjälpen.</p></td></tr><tr><td class="table--plain"><p><b>Administratörsinställningar</b></p></td><td class="table--plain"><p>Salesforce-administratörer måste:</p><ul><li><b>Analystillägg:</b> Konfigurera Salesforce för att <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">skapa en ansluten app</a> för Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">basic</a>). Krävs endast för Tableau Server.</li><li><b>Tillägg för instrumentpaneler:</b> Lägg till Tableau Server- eller Tableau Cloud-webbplatsdomänen till godkännandelistan Salesforces Cross-Origin Resource Sharing (CORS).</li></ul></td></tr></tbody></table>

#### Krav för Tableau  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">krav</th><th class="table--plain" style="text-align: left;">beskrivning</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau-licens och behörigheter</b></p></td><td class="table--plain"><p>Författare som behöver konfigurera Einstein Discovery-tillägg för instrumentpaneler behöver en Creator- eller Explorer-licens och behörigheter som tillåter dem att redigera och spara arbetsböcker.</p><p>Creators, Explorers och Viewers måste vara inloggade på Salesforce org-kontot för att få åtkomst till prediktioner i Einstein Discovery-tillägg för instrumentpaneler i Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Tableau-användarkonto</b></p></td><td class="table--plain"><p>I Tableau Cloud och Tableau Server kan användare spara Salesforce-användarkontouppgifter tillsammans med sitt Tableau-användarkonto.</p></td></tr><tr><td class="table--plain"><p><b>Administratörsinställningar</b></p></td><td class="table--plain"><p>Tableau Server-administratörer måste konfigurera Tableau Server för OAuth (möjliggör åtkomst till prediktioner från Tableau). Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/config_einstein_extensions.htm" target="_blank">Konfigurera Einstein Discovery-integration</a> i Tableau Server Hjälp.</p><p>För att låta användare se prediktioner i publicerade tabellberäkningar måste Tableau Server-administratörer aktivera analystillägg för platsen. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/config_r_tabpy.htm" target="_blank">Configure Connection with Analytics Extensions (Konfigurera anslutning med analystillägg)</a> i Tableau Server-hjälpen.</p><p>Mer information om konfiguration av Tableau Server finns i <a href="https://help.tableau.com/current/server/sv-se/config_einstein_extensions.htm" target="_blank">Konfigurera Einstein Discovery-integration (Tableau Server)</a>.</p><p>Mer information om konfiguration av Tableau Cloud finns i <a href="https://help.tableau.com/current/online/sv-se/config_einstein_extensions.htm" target="_blank">Konfigurera Einstein Discovery-integration (Tableau Cloud)</a>.</p></td></tr></tbody></table>

## Stöd för analystillägg för Einstein Discovery-prediktioner

Einstein Discovery i Tableau ger pålitliga, intuitiva prediktioner och förbättringar från Einstein Discovery till alla Tableau-användare i hela din organisation. Arbetsboksförfattare kan bygga och dela visualiseringar och instrumentpaneler som dynamiskt integrerar prediktioner från prediktiva modeller som distribueras i Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5).

Författare lägger upp Einstein Discovery analystillägg för användning i en arbetsbok och kan sedan bädda in Einstein Discovery-drivna prediktioner direkt i Tableau med hjälp av beräknade fält.

![En dialogruta med ett meddelande om att ansluta till Einstein Discovery.](/tableau/current/sv-se/pro/desktop/sv-se/Img/external_analytics_05.png)

### Få åtkomst till Einstein Discovery-prediktioner i Tableau-beräknade fält

Med Tableau anslutet till analystillägget Einstein Discovery kan du bädda in prognoser direkt i de beräknade fälten. I Salesforce använder du Model Manager (Modellhanteraren) för att automatiskt generera ett skript för tabellberäkning, som du sedan klistrar in i ett beräknat fält som du vill använda i en Tableau-arbetsbok. Tabellberäkningsskriptet använder prediktiva modeller i Salesforce genom att anropa prognos-ID:t och skicka de data som krävs för modellen.

![Ett kodavsnitt som visar ett skript som definierar en förutsägelsemodell för leverans i tid.](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_calcfieldscript.png)

Du kan skapa prediktionsförbättrade visualiseringar i Tableau Desktop, Tableau Cloud eller Tableau Server, eller publicera dem på webben.

Mer information finns i [Einstein Discovery](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm#Einstein2) i [Lägga till uttryck med analystillägg](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm).

## Einstein Discovery-tillägg för instrumentpaneler i Tableau

Integrera on-demand, tolkningsbara prediktioner från Einstein Discovery i Tableau instrumentpaneler. Författare skapar arbetsblad och instrumentpanelen och konfigurerar sedan Einstein Discovery-tillägg för instrumentpaneler för att använda en vald Einstein Discovery-prediktionsdefinition, som använder källdata som finns tillgängliga i instrumentpanelen för att härleda prediktioner. Instrumentpanelens Viewers och användare kan klicka på olika markeringar i Tableau-visualiseringen för att utforska prediktioner.

![Ett exempel på en instrumentpanel med prognoser från Einstein Discovery](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_dashext_intro.gif)

Mer information finns i [Utforska prognoser i Tableau med tillägget Einstein Discovery](https://help.tableau.com/current/pro/desktop/sv-se/einstein_discovery_dashboard_extension.htm).

## Andra artiklar i det här avsnittet