---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e99e5676c4fbe6e57e63ba2f8aaf4cc95a29342a2e18068b667758982352738
title: Datumsangaben für Geschäftszeiträume
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed42a50bc983659813befb60c25c97a15c64ddd0abb2e2aeb414b37cc0e5aab6
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Datumsangaben für Geschäftszeiträume

In einigen Szenarios muss im Datumsfeld das Geschäftsjahr des Unternehmens eingegeben werden. Das Kalenderjahr geht vom 1. Januar bis zum 31. Dezember. Das Geschäftsjahr eines Unternehmens kann jedoch in einem anderen Monat beginnen. Das Geschäftsjahr eines Unternehmens kann beispielsweise den Zeitraum vom 1. Juni bis zum 31. Mai umfassen. In diesem Fall ist es sinnvoll, einige Datumswerte in einer Ansicht mithilfe von Geschäftszeiträumen (Geschäftsjahr, Geschäftsquartal und Geschäftswoche) statt Kalenderzeiträumen anzuzeigen.

Befolgen Sie diese Schritte, um den Startmonat des Geschäftsjahrs festzulegen:

1. Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf die Datenquelle im Bereich Daten, um das Dialogfeld "Datumseigenschaften" zu öffnen.
2. Stellen Sie für Start des Geschäftsjahrs den entsprechenden Monat ein.

Für jede Datumsdimension legen Sie den ersten Monat des Geschäftsjahres getrennt fest. Klicken Sie im Bereich Daten mit der rechten Maustaste auf eine Datumsdimension (Ctrl+Maustaste auf einem Mac), und wählen Sie Standardeigenschaften > Start des Geschäftsjahrs aus.

Ob der Geschäftszeitraum sich auf eine bestimmte Ebene einer Datumsdimension auswirkt, ist von Fall zu Fall unterschiedlich.

<table class="table--plain"><thead><tr><th>Datumsebene</th><th>Konvertierung gemäß Geschäftszeitraum</th></tr></thead><tbody><tr><td>Jahr</td><td>Spiegelt das Geschäftsjahr wider. Wenn beispielsweise <span class="uicontrol">Start des Geschäftsjahrs</span> auf April eingestellt ist, wird FY 2005 als Jahr für den 1. Juni 2004 angezeigt.</td></tr><tr><td>Quartal</td><td><p>Das Quartal spiegelt das Geschäftsquartal wider. Wenn beispielsweise <span class="uicontrol">Start des Geschäftsjahrs</span> auf April eingestellt ist, wird Q1 als Quartal für den 1. Juni 2004 angezeigt.</p></td></tr><tr><td>Monat</td><td>Keine Änderung des Verhaltens. Der Kalendermonat entspricht dem Monat des Geschäftszeitraums.</td></tr><tr><td>Tag</td><td>Keine Änderung des Verhaltens. Der Kalendertag entspricht dem Tag des Geschäftszeitraums.</td></tr><tr><td>Stunde</td><td>Keine Änderung des Verhaltens. Die Kalenderstunde entspricht der Stunde des Geschäftszeitraums.</td></tr><tr><td>Minute</td><td>Keine Änderung des Verhaltens. Die Kalenderminute entspricht der Minute des Geschäftszeitraums.</td></tr><tr><td>Sekunde</td><td>Keine Änderung des Verhaltens. Die Kalendersekunde entspricht der Sekunde des Geschäftszeitraums.</td></tr><tr><td>Wochennummer</td><td><p>Die Wochennummer spiegelt die Geschäftswoche wider. Wenn beispielsweise <span class="uicontrol">Start des Geschäftsjahrs</span> auf April eingestellt ist, wird 1 als Wochennummer für den 1. April 2004 angezeigt.</p></td></tr><tr><td>Wochentag</td><td>Keine Änderung des Verhaltens. Der Kalenderwochentag entspricht dem Wochentag des Geschäftszeitraums.</td></tr><tr><td>MM/JJJJ</td><td>Keine Änderung des Verhaltens. Bei diesem Datumsformat werden immer Kalenderdaten angezeigt. Dies gilt auch, wenn ein Geschäftsjahr zugewiesen wurde.</td></tr><tr><td>J/M/T</td><td>Bei diesem Datumsformat werden immer Kalenderdaten angezeigt. Dies gilt auch, wenn ein Geschäftsjahr zugewiesen wurde.</td></tr></tbody></table>

Die einzigen Datumsebenen, die explizit die Verwendung des Geschäftszeitraums angeben, sind die Ebenen "Jahr" und "Quartal". Insbesondere für Geschäftsjahre und -quartale wird das Präfix "FY" verwendet. Dies gilt jedoch nicht für Geschäftsmonate oder Wochennummern, die nicht mit speziellen steuerlichen Kennzeichnungen versehen sind.

Geschäftsjahrbezeichnungen für beliebige vorhandene Datumsdimensionen werden auf alle Instanzen des Felds in der Tableau-Arbeitsmappe angewendet. Datumsangaben für Geschäftszeiträume können nur auf Dimensionen in einer relationalen Datenquelle angewendet werden.

Die Geschäftsjahrformatierung wird auf alle Datumsformate angewendet, die ein Jahr oder ein Jahr und ein Quartal aufweisen. Insbesondere wenn Sie ein benutzerdefiniertes Datumsformat anwenden und nur die Platzhalter „y“ und „q“ verwenden, wird `FY` jeder Jahreszahl vorangestellt.

## Datumsebenen

Wenn für eine Datumsdimension ein Geschäftszeitraum verwendet wird, spiegeln nur die folgenden Datumsteile und -kürzungen in der Ansicht den Geschäftszeitraum wider:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Datumsteil oder -kürzung</b></td><td><b>Bei Verwendung eines Geschäftszeitraums</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumsteil Jahr</td><td><span class="uicontrol">Start des Geschäftsjahrs</span> ist auf April festgelegt. FY 2005 wird als Jahr für den 1. Juni 2004 angezeigt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumsteil Quartal</td><td><span class="uicontrol">Start des Geschäftsjahrs</span> ist auf April festgelegt. Q1 wird als Quartal für den 1. Juni 2004 angezeigt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumsteil Woche</td><td><span class="uicontrol">Start des Geschäftsjahrs</span> ist auf April festgelegt. 1 wird als Wochennummer für den 1. April 2004 angezeigt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumskürzung Jahr</td><td><span class="uicontrol">Start des Geschäftsjahrs</span> ist auf Mai festgelegt. Der 1. Juni 2004 wird zum 1. Mai 2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumskürzung Quartal</td><td><span class="uicontrol">Start des Geschäftsjahrs</span> ist auf Juli festgelegt. Der 1. Juni 2004 wird zum 1. April 2004.</td></tr></tbody></table>