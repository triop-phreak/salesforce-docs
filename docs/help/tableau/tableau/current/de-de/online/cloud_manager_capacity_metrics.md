---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35bfbac1061915eb7a979afd4d32ac79d765d643c0ab351e63503db1f9061459
title: Kapazitätsmetriken in Tableau Cloud Manager
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2bfb689ef0b87d881a955caf47e3c881ef36d9ab819f8563bb017771fd7305c
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Zum Hauptinhalt springen](#main-content)

# Kapazitätsmetriken in Tableau Cloud Manager

Kapazitätsmetriken in Tableau Cloud Manager (TCM) bieten Cloud-Administratoren Einblick in die Auslastung von Site-Kapazitätsressourcen im zeitlichen Verlauf. Sie helfen zu erkennen, wann eine Site sich ihren Limits nähert, und zu verstehen, ob es sich bei einer Spitzenlast um ein regelmäßiges Muster oder ein isoliertes Ereignis handelt, und zu entscheiden, ob Kapazitäten neu zugewiesen werden müssen.

Sie können Kapazitätsmetriken in TCM an zwei Stellen überprüfen und überwachen:

- **Seite „Kapazitäten“:** Zeigt Verbrauchsdaten der letzten 24 Stunden für alle Sites in dem Mandanten an.
- **Seite „Kapazitätsmetriken“:** Zeigt detailliertere Trenddaten für die letzten 24 und 48 Stunden für eine bestimmte Site an, einschließlich zusätzlicher Parallelitätsmetriken.

## Kapazitätsmetriken auf der Seite „Kapazitäten“

Die Seite Kapazitäten gibt einen allgemeinen Überblick über die Ressourcenzuweisung und den Ressourcenverbrauch über alle Sites in dem Mandanten. Die angezeigten Daten beziehen sich auf die letzten 24 Stunden.

Das Kapazitätsverwaltungs-Dashboard auf der Seite Kapazitäten zeigt an, wie viel der verfügbaren Kapazität den einzelnen Sites zugeteilt ist und wie viel gerade belegt wird. In jeder Site-Zeile werden die Verbrauchswerte zusammen mit dem konfigurierten Limit pro Kapazitätstyp angezeigt. Der Verbrauch wird durch gelbe oder orangefarbene Indikatoren hervorgehoben, wenn ein Verbrauch die von Tableau definierten Schwellenwerte erreicht.

Weitere Informationen zu diesen Indikatoren finden Sie weiter unten im Abschnitt [Indikatoren für „Warnung“, „Kritisch“ und „Fehler“](#indicators).

## Kapazitätsmetriken auf der Seite „Kapazitätsmetriken“

Auf der Seite Kapazitätsmetriken werden detailliertere Verbrauchsdaten für eine bestimmte Site angezeigt, die die letzten 24 und 48 Stunden abdecken. Dieser zusätzliche Zeitraum hilft Ihnen, zwischen einzelnen Spitzen und einem potenziellen Trend zu unterscheiden.

So greifen Sie auf die Seite Kapazitätsmetriken zu:

1. Melden Sie sich in [Tableau Cloud Manager](https://cloudmanager.tableau.com/) (TCM) als Cloud-Administrator an.
2. Wechseln Sie im linken Navigationsbereich zu der Seite Kapazitäten.
3. Klicken Sie im Kapazitätsverwaltungs-Dashboard auf die Site, für die Sie Metriken überprüfen möchten.
    
    ![Screenshot der Seite „Kapazitätsmetriken“ in TCM.](/tableau/current/de-de/online/de-de/Img/tcm_ccm_homepage_metrics.png)

**Hinweis:** Sie können verschiedene Administrator-Tools und Aktivitätsprotokolle zusammen mit Kapazitätsmetrikdaten verwenden, um bestimmte Aktivitäten auf Ihrer Site mit dem Gesamtverbrauch der Kapazität Ihrer Site zu korrelieren. Dieser Informationstyp ist für gleichzeitige Extrakte, gleichzeitige Abonnements und gleichzeitige Schemas verfügbar.

Die folgenden Metriken sind je nach dem Kapazitätstyp verfügbar.

### Metriken zur Kapazität paralleler Vorgänge

Metriken zur Kapazität paralleler Vorgänge gelten für Hintergrundaufträge: gleichzeitige Extraktaktualisierungen, gleichzeitige Abonnements und gleichzeitige Schemas. Sie messen, wie lange die Kapazität einer Site für parallel ausgeführte Aufträge vollständig ausgelastet war.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Kapazitätsmetriken</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschreibungen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Bedeutung</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Maximale dauerhafte Parallelität</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der höchste zeitliche Anteil innerhalb einer Stunde (in Prozent), in dem die Parallelitätskapazität vollständig ausgelastet wurde.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Hebt Verbrauchsspitzen oder unzureichende Kapazität hervor.<p><b>Wichtig:</b> Ein maximaler anhaltender Parallelitätswert von mehr als 0&nbsp;% weist darauf hin, dass die maximale Parallelitätskapazität zu einem bestimmten Zeitpunkt erreicht wurde. Höhere Prozentsätze bedeuten, dass die maximale Nutzung dauerhaft erfolgte, was sich negativ auf die Zeitdauer auswirken kann, in der Aufgaben abgeschlossen wurden und Benutzer mit aktuellen Daten versorgt wurden.</p><p><b>Beispiel</b><br>Angenommen, Ihre Site verfügt über 500 Abonnementaufträge, die montags um 9:00&nbsp;Uhr ausgeführt werden sollen. Da alle 500 Abonnements gleichzeitig zur Ausführung gesendet werden, wird maximale Parallelität erreicht. Nach jedem Absenden eines Abonnements wird es durch ein neues ersetzt, sodass das Limit für Gleichzeitigkeit 30 aufeinanderfolgende Minuten lang vollständig erreicht wird. Nach 30&nbsp;Minuten wird die maximale Parallelität nicht mehr verwendet, und die restlichen Abonnements werden fertiggestellt. Wenn Sie die Kapazitätsmetriken für Abonnements überprüfen, wird Ihnen für die Kapazitätsmetrik ein Wert von 50&nbsp;% angezeigt, da für 30 von 60 Minuten innerhalb eines bestimmten einstündigen Fensters die Kapazität für gleichzeitige Abonnements vollständig ausgeschöpft wurde.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Medianwert für anhaltende Parallelität</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der Medianwert des Prozentsatzes an Zeit innerhalb eines einstündigen Zeitraums, in dem die Kapazität für gleichzeitige Vorgänge vollständig ausgelastet wurde.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Eliminiert Ausreißer und spiegelt die typische Systemlast wider. Verwenden Sie diese Metrik, um zu verstehen, ob eine hohe Parallelität normal ist oder eine Ausnahme darstellt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Durchschnittliche anhaltende Parallelität</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Der Durchschnittswert des Prozentsatzes an Zeit innerhalb eines einstündigen Zeitraums, in dem die Kapazität für gleichzeitige Vorgänge vollständig ausgelastet wurde.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ist empfindlich gegenüber Ausreißern. Spiegelt den allgemeinen Auslastungstrend im System wider. Vergleichen Sie den Wert mit dem Medianwert, um festzustellen, ob die Spitzen den Durchschnitt verzerren.</td></tr></tbody></table>

### Nutzungsmetriken

Nutzungskapazitätsmetriken gelten für Kapazitätstypen, die eingeschränkt sind: Extrakt-APIs, Veröffentlichungs-APIs und VizQL-Datendienst-APIs. Sie messen, wie viel von Ihrem stündlichen Kontingent für API-Aufrufe verbraucht wurde.

Unter dem kapazitätsbasierten Lizenzmodell umfassen die Metriken zur Nutzungskapazität Visualisierungen (einschließlich VDS-API-Aufrufe) und Pulse-Zusammenfassungen. Kapazitätsmetriken zu Visualisierungen messen, wie viel von Ihrem stündlichen Kontingent an Aufrufen verbraucht wurde. Kapazitätsmetriken für Pulse-Zusammenfassungen messen, wie viel von Ihrem täglichen Kontingent an Aufrufen verbraucht wurde.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Kapazitätsmetriken</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschreibungen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Bedeutung</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Maximale Kapazitätsauslastung</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Der höchste Prozentsatz der Kapazität, die innerhalb eines einstündigen Zeitraums verwendet wird.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Hebt hohe Anrufraten oder unzureichende Kapazitäten hervor. Hohe Werte können darauf hindeuten, dass die Gefahr besteht, dass Aufrufe fehlschlagen.</td></tr></tbody></table>

## Indikatoren für „Warnung“, „Kritisch“ und „Fehler“

Auf den Seiten Kapazitäten und Kapazitätsmetriken werden Hervorhebungen verwendet, damit Sie schnell erkennen können, welche Sites und Kapazitäten Aufmerksamkeit erfordern. Die Schwellenwertbereiche, die einen Indikator auslösen, unterscheiden sich je nach Parallelitäts- und Nutzungskapazitätstypen.

**Hinweis:** Die Indikatoren für „Warnung“, „Kritisch“ und „Fehler“ auf der Seite Kapazitäten decken die letzten 24 Stunden ab. Die Indikatoren auf der Seite Kapazitätsmetriken werden nur auf der Kapazitätsmetriken-Karte Letzte 24 Stunden angezeigt, nicht auf der Kapazitätsmetriken-Karte Letzte 48 Stunden.

### Gelber Indikator – Warnung

![Abbildung des gelben Indikators (Warnung).](/tableau/current/de-de/online/de-de/Img/tcm_ccm_indicator_yellow.png)

- Parallelitätskapazitätstyp: Ein gelber Indikator (Warnung) wird angezeigt, wenn die Auslastung einer Site für einen Kapazitätstyp 50 % bis 75 % an dauerhafter Sättigung erreicht. Dies ist ein frühes Anzeichen dafür, dass die Site erheblich belastet ist.
- **Nutzungskapazitätstyp:** Ein gelber Indikator (Warnung) wird angezeigt, wenn der Verbrauch einer Site für einen Kapazitätstyp 85 % – 99 % des zugewiesenen Limits erreicht. Dies ist ein frühes Anzeichen dafür, dass die Site ein hohes Volumen an Aufrufen tätigt und sich dem Limit nähert.

Wenn diese Indikatoren angezeigt werden, lesen Sie bitte den Abschnitt [Wenn Indikatoren vom Typ „Warnung“, „Kritisch“ und „Fehler“ angezeigt werden](#indicators_next_steps) weiter unten.

### Orangefarbener Indikator – Kritisch

![Abbildung des orangen Indikators (Kritisch).](/tableau/current/de-de/online/de-de/Img/tcm_ccm_indicator_orange.png)

- **Parallelitätskapazitätstyp:** Ein oranger Indikator (Kritisch) wird angezeigt, wenn die Auslastung einer Site für einen Kapazitätstyp 76 % – 100 % an dauerhafter Sättigung erreicht. Auf dieser Ebene kann es wahrscheinlich zu Verzögerungen bei Hintergrundaufträgen kommen, und die Benutzer sind einem hohen Risiko ausgesetzt, veraltete Daten zu erhalten.
- **Nutzungskapazitätstyp:** Ein oranger Indikator (Kritisch) wird angezeigt, wenn der Verbrauch einer Site 100 % des zugewiesenen Limits erreicht. Dies bedeutet, dass die verfügbare Kapazität der Site für diesen Typ vollständig ausgelastet wurde. Wenn das passiert, können Aufrufe verzögert werden oder fehlschlagen, was zu Störungen für Ihre Benutzer führen kann.

Wenn Sie diese Indikatoren sehen, empfehlen wir Ihnen dringend, den Abschnitt [Wenn Indikatoren vom Typ „Warnung“, „Kritisch“ und „Fehler“ angezeigt werden](#indicators_next_steps) weiter unten zu lesen.

### Roter Indikator – Fehler

![Abbildung des roten Indikators (Fehler).](/tableau/current/de-de/online/de-de/Img/tcm_ccm_indicator_red.png)

- **Alle Kapazitätsarten:** Ein roter Indikator (Fehler) wird angezeigt, wenn die Site-Limits zusammengenommen die Limits für den Mandanten überschreiten. Dies kann vorkommen, wenn Änderungen an der Anzahl der Creator-Lizenzen vorgenommen werden, was zu Compliance-Problemen führt. Dieses Problem sollte umgehend behoben werden, indem Sie Kapazitäten neu zuteilen. Weitere Informationen finden Sie unter [Meldung „Site-Limits reduzieren“](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### Wenn Indikatoren vom Typ „Warnung“, „Kritisch“ und „Fehler“ angezeigt werden

Wenn im Kapazitätsverwaltungs-Dashboard gelbe, orange oder rote Hervorhebungen angezeigt werden, schauen Sie nach, was in der Spalte Empfehlungen steht.

Sites mit Site-Limits prüfen sind Kandidaten für eine Neuzuweisung von Kapazitäten. Beachten Sie bei der Neuzuweisung von Kapazitäten Folgendes:

- Klicken Sie auf den Site-Namen, um die Seite Kapazitätsmetriken für eine detailliertere Ansicht zu öffnen.
- Klicken Sie für die jeweilige Site auf das Menü Aktionen, und wählen Sie Site-Limits anpassen aus. Weitere Informationen finden Sie unter [In Tableau Cloud Manager verwaltete Kapazität](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm#allocate).

Bei Sites mit Site-Limits reduzieren sollten die hervorgehobenen Kapazitätslimits reduziert werden. Weitere Informationen finden Sie unter [In Tableau Cloud Manager verwaltete Kapazität](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm#reduce_limits). Informationen über das Reduzieren der Kapazitätslimits finden Sie unter [In Tableau Cloud Manager verwaltete Kapazität](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm#allocate).