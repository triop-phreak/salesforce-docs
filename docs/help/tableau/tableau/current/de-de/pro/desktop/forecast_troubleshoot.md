---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba4c8aa66f0491062893448a0eddc4a7c333bfaf4bcd4b0120b5c73cbd6a1c42
title: Problembehebung für Prognosen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 439a350b7d65f94e0c5e397825265407c77eb19b71f348c5c1668177332899bc
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung für Prognosen

In diesem Thema werden einige Probleme behandelt, die bei der Verwendung von Prognosen in Tableau auftreten können.

## Null-Prognose

Eine Null-Prognose entsteht, wenn Sie Prognosen verwenden und die Ansicht so verändern, dass sie nicht mehr für Prognosen kompatibel ist. Der offensichtlichste Hinweis auf eine Null-Prognose ist, wenn keine Prognosedaten in Ihrer Ansicht angezeigt werden und der Text "Keine Prognose" erscheint. Zeigen Sie mit der Maus auf diese Meldung, um herauszufinden, warum Tableau keine Prognose erstellen kann:

![Eine Prognose kann nicht berechnet werden, da die Option „Fehlende Werte mit Nullen auffüllen“ nicht ausgewählt wurde.](/tableau/current/de-de/pro/desktop/de-de/Img/forecast_null_indicator2.png)

Ein weiterer Hinweis ist, wenn im Feld Prognoseindikator auf der Karte "Markierungen" anstelle von geschätzten Werten tatsächliche Werte angegeben sind:

![Ein blaues Quadrat stellt die tatsächlichen Daten in einem Prognoseindikator dar.](/tableau/current/de-de/pro/desktop/de-de/Img/forecast_null_indicator.png)

Für die Diagnose einer Null-Prognose, öffnen Sie im Analysemenü das Dialogfeld "Prognose beschreiben" (**Analyse >** **Prognose >** Prognose beschreiben), um die Fehlermeldung anzuzeigen. Schauen Sie dann unter [Problemlösung für Prognosen:](https://help.tableau.com/current/pro/desktop/de-de/forecast_resolve_errors.htm) nach einem Lösungsvorschlag.

Tableau zeigt die Fehlermeldung auch im Dialogfeld "Prognoseoptionen" an (**Analyse >** **Prognose >** Prognoseoptionen.

Da eine Prognose nicht für eine Zeitreihe mit Datumswerten von null in der Mitte berechnet werden kann, können datenfilternde Aktionen, egal ob implizit oder explizit, eine Null-Prognose hervorrufen. Die Befehle Nur beibehalten und Ausschließen in den QuickInfos sind Beispiele für Aktionen, die Daten implizit filtern. In einigen Fällen werden diese Befehle entfernt, wenn eine Prognose angezeigt wird. Wenn Sie beispielsweise über eine Vertriebszeitreihe für jedes Quartal von 2008 bis 2012 verfügen und den Vertriebswert für das zweite Quartal im Jahr 2010 ausschließen, erhalten Sie eine Null-Prognose, da die Zeitreihe unregelmäßig ist. Wenn Sie stattdessen das erste Quartal von 2008 ausschließen, haben Sie die Zeitreihe zwar verkürzt, aber trotzdem regelgerecht beibehalten. Eine gültige Prognose ist also weiterhin möglich.