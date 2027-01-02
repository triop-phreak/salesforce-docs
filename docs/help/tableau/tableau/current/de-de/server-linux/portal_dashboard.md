---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bae1c1852af80264cb29e4b956f6f6a157810f35a3ddae3a70436f20cf20bb12
title: Dashboard-basierte benutzerdefinierte Portale
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68711cea602b31c3a2b3f92616d4566aad528c69fa7cbb771a7b956ec81a6095
description: Build a dashboard-based custom portal to create a branded content experience.
---
[Zum Hauptinhalt springen](#main-content)

# Dashboard-basierte benutzerdefinierte Portale

**Hinweis:** Als Vorbild bei der Erstellung dieser Übersicht diente die Arbeit des Tableau Visionarys Mark Jackson. Weitere Details zum Prozess finden Sie in [Marks Blog](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html).

Die [Standardoberfläche für Tableau Cloud oder Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/navigating.htm) eignet sich großartig für viele Organisationen. Wenn Sie jedoch eine mit dem Branding des Unternehmens versehene Oberfläche erstellen möchten, jedoch über keine API-Entwicklerfähigkeiten verfügen, sollten Sie ggf. ein benutzerdefiniertes Portal anhand eines Tableau-Dashboards erstellen. Mit einem benutzerdefinierten Portal können Sie Inhalte um spezifische Abteilungen oder Auftragsgebiete herum organisieren, und Sie können sogar Schulungen integrieren, die Personen dabei unterstützen, die Daten umfassender zu verwenden. Da die Menge an Tableau-Inhalten zunimmt, leitet ein benutzerdefiniertes Portal Ihre Benutzer direkt zu den gewünschten Daten und bietet zugleich den Zugriff auf verwandte Ansichten und die Tableau Server\-Suche, damit sie ihre Suche einfach noch weiter vertiefen können.

## Umreißen eines Portaldesigns

Beginnen Sie außerhalb von Tableau auf Papier oder in einer Drahtgittermodellanwendung. Ziehen Sie die Struktur Ihrer Organisation und die Anzahl der Tableau-Ansichten in Betracht, die für jede Benutzergruppe gelten. Benötigen Sie einfach eine Navigationsebene, die direkt auf den Inhalt verweist? Oder müssen Sie mit einer Hauptseite beginnen, auf der Navigationslinks für separate Benutzergruppen oder Berichtstypen enthalten sind, gefolgt von einer zweiten Ebene mit zugehörigen Dashboards und Ansichten?

![Ein Diagramm, das die Vernetzung von medizinischem Personal, Einrichtungen und den zugehörigen Daten veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/portal_sketch.png)

Nachdem Ihr Design von den wichtigen Beteiligten und Datennutzern gebilligt wurde, können Sie zur nächsten Phase übergehen.

## Sammeln von Bildern für Logos und Navigationselemente

Denken Sie beim Eingrenzen Ihres anfänglichen Modells über Bilder nach, und sammeln Sie sie dann aus ClipArt-Bibliotheken oder genehmigten Markengrafiken. Erstellen Sie sie alternativ von Grund auf neu in einer Anwendung wie Photoshop oder SnagIt. PowerPoint kann auch eine gute Quelle sein, wenn Sie planen, Navigationsminiaturansichten von häufig verwendeten Diagrammtypen zu erstellen.

![Logo des Health Group-Portals.](/tableau/current/de-de/server-linux/de-de/Img/portal_logo.png)

## Festlegen des Layouts für Text, Bilder und ausgewählte Blätter in einem Dashboard

Erstellen Sie mithilfe des [Layouts "Nebeneinander"](https://help.tableau.com/current/pro/desktop/de-de/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts) eine Arbeitsmappe mit einem Dashboard für das Portal für eine besser vorhersagbare Positionierung und Skalierung von Elementen auf unterschiedlichen Geräten. Fügen Sie dann Text- und Bildobjekte sowie Blätter für Datenansichten hinzu, die Sie direkt in Ihrem Portal hervorheben möchten. Fügen Sie zum Verfeinern des Abstands zwischen diesen Dashboard-Elementen leere Objekte ein, und passen Sie ihre Größe an. Für weitere Informationen, siehe [Erstellen eines Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboards_create.htm#Add_objects).

**Tipp:** Verwenden Sie für dynamische Elemente, die beliebte oder kürzlich erstellte Inhalte anzeigen, Blätter auf Grundlage von [benutzerdefinierten Verwaltungsansichten](https://help.tableau.com/current/server/de-de/adminview_postgres.htm).

## Verknüpfen von Dashboard-Elementen mit Inhalten

Verwenden Sie bei Vorhandensein einer zweiten Navigationsebene in Ihrem Portal [Filteraktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_filter.htm), um über das Haupt-Dashboard auf ein sekundäres zu verweisen. Klicken Sie zum Erstellen von Links, die direkt in Datenansichten geöffnet werden, mit der rechten Maustaste auf "Bildobjekte", und wählen Sie "URL festlegen" aus. (Im folgenden Beispiel handelt es sich bei jedem farbigen Pfeil und dem Begleittext um ein Bild, das einen Link zu einer Ansichts-URL enthält.) Sie können sogar auf leere Ansichten mit vorab geladenen Datenquellen verweisen, um die Benutzer zu ermutigen, neue Tableau-Inhalte im Webdokumenterstellungs-Arbeitsbereich zu erstellen.

**Tipp:** Wenn Sie Textobjekten Hyperlinks hinzufügen möchten, fügen Sie die vollständige URL ein (zum Beispiel `http://www.tableau.com`).

![Eine Webseite, die ein Datenportal für eine Gesundheitsgruppe anzeigt und die Möglichkeit bietet, Geodaten zu erkunden und benutzerdefinierte Ansichten zu erstellen.](/tableau/current/de-de/server-linux/de-de/Img/portal_final.png)

## Veröffentlichen, Texten und Verfeinern des Portals

Veröffentlichen Sie die Arbeitsmappe auf dem Server, und stellen Sie Ihren Benutzern die Dashboard-URL bereit. Das Portaldesign ist wie die Datenanalyse an sich ein zyklischer Prozess. Nun, da sich Ihr Portal in freier Wildbahn befindet, sollten Sie mit dem Einholen von Benutzerfeedback beginnen, um die Oberfläche kontinuierlich zu verbessern.

**Tipp:** Blenden Sie als letzten Schliff die Tableau-Symbolleiste aus, damit Ihr Portal eine individuelle Note erhält. Fügen Sie nach dem Fragezeichen am Ende der Dashboard-URL `:embed=y&amp;:toolbar=n` hinzu.