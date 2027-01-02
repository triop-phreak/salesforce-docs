---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5091c1b73725af567abc25cb6fcc70b7418610867ebcaf23cb89af73d3185fdb
title: Tableau-Dateitypen und -Ordner
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bb03237ba3742caff3a00e0ee20159e6c3081323d106444a9038aa6c2082fce
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Dateitypen und -Ordner

Sie können Ihre Arbeit unter verschiedenen Tableau-spezifischen Dateitypen speichern: Arbeitsmappen, Lesezeichen, Datendateipakete, Datenextrakte und Datenverbindungsdateien.Die einzelnen Dateitypen sind unten beschrieben.Weitere Informationen finden Sie unter [Speichern Ihrer Arbeit](https://help.tableau.com/current/pro/desktop/de-de/save_savework.htm).

- Arbeitsmappen (.twb) – Tableau-Arbeitsmappendateien haben die Dateierweiterung .twb.Arbeitsmappen enthalten ein oder mehrere Arbeitsblätter und können zusätzlich Dashboards und Storys enthalten.
- Lesezeichen (.tbm) – Tableau-Lesezeichendateien haben die Dateierweiterung .tbm.Lesezeichen enthalten ein einzelnes Arbeitsblatt und stellen eine einfache Möglichkeit zum schnellen Speichern Ihrer Arbeit dar.Weitere Informationen finden Sie im Abschnitt [Speichern eines Lesezeichens](https://help.tableau.com/current/pro/desktop/de-de/save_savework.htm#Bookmark).
- Arbeitsmappenpakete (.twbx) – Tableau-Arbeitsmappenpakete haben die Dateierweiterung .twbx.Ein Arbeitsmappenpaket ist eine einzelne ZIP-Datei, die eine Arbeitsmappe sowie alle unterstützenden lokalen Dateidaten und Hintergrundbilder enthält.Dieses Format eignet sich am besten zum Verpacken der Arbeit zur Bereitstellung für andere Benutzer, die keinen Zugriff auf die Originaldaten haben.Weitere Informationen finden Sie unter [Arbeitsmappenpakete](https://help.tableau.com/current/pro/desktop/de-de/save_savework_packagedworkbooks.htm).
- Extrakt (.hyper) – Tableau-Extraktdateien haben die Erweiterung ".hyper".Bei Extraktdateien handelt es sich um eine lokale Kopie einer Teilmenge oder des gesamten Datensatzes. Sie können diese für andere freigeben sowie offline und zum Verbessern der Leistung verwenden.Weitere Informationen finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).
- Datenquelle (.tds) – Tableau-Datenquellendateien haben die Dateierweiterung .tds.Datenquellendateien sind Verknüpfungen zum schnellen Herstellen einer Verbindung zu Originaldaten, die Sie häufig verwenden.Datenquellendateien enthalten nicht die eigentlichen Daten, sondern lediglich die Informationen, die zum Herstellen einer Verbindung zu den eigentlichen Daten erforderlich sind, sowie alle Veränderungen, die Sie obendrein an den eigentlichen Daten vorgenommen haben, z. B. Änderung der Standardeigenschaften, Erstellung von berechneten Feldern, Hinzufügung von Gruppen usw.Weitere Informationen finden Sie unter [Speichern von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/export_connection.htm).
- Datenquellenpakete (.tdsx) – Tableau-Datenquellenpaketdateien haben die Dateierweiterung .tdsx.Ein Datenquellenpaket ist eine ZIP-Datei, die die oben beschriebene Datenquellendatei (.tds) sowie alle lokalen Dateidaten – z. B. Extraktdateien (.hyper oder .tde), Textdateien, Excel-Dateien, Access-Dateien und lokale Cube-Dateien – enthält.Verwenden Sie dieses Format, um eine einzelne Datei zu erstellen. Sie können diese Datei dann an andere weitergeben, die unter Umständen keinen Zugriff auf die auf Ihrem Computer gespeicherten Originaldaten haben.Weitere Informationen finden Sie unter [Speichern von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/export_connection.htm).

Diese Dateien können in den zugeordneten Ordnern unter dem Verzeichnis Eigenes Tableau-Repository gespeichert werden, das beim Installieren von Tableau automatisch im Ordner Eigene Dateien erstellt wird.Sie können Ihre Arbeitsdateien auch an anderen Speicherorten speichern, z. B. auf dem Desktop oder in einem Netzwerkverzeichnis.

## Ändern des Repository-Speicherorts

Sie können einen neuen Speicherort für das Tableau-Repository angeben, wenn Sie nicht den Standardspeicherort im Ordner Dokumente verwenden möchten.Falls Sie die Daten z. B. auf einem Netzwerkserver vorhalten müssen, anstatt auf Ihrem lokalen Computer, können Sie für Tableau den Pfad zum Remote-Repository angeben.

1. Wählen Sie Datei > Repository-Speicherort.
2. Wählen Sie im Dialogfeld Repositoryordner auswählen einen neuen Ordner aus, der als neuer Speicherort für das neue Repository verwendet werden soll.
3. Starten Sie Tableau neu, damit die Nutzung des neuen Repositorys wirksam wird.

Beim Ändern des Repository-Speicherorts werden die im ursprünglichen Repository enthaltenen Dateien nicht verschoben.Stattdessen wird von Tableau ein neues Repository erstellt, in dem Sie die Dateien speichern können.