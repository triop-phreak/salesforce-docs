---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d8803318f5310944902026e054bb03002331b9cf2df460a8a23347227436481
title: Verwenden dynamischer Achsenbereiche
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97b890f8989e2b1bf191bbcd4f4a5551e5afaf8ef46c1cf30e948f63754f118a
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden dynamischer Achsenbereiche

Es ist wichtig, dass Ihre Benutzer den in einer Visualisierung dargestellten Bereich verstehen, damit sie die Daten richtig analysieren können. Insbesondere bei der gleichzeitigen Analyse mehrerer Visualisierungen in einem Dashboard oder mehreren Arbeitsblättern kann es für Benutzer leicht zu Fehlinterpretationen von Daten kommen, wenn der Achsenbereich zwischen den Visualisierungen unterschiedlich ist. Wenn beispielsweise zwei Balkendiagramme nebeneinander angezeigt werden, scheinen die Balken in beiden Diagrammen möglicherweise gleich groß zu sein. Allerdings können die Achsen sehr unterschiedliche Bereiche aufweisen, wodurch die Diagramme irreführend sind.

Um Benutzern das Verständnis des Achsenbereichs zu erleichtern, können Autoren ab 2023.3 dynamische Achsenbereiche verwenden, um die Mindest- und Höchstwerte eines Achsenbereichs mithilfe numerischer Parameter oder Datumsparameter festzulegen. Wenn Benutzer dann durch Visualisierungen navigieren, werden die Achsen synchron aktualisiert. Dies erleichtert Ihren Benutzern die einfache und genaue Analyse von Daten über mehrere Visualisierungen hinweg. Und indem Sie den Datenbereich begrenzen, können Sie eine Teilmenge der Daten anzeigen, ohne die zugrunde liegenden Daten zu filtern oder den gleitenden Durchschnitt Ihrer Daten zu beeinflussen.

Dynamische Achsenbereiche können auch verwendet werden, um den Bereich einer Achse zu erweitern oder zu verkürzen, ohne die zugrunde liegenden Daten herauszufiltern. Dies ist ideal, um den Fortschritt gegenüber einem Ziel oder einen gleitenden Durchschnitt anzuzeigen.

## Unterstützte Feldtypen

Dynamische Achsenbereiche unterstützen alle Parameter, die mit der ausgewählten kontinuierlichen Achse kompatibel sind, zum Beispiel:

- Numerische Parameter
- Zeitliche Parameter (Datum oder Datum/Uhrzeit)

## Konfigurieren eines dynamischen Achsenbereichs basierend auf der Auswahl

Ab Tableau 25.3 können Sie den Achsenbereich basierend auf der Bereichsauswahl automatisch aktualisieren, sodass keine separaten Parameter- und Parameteraktions-Workflows mehr erforderlich sind.

1. Klicken Sie im Arbeitsblatt mit der rechten Maustaste auf die Achse, und wählen Sie Achse bearbeiten... aus.
2. Wählen Sie für den Bereich Benutzerdefiniert.
3. Erweitern Sie die Dropdown-Menüs, und wählen Sie für die Start- und Endpunkte des Bereichs die Option Bei Interaktion aktualisieren aus.
4. Schließen Sie den Dialog.
5. Kehren Sie zu Ihrer Visualisierung zurück, und wählen Sie einen Bereich in der Visualisierung aus, um den entsprechenden Wert für den ausgewählten Bereichspunkt festzulegen.  
      
    ![Dialogfeld „Achse bearbeiten“ mit der Option, einen benutzerdefinierten Bereich für Start und Ende basierend auf der Interaktion festzulegen.](/tableau/current/de-de/public/desktop/de-de/Img/dynamic_axis_selection.png)

## Konfigurieren eines dynamischen Achsenbereichs mit einem vorhandenen Parameter

Sie können Ihren dynamischen Achsenbereich auch konfigurieren, indem Sie ihn mit einem vorhandenen Parameter verbinden.

1. Erstellen Sie in einem Arbeitsblatt [einen Parameter](https://help.tableau.com/current/pro/desktop/de-de/parameters_create.htm) für Ihre Achse.
2. Klicken Sie mit der rechten Maustaste auf die Achse und wählen Sie Achse bearbeiten aus.
3. Wählen Sie für den Bereich Benutzerdefiniert. Wählen Sie dann den Parameter aus, den Sie entweder für die Start- oder Endachsenausdehnung erstellt haben.
4. Schließen Sie das Dialogfeld.
5. Wenn Sie mehrere Blätter in einem Dashboard verwenden, wiederholen Sie diese Schritte für die Achsen auf den verschiedenen Blättern.

![Eine Animation, die einen Parameter zeigt, der zum Erstellen eines dynamischen Achsenbereichs verwendet wird. Anschließend zeigt die Animation, wie die Filterung durch dynamische Bereiche beeinflusst wird.](/tableau/current/de-de/public/desktop/de-de/Img/dynamic_axis_ranges.gif)

## Einschränkungen und Grenzfälle

Dynamische Achsenbereiche werden in [Storys](https://help.tableau.com/current/pro/desktop/de-de/stories.htm) nicht aktualisiert. Wenn der für die Achse verwendete Parameter gelöscht wird, bleibt der letzte Parameterwert als Achsenausdehnung erhalten. Wenn Sie die Achse das nächste Mal bearbeiten, werden Sie durch eine Fehlermeldung aufgefordert, einen neuen zu verwendenden Parameter auszuwählen.