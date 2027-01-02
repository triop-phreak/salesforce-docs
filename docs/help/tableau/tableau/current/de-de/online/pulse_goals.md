---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0682d476e1726dd373e924c72025380bc7f0174488ad8edfee415b9f1be17d47
title: Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d2dfea385ee0514c37999e52977e2bd06aee07d739c1288df8a4ac78d2e0b71
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse

Mit Tableau Pulse können Sie wichtige Metriken verfolgen und Updates direkt dort erhalten, wo Sie arbeiten – per E-Mail oder Slack. Und wenn Sie in Tableau Pulse ein Ziel oder einen Schwellenwert festlegen, können Sie den Fortschritt einer Metrik gegenüber diesem Wert verfolgen. Für Ziele zeigt Tableau Pulse den Fortschritt einer Metrik zum Zielwert an. Wenn die Erkenntnis „Fortschritt zum Ziel“ aktiviert ist, sehen Sie auch, ob die Metrik das Ziel bis zum Ende des Zeitraums voraussichtlich erreichen wird. Für Schwellenwerte zeigt Tableau Pulse an, wie weit die Metrik vom Schwellenwert entfernt ist.

Es gibt zwei Möglichkeiten, Ziele und Schwellenwerte in Tableau Pulse zu definieren: als Teil der Datenquelle oder manuell. Datenquellenziele und -schwellenwerte werden in einer Metrikdefinition festgelegt. Diese Ziele und Schwellenwerte basieren auf einem Feld in Ihrer Datenquelle. Sie enthalten einen dynamischen Wert, der gefiltert werden kann. Weitere Informationen zu Datenquellenzielen und Schwellenwerten finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal).

Ein manuelles Ziel oder ein Schwellenwert wird anhand einer individuellen Metrik festgelegt und ist eine einzelne statische Zahl. Wenn Sie ein manuelles Ziel oder einen Schwellenwert für eine Metrik festlegen, die über ein Datenquellenziel oder einen Schwellenwert verfügt, überschreibt der manuelle Wert den Datenquellenwert. Das von Ihnen erstellte manuelle Ziel bzw. der von Ihnen erstellte Schwellenwert ist für alle sichtbar, die sich die Metrik ansehen.

## Erstellen eines manuelles Ziels bzw. eines manuellen Schwellenwerts

Wenn Sie ein manuelles Ziel oder einen manuellen Schwellenwert erstellen, basieren diese auf den Filtern, die auf die aktuelle Metrik angewendet werden. Beispielsweise hat eine Metrik für den laufenden Monat einen monatlichen Zielwert.

1. Öffnen Sie in Ihrer E-Mail oder Slack-Zusammenfassung oder auf der Tableau Pulse-Startseite eine Metrik.
2. Wählen Sie in der oberen rechten Ecke das Aktionsmenü (...) aus.
3. Wählen Sie Ziel oder Schwellenwert festlegen aus. Wenn ein Datenquellenziel oder ein Schwellenwert vorhanden ist, lautet die Option Ziel oder Schwellenwert überschreiben.
4. Wählen Sie bei Typ aus, ob Sie ein Ziel oder einen Schwellenwert festlegen möchten.
5. Geben Sie den Wert ein. Sie können positive Zahlen, negative Zahlen oder 0 eingeben.
6. Wenn Sie einen Schwellenwert festlegen, wählen Sie für den ungünstigen Bereich aus, ob ein Über- oder Unterschreiten des Schwellenwerts ungünstig ist. Der ungünstige Bereich wird im Metrikdiagramm rot schattiert. Wenn der aggregierte Metrikwert in diesen Bereich gelangt, erhalten Follower eine Benachrichtigung. Weitere Informationen finden Sie unter [Erhalten von Tableau Pulse-Benachrichtigungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).
7. Um die Beschriftung für das Ziel oder den Schwellenwert zu ändern, geben Sie unter **Benutzerdefinierte Ziel-Beschriftung** einen Namen ein. Diese benutzerdefinierte Beschriftung wird auf der Zielfortschrittsanzeige, im Diagramm und in den Erkenntnissen angezeigt.
8. Wählen Sie Speichern aus.

Nachdem ein manuelles Ziel oder ein manueller Schwellenwert erstellt wurde, sehen Sie die entsprechenden Daten in Ihren Tableau Pulse-Zusammenfassungen und auf Ihrer Tableau Pulse-Startseite.

![Eine Tableau Pulse-Kennzahl, die 53,6 % des Ziels von 30.000 erreicht hat. Um dieses Ziel zu erreichen, verbleiben noch 9 Tage.](/tableau/current/de-de/online/de-de/Img/Pulse_goals.png)

Um den Wert zu ändern, kehren Sie zur Seite „Erkundung der Einblicke“ zurück, wählen Sie das Aktionsmenü (...) und danach Ziel oder Schwellenwert bearbeiten aus. Sie können auch im Dialogfeld „Manuelles Ziel oder Schwellenwert für alle Follower festlegen“ die Option Löschen auswählen. Durch das Bearbeiten oder Löschen wird das Ziel bzw. der Schwellenwert für alle Benutzer geändert, die dieser Metrik folgen.

## Verwalten, wer ein manuelles Ziel erstellen, bearbeiten oder löschen kann

Standardmäßig können alle Benutzer manuelle Ziele und Schwellenwerte erstellen, bearbeiten oder löschen. Wenn Sie Zugriff zum Bearbeiten der Metrikdefinition haben, können Sie einschränken, wer manuelle Ziele und Schwellenwerte ändern kann. Informationen zu den Berechtigungseinstellungen für Metrikdefinitionen finden Sie unter [Einschränken der Bearbeitungsmöglichkeit von Definitionen und manuellen Zielen und Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#edit-permissions).

## Einschränkungen verstehen

Sie können keine manuellen Ziele oder Schwellenwerte für Metriken festlegen, die bis zum letzten abgeschlossenen Zeitraum gefiltert wurden. Dazu gehören Metriken mit den Datumsbereichen „Gestern“, „Letzte Woche“, „Letzter Monat“, „Letztes Quartal“ und „Letztes Jahr“.

Wenn eine Metrikdefinition bearbeitet wird, werden auch alle auf dieser Definition basierenden Metriken aktualisiert. Wenn beispielsweise eine Definition bearbeitet wird, sodass eine andere Kennzahl oder Zeitdimension verwendet wird, bleiben die vorhandenen manuellen Ziele und Schwellenwerte erhalten, auch wenn sich die Metrikdaten möglicherweise geändert haben. Überprüfen Sie alle bereits vorhandenen manuellen Ziele oder Schwellenwerte, um sicherzustellen, dass sie angesichts der aktualisierten Metrikdaten noch sinnvoll sind.