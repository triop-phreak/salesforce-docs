---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6eae552a66983a2932487263c907280b8926f46f21a10f79776a3d5d0dcbbcf
title: Über Tableau Prep
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_about.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 359cadf514f9affd2f6f4584224cf004948dea848ca3658e2ac60f314c1f8a96
description: Overview of Tableau Prep Builder and the Prep workspace for preparing data.
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Prep

Tableau Prep Builder ist ein neues Tool in der Tableau-Produktsuite, das der problemlosen und intuitiven Datenaufbereitung dient.Mit Tableau Prep Builder können Sie Ihre Daten kombinieren, formen und für die Analyse in Tableau aufbereiten.

**Hinweis**: In Version 2019.1.2 von Tableau Prep wurde der Name in Tableau Prep Builder geändert, er bezieht sich auf die Desktopanwendung.Ab Version 2020.4 können Sie als Creator auch Schemata in [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm) und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm) erstellen und bearbeiten.

## Verwenden von Tableau Prep

Beginnen Sie mit dem Herstellen einer Verbindung zu Ihren Daten von diversen Dateien, Servern oder Tableau-Extrakten.Stellen Sie eine Verbindung zwischen Daten und mehreren Datenquellen her und kombinieren Sie Daten aus mehreren Datenquellen.Verschieben Sie Ihre Tabellen per Drag-and-Drop oder Doppelklick in den Schemabereich und verwenden Sie dann geläufige Vorgänge wie Filtern, Teilen, Umbenennen, Pivotieren, Verknüpfen und Vereinigen, um Ihre Daten zu bereinigen und zu formen.

Alle Schritte in dem Prozess werden visuell in einem Flussdiagramm dargestellt, das Sie erstellen und kontrollieren.Tableau Prep verfolgt alle Vorgänge, sodass Sie Ihre Arbeit im Schema jederzeit prüfen und Änderungen vornehmen können.

Wenn Sie mit dem Schema fertig sind, führen Sie es aus, um die Vorgänge auf den gesamten Datensatz anzuwenden.

Tableau Prep ist nahtlos mit anderen Tableau-Produkten kompatibel.Sie können an einer beliebigen Stelle in Ihrem Schema einen Extrakt Ihrer Daten erstellen, Ihre Datenquelle in Tableau Server oder Tableau Cloud veröffentlichen, Ihr Schema in Tableau Server oder Tableau Cloud veröffentlichen, um die Bearbeitung im Web fortzusetzen oder Ihre Daten anhand eines Zeitplans zu aktualisieren.Sie können Tableau Desktop auch direkt in Tableau Prep Builder öffnen, um eine Vorschau Ihrer Daten anzuzeigen.

Tableau Prep unterstützt diverse Tastenkombinationen, mit denen Sie verschiedene Aufgaben ausführen können.Eine vollständige Liste finden Sie unter [Tastenkombinationen für Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_keyboard_shortcuts.htm).

Weitere Informationen zum Installieren von Tableau Prep Builder finden Sie unter [Installieren von Tableau Desktop oder Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm) im Tableau Desktop\- und Tableau Prep-Bereitstellungshandbuch.

Möchten Sie Tableau Prep mit einem KI-Assistenten ausprobieren?Ab Version 2025.2 können Sie sich beim Erstellen Ihres Schemas von Tableau Agent helfen lassen, Berechnungen zu erstellen sowie Ihre Daten zu bereinigen und umzuwandeln.Weitere Informationen finden Sie unter [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm).

## Video ansehen: Tableau Prep Builder in Aktion

Your browser does not support the video tag.

Sind Sie bereit für einen Test?Klicken Sie auf der Seite **Start** auf eines der Beispielschemata, um die Schritte kennenzulernen und damit zu experimentieren. Sie können auch das praktische Tutorial [Erste Schritte in Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_get_started.htm) anwenden, um das Erstellen eines Schemas zu erlernen. Alternativ können Sie auch eines unserer [Alltagsszenarien](https://help.tableau.com/current/prep/de-de/prep_dayinlife.htm) mit Tableau Prep Builder durchspielen.

## ![Beispiel-Schemata auf der Tableau Prep-Homepage.](/tableau/current/de-de/prep/de-de/Img/prep_startpage.png)

**Hinweis**: Die in den Schemata verwendeten Beispiel-Datendateien finden Sie unter den folgenden Verzeichnissen:

- (Windows) `C:\Program Files\Tableau\Tableau Prep Builder <version>\help\Samples\en_US`
- (Mac) `` `/Applications/Tableau Prep Builder <version>.app/Contents/help/Samples/en_US` ``

Weitere Informationen dazu, wie Tableau Prep Builder Ihre Daten für die Leistung optimiert, finden Sie unter [Tableau Prep unter der Haube](https://www.tableau.com/about/blog/2020/5/under-tableau-prep-hood-how-it-helps-you-build-performant-data-prep-flows).Weitere Informationen zu Tableau Prep und den verschiedenen Features und Funktionen finden Sie unter den Themen in diesem Handbuch.

## Tour durch den Tableau Prep-Arbeitsbereich

Der Tableau Prep-Arbeitsbereich umfasst den Verbindungsbereich (1), in dem Sie eine Verbindung zu Ihren Datenquellen herstellen können, und drei koordinierte Bereiche, in denen Sie mit Ihren Daten interagieren und sie durchsuchen können:

- **Schemabereich** (2): Eine visuelle Darstellung der Schritte beim Vorbereiten Ihrer Daten.Hier fügen Sie Schritte zum Erstellen ihres Flows hinzu.
- **Profilbereich** (3): Eine Zusammenfassung für jedes Feld in der Stichprobe.Untersuchen Sie die Form Ihrer Daten und finden Sie kurzerhand Ausreißer und Nullen.
- **Datenraster** (4): Die Details auf Zeilenebene für Ihre Daten.

![Teile des Tableau Prep-Arbeitsbereichs](/tableau/current/de-de/prep/de-de/Img/prep_partsoftheview.png "Tableau Prep-Arbeitsbereich")

Nachdem Sie eine Verbindung zu Ihren Daten hergestellt und mit der Erstellung Ihres Schemas begonnen haben, fügen Sie im Bereich Schema Schritte hinzu.Diese Schritte fungieren als Linse in die Struktur Ihrer Daten sowie als Zusammenfassung der Vorgänge, die auf Ihre Daten angewendet werden.Jeder Schritt repräsentiert eine andere Kategorie der von Ihnen definierten Vorgänge, die alle zu Ihrem Schema gehören.

Eine Übersicht über die in Tableau Prep verwendeten Schritte und Symbole finden Sie unter [Visuelles Wörterbuch](https://help.tableau.com/current/prep/de-de/prep_visual_dictionary.htm).

### Der Bereich "Verbindungen" (1)

Auf der linken Seite des Arbeitsbereichs befindet sich der Bereich Verbindungen, in dem die Datenbanken und Dateien angezeigt werden, mit denen Sie verbunden sind.Fügen Sie einer oder mehreren Datenquellen Verbindungen hinzu und ziehen Sie dann die Tabellen, mit denen Sie arbeiten möchten, in den Bereich Schema.Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu Daten](https://help.tableau.com/current/prep/de-de/prep_connect.htm).

![Der Bereich „Verbindungen“ zeigt die Datenbanken und Dateien, mit denen das Schema verbunden ist.](/tableau/current/de-de/prep/de-de/Img/prep_connect2.png)

Sie können den Bereich Verbindungen minimieren, wenn Sie in Ihrem Arbeitsbereich mehr Platz benötigen.

### Der Schemabereich (2)

Am oberen Rand des Arbeitsbereichs befindet sich der Bereich Schema.Hier fügen Sie Schritte zum Erstellen Ihres Flows hinzu.Während Sie eine Verbindung zu Daten herstellen oder Daten bereinigen, formen und kombinieren, werden im Bereich Schema Schritte angezeigt und oben von links nach rechts angeordnet.Anhand dieser Schritte können Sie nachvollziehen, welcher Vorgang in welcher Reihenfolge angewendet wird und inwiefern Ihre Daten davon betroffen sind.Unter dem Verknüpfungsschritt erfahren Sie beispielsweise, welchen Verknüpfungstyp Sie angewendet haben, Sie erhalten Informationen zu den Join-Klauseln, den empfohlenen Join-Klauseln und zu den Feldern der Tabellen, die in die Verknüpfung einbezogen werden.

![Ein Datenflussdiagramm, das den Prozess der Bereinigung und Kombination von Datenquellen veranschaulicht.](/tableau/current/de-de/prep/de-de/Img/prep_flow.png)

Sie starten Ihr Schema, indem Sie Tabellen in den Bereich Schema ziehen.Hier können Sie zusätzliche Datensätze hinzufügen, Ihre Daten pivotieren, Daten vereinigen oder verknüpfen, Aggregationen erstellen, Ihre Schemaausgabe in einer Datei (.hyper, .csv, .xlsx) oder einer veröffentlichten Datenquelle generieren, die Sie in Tableau, einer Datenbank oder in CRM Analytics verwenden können.Weitere Informationen zum Generieren von Ausgabedateien finden Sie unter [Speichern und Freigeben Ihrer Arbeit](https://help.tableau.com/current/prep/de-de/prep_save_share.htm).

**Hinweis**: Wenn Sie in Tableau Desktop Änderungen an den Daten vornehmen, wenn Sie beispielsweise Felder umbenennen, Datentypen ändern usw., werden diese Änderungen nicht nach Tableau Prep Builder zurückgeschrieben.

### Der Profilbereich (3)

In der Mitte des Arbeitsbereichs befindet sich der Bereich Profil.Im Bereich Profil wird die Struktur Ihrer Daten an einem beliebigen Punkt im Schema angezeigt.Die Struktur Ihrer Daten kann auf verschiedene Art und Weise dargestellt werden. Dies ist abhängig von dem für die Daten auszuführenden Vorgang oder dem Schritt, den Sie im Bereich Schema auswählen.

![Eine Reihe von Balkendiagrammen, die Einzelheiten zu jeder Bestellung zeigen, beispielsweise die ID, das Bestelldatum, die Region, in die sie geliefert wurde usw.](/tableau/current/de-de/prep/de-de/Img/prep_profile_pane_view.png)

Am oberen Rand des Bereichs Profil befindet sich eine Symbolleiste, in der die Bereinigungsvorgänge angezeigt werden, die Sie für die einzelnen Schritte in Ihrem Schema ausführen können.Zudem wird auf jeder Karte im Bereich Profil ein Optionsmenü angezeigt, in dem Sie die verschiedenen Vorgänge auswählen können, die für die Daten verfügbar sind.

Beispiel:

- Suchen, Sortieren und Teilen von Feldern
- Filtern, Einbeziehen oder Ausschließen von Werten
- Suchen und Korrigieren von Nullwerten
- Umbenennen von Feldern
- Bereinigen von Dateneingabefehlern mithilfe von Gruppierungswerten oder Vorgängen zur schnellen Bereinigung
- Verwenden der automatischen Datenanalyse zum Ändern von Datentypen
- Neuanordnen der Reihenfolge der Feldspalten durch Verschieben an die gewünschte Stelle per Drag-and-Drop
    
    ![Ziehen Sie das Feld „Versanddatum“ an eine neue Position im Tableau Prep-Profilbereich.](/tableau/current/de-de/prep/de-de/Img/prep_drag_move.png)

Wählen Sie einen oder mehrere Feldwerte auf einer Profilkarte aus und klicken Sie mit der rechten Maustaste (Strg+Klick bei MacOS), um weitere Optionen zum Beibehalten oder Ausschließen von Werten, zum Gruppieren von ausgewählten Werten oder zum Ersetzen von Werten durch null anzuzeigen.

![Eine Tabelle von Bestellnummern mit einem Menü, über das Sie Werte beibehalten, ausschließen, ersetzen, gruppieren oder die Gruppierung aufheben können.](/tableau/current/de-de/prep/de-de/Img/prep_profilemenu3.png)

Tableau Prep überwacht jegliche Änderungen in der Reihenfolge, in der Sie sie vornehmen. Dadurch können Sie immer zurück wechseln und diese Änderungen bei Bedarf überprüfen oder bearbeiten.Mithilfe von Drag-and-Drop können Sie die Vorgänge in der Liste neu anordnen, um zu experimentieren und Änderungen in einer anderen Reihenfolge anzuwenden.

![Der Bereich „Änderungen“ zeigt eine Liste aller in einem Tableau Prep-Schemaschritt vorgenommenen Änderungen.](/tableau/current/de-de/prep/de-de/Img/prep_changespane.png)

Klicken Sie auf den Pfeil in der oberen rechten Ecke des Bereichs, um den **Anpassungsbereich** zu erweitern und zu reduzieren, um mehr Platz für die Arbeit mit den Daten im Profilbereich zu schaffen.

Weitere Informationen zum Anwenden von Bereinigungsvorgängen auf Ihre Daten finden Sie unter [Bereinigen und Formen von Daten](https://help.tableau.com/current/prep/de-de/prep_clean.htm).

### Das Datengitter (4)

Am unteren Rand des Arbeitsbereichs befindet sich das Raster Daten, das der Anzeige von Zeilenebenendetails Ihrer Daten dient.Die im Raster Daten angezeigten Daten spiegeln die Vorgänge wider, die im Bereich Profil definiert werden.Falls Sie die Arbeit auf einer detaillierteren Ebene bevorzugen, können Sie hier dieselben Bereinigungsvorgänge ausführen wie im Bereich "Profil".

Klicken Sie in der Symbolleiste auf das Symbol Profile ausblenden![Symbol für Profilbereich anzeigen.](/tableau/current/de-de/prep/de-de/Img/prep_showhide_profilepane.png), um den Bereich Profil für die Anzeige Ihrer Optionen auszublenden (und zu erweitern).

![Das Datenraster in einem Tableau Prep-Schema zeigt das Menü „Weitere Optionen“.](/tableau/current/de-de/prep/de-de/Img/prep_datagrid2.png)

## Speichern Ihrer Daten mit Tableau Prep

Wenn Sie eine Verbindung zwischen Tableau Prep und Ihren Daten herstellen und ein Schema erstellen, werden die häufig verwendeten Daten in einer .hyper-Datei gespeichert.Bei großen Datensätzen kann dies eine Stichprobe der Daten sein.Gespeicherte Daten werden unter einem sicheren temporären Dateiverzeichnis in einer Datei mit dem Namen Prep BuilderXXXXX gespeichert, wobei XXXXX für einen universell eindeutigen Bezeichner (Universally Unique Identifier, UUID) steht.Nach dem Speichern des Schemas wird die Datei gelöscht.Weitere Informationen dazu, wie Tableau Prep Stichproben Ihrer Daten entnimmt, finden Sie unter [Festlegen der Stichprobengröße](https://help.tableau.com/current/prep/de-de/prep_configure_dastaset.htm#sample).

Tableau Prep Builder speichert Daten auch in der Tableau-Schemadatei (.tfl), sodass die folgenden Vorgänge unterstützt werden (bei denen eingegebene Datenwerte erfasst werden können):

- In Eingabeschritten verwendete benutzerdefinierte SQL
- Filtern (bei der Dateneingabe)
- Werte gruppieren (bei der Dateneingabe)
- Berechnungen