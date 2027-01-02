---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c019947c581ab70bd4b22c9201e1b24eee6ea4a0c34e98fd95e810a2a0f4b88d
title: Hinzufügen weiterer Daten zu Ihrer Tableau-Datengeschichte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cfee8b86944eea8bbf499e88c04f38db36c3fcd9b354fa4e35117723dc3d74f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen weiterer Daten zu Ihrer Tableau-Datengeschichte

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Datengeschichten unterstützen derzeit Geschichten mit zwei Dimensionen und einer Kennzahl oder einer Dimension und bis zu 10 Kennzahlen. Wenn Sie über Daten schreiben möchten, die nicht auf Ihrem Dashboard angezeigt werden sollen, dann verwenden Sie ein ausgeblendetes Blatt, um Ihr Dashboard zu vereinfachen. Wenn Sie Ihrer Geschichte mehr als zwei Dimensionen hinzufügen möchten, verketten Sie die Dimensionen oder erstellen Sie mehrere Datengeschichten und stapeln Sie sie.  
  

## Verwenden eines ausgeblendeten Blatts

Wenn Sie über Daten verfügen, die Sie in eine Tableau-Datenstory einbeziehen möchten, aber nicht alle Daten anzeigen müssen, die zu den Erkenntnissen geführt haben, können Sie ein ausgeblendetes Blatt verwenden, um zusätzliche Kennzahlen und Dimensionen in Ihre Geschichte aufzunehmen, ohne das Dashboard zu überladen.  
  

1. Ziehen Sie das Datengeschichte\-Objekt auf Ihr Dashboard, um zu sehen, über welche Arbeitsblätter Sie im Dialogfeld "Datengeschichte" schreiben können. In diesem Beispiel stehen zwei Arbeitsblätter zur Verfügung, über die Sie schreiben können.  
      
    ![Das Dialogfeld "Datengeschichte" zeigt zwei verfügbare Blätter: "Tourismus nach Land/Region" und "Tourismus im Zeitverlauf".](/tableau/current/de-de/public/desktop/de-de/Img/data_story_configure_view.png)

1. Fügen Sie eine weitere Datenquelle hinzu, z. B. "Bevölkerung", indem Sie zum linken Menü navigieren, Schwebend auswählen und das Blatt auf Ihr Dashboard ziehen.  
      
    ![Das Dialogfeld "Datengeschichte" zeigt drei verfügbare Blätter: "Bevölkerung", "Tourismus nach Land/Region" und "Tourismus im Zeitverlauf".](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_hidden_3.png)

Das Dialogfeld "Datengeschichte" wird mit der neuen verfügbaren Datenquelle aktualisiert.  

1. Klicken Sie auf Layout und stellen Sie die Größe auf 1 x 1 ein, um das Blatt auszublenden, aber die zugrunde liegenden Daten in Ihrer Geschichte zu behalten.  
      
    ![Der Dashboard-Bereich mit Auswahl von "Schwebend".](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_hidden_1.1.png)

Sie können jetzt Ihre Geschichten mit diesem ausgeblendeten Blatt konfigurieren.  

**Hinweis:** Möglicherweise müssen Sie zusätzliche Legendenelemente abwählen, damit das Blatt ausgeblendet bleibt.  

## Verkettung von Dimensionen

Wenn Ihre Daten drei Dimensionen und eine Kennzahl enthalten und es sich um eine diskrete Geschichte handelt, können Sie zwei dieser Dimensionen verketten (miteinander verknüpfen), indem Sie ein berechnetes Feld erstellen.  
  

1. Klicken Sie in dem Arbeitsblatt, das Sie in Ihrer Geschichte verwenden möchten, auf Analyse und wählen Sie Berechnetes Feld erstellen aus.
2. Benennen Sie das berechnete Feld und verwenden Sie die folgende Formel, um Ihre Berechnung zu erstellen, wobei Sie das +-Zeichen verwenden, um die Dimensionen zu verbinden.  
    \[Dimension 1\] + \[Dimension 2\]  
      
    ![Ein Berechnungsfeld mit der Angabe "\[Bevölkerung 0–14\]+\[Bevölkerung 15–64\]"](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **Tipp:** Ziehen Sie Ihre Dimensionen in das Feld Berechnetes Feld und platzieren Sie sie in der Formel.  

1. Klicken Sie auf OK.
2. Ziehen Sie Ihr neu berechnetes Feld in den Detailbereich, um es in Ihrer Datengeschichte zugänglich zu machen.

## Stapeln mehrerer Datengeschichten

Schreiben Sie über mehr Kennzahlen und Dimensionen, indem Sie mehrere Datengeschichten erstellen und diese vertikal oder horizontal auf Ihrem Dashboard stapeln.  

Wenn Sie beispielsweise einen Bericht über den Ist-Umsatz im Vergleich zum Benchmark-Umsatz erstellen möchten, können Sie zwei verschiedene Berichte erstellen – einen mit dem Ist-Umsatz und dem ersten Benchmark und einen anderen mit dem Ist-Umsatz und dem zweiten Benchmark – und diese miteinander vergleichen.