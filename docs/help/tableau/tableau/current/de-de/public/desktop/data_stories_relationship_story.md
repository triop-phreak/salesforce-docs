---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8796f245a94b7859a8bcea8642fbb14831ec287cbba2978ede94d89b98f14095
title: Erstellen von Beziehungen mit benutzerdefinierten Kennzahlen in Ihrer Tableau-Datenstory
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fff54942bad3910af0293cf4750960ea0742b26e8438677a70bcb6231271347
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Beziehungen mit benutzerdefinierten Kennzahlen in Ihrer Tableau-Datenstory

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Sie können in Ihrer Tableau-Datenstory eine Beziehungsstory erstellen, um zu sehen, wie Daten im Vergleich zu anderen Datensätzen abschneiden. Um eine Beziehungsstory zu erstellen, müssen Sie über mindestens zwei Kennzahlen und eine Dimension verfügen. Daten, die Sie vergleichen möchten, werden häufig in einer Datenspalte mit Namen wie „Jahr“ oder „Monat“ gruppiert, die Werte wie „2022“ oder „März“ enthalten.

Sie können ein [einfaches berechnetes Feld erstellen](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_formulas.htm), um „2022“ und „2021“ (oder „März“ und „Februar“) voneinander zu unterscheiden, sodass Sie die beiden Zeiträume in einer Beziehungsstory vergleichen können.  
  

1. Fangen Sie in dem Blatt an, das Sie in Ihrer Datenstory verwenden möchten.
2. Klicken Sie auf Analyse > Berechnetes Feld erstellen.
3. Erstellen Sie ein berechnetes Feld, wie beispielsweise „Aktueller Zeitraum“.  
      
    ![Ein berechnetes Feld, das wie folgt lautet: IF DATETRUNC (‘Jahr’, \[Jahr\])= {MAX(DATETRUNC(‘Jahr’, \[Jahr\]))} THEN \[Anzahl der Datensätze\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **Tipp:** Folgen Sie der hier gezeigten Struktur, aber setzen Sie in dem berechneten Feld Ihre eigenen Dimensions- oder Kennzahlnamen (orangefarbener Text) ein.  

1. Erstellen Sie ein berechnetes Feld, wie beispielsweise „Vorheriger Zeitraum“.  
      
    ![Ein berechnetes Feld, das wie folgt lautet: IF DATETRUNC (‘Jahr’, \[Jahr\])= DATEADD(‘Jahr’, -1, {MAX(DATETRUNC(‘Jahr’, \[Jahr\]))}) THEN \[Anzahl der Datensätze\] END](Img/data_stories_calcfield_previous.png)

1. Ziehen Sie die neuen Kennzahlen auf die Markierung Detail.
2. Klicken Sie in Ihrem Dashboard auf die Story und fügen Sie die beiden neuen Kennzahlen in Ihrer Datenstory hinzu.  
      
    ![Das Dialogfeld „Datenstory“ wird mit der Registerkarte „Feld“ geöffnet, auf der die verfügbaren Dimensionen und Kennzahlen aufgeführt sind.](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_calcfield_addnew.png)

1. Klicken Sie in Ihrem Dashboard auf das Symbol für Einstellungen in der oberen linken Ecke Ihres Datenstory-Objekts.
2. Klicken Sie im Dialogfeld „Datenstory“ auf die Registerkarte Beziehungen.
3. Richten Sie eine Beziehungsstory mit den beiden benutzerdefinierten Kennzahlen ein.  
      
    ![Das Dialogfeld „Einstellungen für Datenstory“ wird mit der Registerkarte „Beziehungen“ geöffnet. Das Kontrollkästchen „Aktueller/neuester Zeitraum im Vergleich zum vorherigen Zeitraum“ ist aktiviert. Die zugehörigen Kennzahlen lauten „SUM(Vorheriger Zeitraum)“ und „SUM(Aktueller Zeitraum)“.](/tableau/current/de-de/public/desktop/de-de/Img/data_stories_set_relationship.png)

1. Klicken Sie auf Speichern.

Ihre Story schreibt jetzt gut verständliche Sätze, in denen die benutzerdefinierten Kennzahlen miteinander verglichen werden.