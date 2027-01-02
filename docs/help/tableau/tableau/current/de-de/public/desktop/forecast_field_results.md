---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82a59f406bd2c85013a508c1bff1ddcb0ae467dc20b42b6a10169f02bfecb2b7
title: Ergebnisse des Feldes "Prognose"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/forecast_field_results.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/forecast_field_results.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b13504a007c5224b64545e278b366f8fef1d29951a54dadf34e6574ccbba95e9
description: Understand the forecast result types you can display in a view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Ergebnisse des Feldes "Prognose"

Tableau stellt verschiedene Arten von Prognoseergebnissen bereit. Klicken Sie zum Anzeigen dieser Ergebnistypen in der Ansicht mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf das Kennzahlfeld, wählen Sie **Prognoseergebnis** und dann eine der Optionen aus.

Verfügbare Optionen sind:

- Tatsächlich & Prognose – Zeigt die tatsächlichen Daten zusammen mit den Prognosedaten.
- Trend: Zeigt den Prognosewert an, aus dem die saisonbedingte Komponente entfernt wurde.
- Genauigkeit: Zeigt den Vorhersage-Intervallabstand vom Prognosewert für die konfigurierte Vertrauensebene an.
- Genauigkeit %: Zeigt die Genauigkeit als Prozentsatz des Prognosewertes an.
- Qualität: Zeigt die Qualität der Prognose auf einer Skala von 0 (am schlechtesten) bis 100 (am besten) an. Diese Metrik ist ein skalierter MASE, basierend auf dem MASE-Wert (Mean Absolute Scaled Error) der Prognose. Dies ist das Verhältnis der Prognoseabweichung zu den Abweichungen einer naiven Prognose, bei der angenommen wird, dass der Wert des nächsten Zeitraums dem des aktuellen Zeitraums entsprechen wird. Die tatsächlich verwendete Gleichung für die Qualität lautet:
    
    100 \* MAX(1 - MASE, 0)
    
    Die Qualität einer naiven Prognose ist 0. Der Vorteil der MASE-Metrik im Vergleich zur geläufigeren MAPE-Metrik ist, dass MASE für Zeitreihen definiert ist, die Null enthalten, während dies bei MAPE nicht der Fall ist. Zudem gewichtet MASE Abweichungen einheitlich, während MAPE positiven und/oder extremen Abweichungen mehr Gewicht beimisst.
- Oberes Vorhersageintervall – Zeigt ein Konfidenzniveau von 90, 95 oder 99 über dem Prognosewert an (d. h., wenn das Konfidenzniveau 90 beträgt, liegt der wahre zukünftige Wert in 10 % der Fälle über dem oberen Prognoseintervall), vorausgesetzt, dass das Modell von hoher Qualität ist. Der Prozentsatz der Vertrauensebene wird durch die Einstellung Vorhersageintervall im Dialogfeld „Prognoseoptionen“ gesteuert. Weitere Informationen erhalten Sie unter [Konfigurieren von Prognoseoptionen](https://help.tableau.com/current/public/desktop/de-de/forecast_options.htm).
- Unteres Vorhersageintervall: Zeigt eine Vertrauensebene von 90, 95 oder 99 unter dem Prognosewert an. Das tatsächliche Intervall wird durch die Einstellung Vorhersageintervall im Dialogfeld "Prognoseoptionen" gesteuert.
- Indikator: Zeigt die Zeichenfolge **Tatsächlich** für Zeilen, die bereits vor der Prognose im Arbeitsblatt vorhanden waren, und **Geschätzt** für Zeilen, die nach Aktivierung der Prognose hinzugefügt wurden.
- Keine: Zeigt keine Prognosedaten für diese Kennzahl an.

Beschreibende Informationen zur Prognose sind auch in der Arbeitsmappenbeschreibung enthalten. Siehe [Abrufen von Details zu Feldern und Tabellen in einer Arbeitsmappe](https://help.tableau.com/current/public/desktop/de-de/inspectdata_describe.htm).

## Prognostizieren einer neuen Kennzahl

Wenn eine neue Kennzahl zu einer Visualisierung hinzugefügt wird, für die die Prognose bereits aktiviert ist, versucht Tableau zukünftige Werte zu prognostizieren.

## Ändern des Prognoseergebnistyps

Klicken Sie zum Ändern des Prognoseergebnistyps für eine Kennzahl mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf das Kennzahlfeld, wählen Sie Prognoseergebnis und dann einen Ergebnistyp aus.

![Ein Dropdown-Menü mit Optionen zum Bearbeiten der Art des Prognoseergebnisses.](/tableau/current/de-de/public/desktop/de-de/Img/forecast_results_type.png)