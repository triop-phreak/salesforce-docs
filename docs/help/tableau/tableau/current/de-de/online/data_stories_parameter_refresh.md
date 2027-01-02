---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ca00bf72bf09b2c4449a0a18ddbe460350b9adb2ea2394cd3e59f778a2e0030
title: Aktualisieren von Parametern in einer Tableau-Datengeschichte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/online/de-de/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 326f5d1d81b5bb088e466f4b2df650deb178462acc16d1b0b3f10287a46576e6
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Parametern in einer Tableau-Datengeschichte

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Wenn Sie Ihrem Dashboard einen Parameter hinzugefügt haben und Datengeschichten verwenden, werden Sie feststellen, dass durch Klicken auf den Parameter die Visualisierung, nicht aber die Geschichte aktualisiert wird. Dies geschieht, weil der Parameter die zugrunde liegenden Daten nicht wie ein Filter aktualisiert.

Wenn Sie Ihre Tableau-Datenstory mit den Parameterdaten aktualisieren möchten, fügen Sie Ihrem Dashboard eine Aktualisierungsschaltfläche hinzu, die Ihre Story mit Ihren Parametern abgleicht.

1. Erstellen Sie ein neues Blatt in Ihrer Arbeitsmappe.
2. Erstellen Sie im neuen Blatt ein berechnetes Feld mit den folgenden Informationen:

> > Name: Aktualisieren
> > 
> > Inhalte: "aktualisieren"

![Ein berechnetes Feld, das den Namen "Aktualisieren" trägt und das Wort "aktualisieren" enthält](/tableau/current/de-de/online/de-de/Img/data_stories_parameter_calcfield.png)

1. Klicken Sie auf OK und ziehen Sie dann das neue berechnete Feld (Aktualisieren) auf Ihr neues Blatt.
2. Klicken Sie mit der rechten Maustaste auf das Feld und klicken Sie auf Kopfzeile anzeigen, um die Kopfzeile auszublenden.

![Das geöffnete Menü für die Aktualisierung mit der Auswahl "Kopfzeile anzeigen".](/tableau/current/de-de/online/de-de/Img/data_stories_parameter_showheader.png)

1. Wählen Sie eine Form für Ihre Schaltfläche.

![Das geöffnete Menü für die Markierung mit der Auswahl "Quadrat".](/tableau/current/de-de/online/de-de/Img/data_stories_parameter_shape.png)

1. Kehren Sie zu Ihrem Dashboard zurück und ziehen Sie das Blatt mit der Aktualisierungsschaltfläche auf Ihr Dashboard neben den Parameter.
2. Bewegen Sie den Mauszeiger über die Schaltfläche, wählen Sie Weitere Optionen aus und klicken Sie auf Titel, um den Titel auszublenden.
3. Bewegen Sie den Mauszeiger über die Schaltfläche und klicken Sie auf Als Filter verwenden.

![Das Objekt wird ausgewählt, das Filtersymbol wird angeklickt und "Als Filter verwenden" wird ausgewählt.](/tableau/current/de-de/online/de-de/Img/data_stories_parameter_refreshfilter.png)

1. Passen Sie Ihre Parameter an und klicken Sie dann auf die neue Aktualisierungsschaltfläche. Die Schaltfläche aktualisiert Ihre Geschichte, damit sie mit dem Parameter übereinstimmt.