---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 036fd5c204885b66a8e3333b6f36b2bfba829233f4f288902b679b7c9320a693
title: Statistik zur Belegung von Festplattenplatz
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4d7bb56ea7189558366baacf69df0247c553d08d0682cabd8bd73b69f40b047
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Zum Hauptinhalt springen](#main-content)

# Statistik zur Belegung von Festplattenplatz

Mithilfe der Ansicht "Statistik für Speicherplatzbelegung" können Sie die Tableau-Inhalte ermitteln, die den meisten Festplattenspeicher auf dem Server belegen. Die Datenträgerspeichernutzung wird pro Benutzer, Projekt und nach der Größe der Tableau-Inhalte (Arbeitsmappe, Datenquelle, Schemaausgabe oder virtuelle Verbindung) angezeigt und auf die nächste ganze Zahl abgerundet.

Beachten Sie, dass für virtuelle Verbindungen Datenmanagement erforderlich ist. Einzelheiten dazu finden Sie unter [Über Datenmanagement](https://help.tableau.com/current/server-linux/de-de/dm_overview.htm).

Um diese Ansicht zu öffnen, klicken Sie im linken Navigationsbereich auf Site-Status und dann unter Dashboard auf Statistik für Speicherplatzbelegung.

![Ein Balkendiagramm in der Administratoransicht zeigt die Speichernutzung auf einer Site, kategorisiert nach Benutzer, Projekt, Arbeitsmappe und Datenquelle.](/tableau/current/de-de/server-linux/de-de/Img/adminview_space.png)

Verwenden Sie den Filter Mindestgröße, um festzulegen, welche Tableau-Inhalte angezeigt werden (basierend auf dem Speicherplatz, den sie einnehmen).

Drei Balkendiagramme stellen Informationen über die Speicherverwendung auf Tableau Server bereit:

- Welche Benutzer belegen am meisten Speicherplatz? – Zeigt die Benutzer, die Datenquellen und Arbeitsmappen besitzen, welche den meisten Speicherplatz in Anspruch nehmen. Klicken Sie auf einen Benutzernamen, um die nächsten beiden Diagramme nach diesem Benutzer zu filtern. Klicken Sie auf die Datenquellen- oder Arbeitsmappenleiste für einen Benutzer, um die nächsten zwei Diagramme für diesen Typ des Objekts für diesen Benutzer zu filtern. Klicken Sie auf den ausgewählten Benutzer oder die Leiste, um die Auswahl aufzuheben.
- Welche Projekte belegen am meisten Speicherplatz? – Zeigt die Projekte mit den Datenquellen und Arbeitsmappen, die den meisten Speicherplatz in Anspruch nehmen. Wenn ein Benutzer oder Objekttyp im Diagramm "Welche Benutzer belegen am meisten Speicherplatz?" ausgewählt wird, werden Informationen angezeigt, die für diese Auswahl spezifisch sind.
- Welche Arbeitsmappen, Datenquellen, Schemata und virtuellen Verbindungen belegen am meisten Speicherplatz? – Zeigt, welche Tableau-Inhalte den meisten Speicherplatz in Anspruch nehmen. Die Balken sind farbcodiert auf Grundlage der Zeit seit der letzten Aktualisierung.

Bewegen Sie den Mauszeiger auf einen Balken, um Einzelheiten zur Nutzung anzuzeigen:

![Benutzer werden nach Standorten organisiert und ihre jeweilige Speicherplatznutzung wird in einem Balkendiagramm in der Administratoransicht angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/adminview_space_usage02.png)

Klicken Sie auf einen Balken, um ihn auszuwählen, und aktualisieren Sie die anderen Bereiche der Ansicht auf Grundlage dieser Auswahl.