---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23b4af4b9c1df7a2a961986b5f668b781d8b69717712d0714eaa9d3bb7d94483
title: Abrufen von Details zu Feldern und Tabellen in einer Arbeitsmappe
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3050a73d4ab97784815dd6293d9cc3ce892064d4754b4ef97342e89cc28c6c63
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Abrufen von Details zu Feldern und Tabellen in einer Arbeitsmappe

Wenn Sie Details den in einer Visualisierung verwendenden Elementen anzeigen möchten, wählen Sie das Menü **Arbeitsblatt** und klicken Sie dann auf **Blatt beschreiben**.

Klicken Sie im **Datenbereich** auf **Beschreiben** im Kontextmenü eines Feldes, um Details zum jeweiligen Feld anzuzeigen (z. B. Datenrolle, Datentyp, Domäne, Aggregation, Berechnungsformel). Sie können diese Details dann für eine andere Person freigeben, indem Sie diesen Zusammenfassungstext kopieren.

**Hinweis:** Weitere Informationen finden Sie in den folgenden Blogbeiträgen von den Tableau Visionaries Ryan Sleeper (PlayfairData) und Bridget Cogley (TableauFit): [3 Ways the Describe Feature Can Help You Use Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) (3 Möglichkeiten, wie das Beschreibungsfeature Ihnen helfen kann, Tableau zu verwenden) und [10 Intro Tips to Tableau When You’re Handed Someone Else’s Workbooks](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/) (10 Tipps für Tableau, wenn Ihnen Arbeitsmappen von jemand anderem übergeben werden).

## Anzeigen von Blattdetails

Klicken Sie beim Bearbeiten einer Visualisierung auf Arbeitsblatt > Blatt beschreiben, um eine Beschreibung der Arbeitsmappe, der Datenquelle, der Felder und des Layouts des aktuellen Arbeitsblatts anzuzeigen. Diese Zusammenfassung enthält die Überschrift in der ersten Zeile, darüber hinaus aber noch weitere wichtige Informationen zur Zusammenfassung. Anschließend können Sie diese Informationen kopieren und in andere Anwendungen einfügen.

![Beschreiben eines Arbeitsblatts in der Registerkarte "Arbeitsblatt".](/tableau/next/de-de/pro/desktop/de-de/Img/describesheet.gif)

**Hinweis:** Falls Sie Trendlinien aktiviert haben, enthält das Dialogfeld "Blatt beschreiben" Informationen zum Trendlinienmodell. Weitere Informationen finden Sie unter [Beurteilen der Signifikanz von Trendlinien](https://help.tableau.com/v0.0/pro/desktop/de-de/trendlines_add.htm#significance). Falls Sie Prognosen aktiviert haben, enthält das Dialogfeld "Blatt beschreiben" Informationen zu geschätzten Daten. Weitere Informationen finden Sie im Thema über [Prognosebeschreibungen](https://help.tableau.com/v0.0/pro/desktop/de-de/forecast_describe.htm).

## Anzeigen von Felddetails

Wenn Sie im Kontextmenü eines Feldes im Datenbereich auf Beschreiben klicken, können Sie eine Beschreibung der Arbeitsmappe, Datenquelle, Felder und des Layouts des aktuellen Arbeitsblattes anzeigen. Diese Zusammenfassung enthält die Überschrift in der ersten Zeile, darüber hinaus aber noch weitere wichtige Informationen zur Zusammenfassung. Anschließend können Sie diese Informationen kopieren und in andere Anwendungen einfügen.

![Beschreiben eines Feldes im Datenbereich.](/tableau/next/de-de/pro/desktop/de-de/Img/describefield.gif)

## Auffinden eines Feldes im Datenbereich

Von einem Feld in der Ansicht aus können Sie dasselbe Feld leicht im Datenbereich finden. Dies kann nützlich sein, wenn Sie ein bestimmtes Feld in einer langen Liste von Feldern bearbeiten müssen oder wenn Felder ähnliche Namen haben.

So finden Sie ein Feld im Datenbereich:

1. Klicken Sie mit der rechten Maustaste auf das Feld in der Ansicht, um das Dropdown-Menü zu öffnen.
2. Wählen Sie **Im Datenbereich suchen** aus.

Das Feld im Datenbereich wird so hervorgehoben, wie wenn Sie darauf klicken.

![Das Dropdown-Menü für das Feld „Genre“ und das gleiche Feld im Datenbereich, hervorgehoben angezeigt](/tableau/next/de-de/pro/desktop/de-de/Img/inspectdata_find-in-data-pane.png)