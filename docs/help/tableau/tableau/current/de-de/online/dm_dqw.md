---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c89f72ad19c10ce395a6d4f1510baaddfc9009fdc0501787ac035ff7f9c7bee0
title: Festlegen einer Datenqualitätswarnung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_dqw.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e7cf84824bd965fd7479248cebc4465cd89d3d67e986eb5274547bb13ed8cb9
description: Set data quality warnings on data assets so users know about issues with the data.
products:
  - Tableau Data Management
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen einer Datenqualitätswarnung

Datenqualitätswarnungen sind ein Feature von Tableau Catalog und Teil des Datenmanagement\-Angebots für Tableau Server und Tableau Cloud.Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, können Sie Datenqualitätswarnungen für Datenbestände festlegen, damit Benutzer dieser Daten auf Probleme aufmerksam werden.So können Sie zum Beispiel möchten, dass die Benutzer wissen, dass eine Datenquelle veraltet ist oder dass eine Aktualisierung für eine Extraktdatenquelle fehlgeschlagen ist.

Sie können Datenqualitätswarnungen für Datenquellen, Datenbanken, Tabellen, Schemata, virtuelle Verbindungen, virtuelle Verbindungstabellen und Spalten festlegen.

Datenqualitätswarnungen für Datenquellen, Datenbanken, Tabellen und Schemata wurden mit Version 2019.3 für Tableau Cloud und Tableau Server eingeführt.Datenqualitätswarnungen für virtuelle Verbindungen und virtuelle Verbindungstabellen wurden in der Tableau Cloud-Version vom März 2022 und in Tableau Server 2022.1 hinzugefügt. Datenqualitätswarnungen für Spalten wurden in der Tableau Cloud-Version vom Oktober 2022 und in Tableau Server 2022.3 hinzugefügt.

## Info über Datenqualitätswarnungen

Es gibt zwei Arten von Datenqualitätswarnungen: Qualitätswarnungen, die Sie selbst festlegen, und Qualitätswarnungen, die Tableau festlegt, wenn eine Extraktaktualisierung oder eine Schemaausführung fehlschlägt. Solche Warnungen werden auch als Überwachungsqualitätswarnungen bezeichnet.

- **Qualitätswarnungen, die Sie selbst festlegen**: Eine von Ihnen festgelegte Datenqualitätswarnung ist für Benutzer sichtbar, bis sie von Ihnen oder einem anderen Benutzer entfernt wird.
- **Überwachungsqualitätswarnung**: Wenn Sie eine Überwachungsqualitätswarnung für ein Extrakt- oder Schemaasset aktivieren, fügt Tableau dem Asset automatisch eine Qualitätswarnung hinzu, wenn eine Extraktaktualisierung oder eine Schemaausführung fehlschlägt.Wenn die Extraktaktualisierung oder Schemaausführung später dann erfolgreich ist, entfernt Tableau die Qualitätswarnung automatisch wieder.

Ab der Tableau Cloud-Version vom Oktober 2023 und Tableau Server 2023.3 können Sie zusätzlich zum Festlegen von Überwachungswarnungen auf Asset-Ebene auch die Überwachung der Extraktaktualisierung und der Schemaausführung für die gesamte Site gleichzeitig aktivieren oder deaktivieren.Informationen zur standortweiten Überwachung finden Sie im Kapitel zur [Standortweite Überwachung auf Fehler bei der Extraktaktualisierung und der Schemaausführung](#sitewide_monitoring_dqw).

**Hinweis:** Sie können beide Arten von Datenqualitätswarnungen mithilfe der REST API aktivieren und ändern.Weitere Informationen finden Sie in der Hilfe zur Tableau-REST API unter [Metadaten-Methoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm) in den Abschnitten „Beschriftung“ und „Datenqualitätswarnung“.

## Wo werden Datenqualitätswarnungen angezeigt?

Wenn Sie in Tableau Cloud und Tableau Server eine Warnung für ein Schema, eine Datenquelle, Datenbank, Tabelle, Spalte, virtuelle Verbindung oder virtuelle Verbindungstabelle festlegen, ist die Warnung für Benutzer des Assets und aller ihm nachgelagerten Assets sichtbar.Beispiel: Eine Warnung, die für eine Tabelle festgelegt wird, ist für Benutzer sichtbar, die ein Dashboard anzeigen, das von dieser Tabelle abhängig ist.Den Benutzern wird auf der Registerkarte „Datendetails“ des Dashboards ein Warnsymbol angezeigt und sie können den Bereich öffnen, um weitere Informationen anzuzeigen.

![Datenqualitätswarnung im Bereich "Datendetails"](/tableau/current/de-de/online/de-de/Img/dm_dqw_server_wkbk.png)

Beim Durchsuchen von manchen Inhaltstypen in einer Listenansicht werden Warnungen zur Datenqualität angezeigt:

![Datenqualitätswarnungs-Spalte in der Listenansicht](/tableau/current/de-de/online/de-de/Img/dm_dqw_list_view.png)

Hinweis: Wenn Sie eine Spalte namens "Datenqualitätswarnung" sehen, aber keine Datenmanagement-Lizenz besitzen, wird nach der Auswahl der Spaltenüberschrift eine Werbeanzeige für das Datenmanagement-Feature eingeblendet.Die Werbeanzeige kann in Ihren Kontoeinstellungen deaktiviert werden.

Datenqualitätswarnungen werden auch ganz oben in Asset-Seiten angezeigt:

![Datenqualitätswarnung auf einer Asset-Seite](/tableau/current/de-de/online/de-de/Img/dm_label_dqw_masthead.png)

In Tableau Desktop wird Benutzern im Bereich Daten neben der Datenquelle ein Symbol angezeigt, wenn

- wenn eine Warnung für eine in der Arbeitsmappe verwendete Datenquelle vorliegt oder
- wenn es eine Warnung gibt, die der in der Arbeitsmappe verwendeten Datenquelle vorgelagert ist.

Hinweis: Datenqualitätswarnungen für Spalten und virtuelle Verbindungen werden nicht in Tableau Desktop angezeigt.

Um die Details der Warnung anzuzeigen, wählen Sie das Warnsymbol aus.

![Datenqualitätswarnung im Datenbereich](/tableau/current/de-de/online/de-de/Img/dm_dqw_label_in_data_pane.png)

Sie können in der Webdokumenterstellung von Tableau Cloud alle Beschriftungseigenschaften für ein Objekt im Datenbereich (Datenverbindung oder Feld) einsehen, indem Sie für die Datenverbindung oder das Feld die Option Katalogdetails auswählen.

### Sichtbarkeit

Datenqualitätswarnungen können als hohe Sichtbarkeit eingestuft werden.Warnungen mit hoher Sichtbarkeit sehen dringender aus und werden an mehreren Stellen angezeigt.So generiert zum Beispiel eine Warnung mit hoher Sichtbarkeit für eine Datenquelle eine Benachrichtigung, wenn jemand eine Ansicht öffnet, die von dieser Datenquelle abhängig ist.

![Veröffentlichte Ansicht mit Datenqualitätswarnungsbenachrichtigung](/tableau/current/de-de/online/de-de/Img/dm_dqw_hv_alert.png)

Das Symbol und die Plakette für Datenqualitätswarnungen mit hoher Sichtbarkeit sind gelb oder orange, während Warnungen mit standardmäßiger Sichtbarkeit blau sind.

Wenn für ein Asset mehrere Datenqualitätswarnungen gelten (entweder weil es mehrere Datenqualitätswarnungen für das Asset gibt oder durch Vererbung), wird im Badge eine Zahl angezeigt und die Farbe entspricht der Beschriftung mit der höchsten Sichtbarkeit.Wenn beispielsweise für ein Asset zwei Datenqualitätswarnungen gelten, von denen die eine standardmäßige Sichtbarkeit und die andere eine hohe Sichtbarkeit hat, ist die Plakette gelb oder orange.

![](/tableau/current/de-de/online/de-de/Img/dm_label_dqw_badge_2_labels.png)

## Datenqualitätswarnungen in Abonnements

Administratoren können Datenqualitätswarnungen in E-Mail-Abonnements aktivieren.Diese Funktion aktiviert ist, enthalten E-Mails an Benutzer gut sichtbare Datenqualitätswarnungen für die entsprechende Ansicht sowie Links zu:

- relevanten Ansichten oder Arbeitsmappen, deren Bereich Datendetails geöffnet ist.
- relevanten vorgelagerten Assets, wie Datenquellen, Tabellen oder Datenbanken.

Administratoren können Datenqualitätswarnungen in E-Mail-Abonnements aktivieren, indem sie auf der Site-Einstellungsseite von Tableau Server oder Tableau Cloud die Option Gut sichtbare Datenbeschriftungen in Ansichts- und Arbeitsmappenabonnements (zuvor die Option Datenqualitätswarnungen in Abonnements) auswählen.Weitere Informationen finden Sie unter [Gut sichtbare Datenbeschriftungen in Ansichts- und Arbeitsmappenabonnements](https://help.tableau.com/current/online/de-de/sites_add.htm#data-quality-warnings-in-subscriptions) in der Referenz für Site-Einstellungen.

## Festlegen einer Qualitätswarnung

Sie können für ein Asset die verschiedensten Datenqualitätswarnungen festlegen.Ab der Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 kann ein Administrator die Liste der verfügbaren Datenqualitätswarnungen durch das [Anpassen von Datenbeschriftungen](https://help.tableau.com/current/online/de-de/dm_labels_manage.htm) ergänzen.

Ab der Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 sind "Sensible Daten" keine Datenqualitätswarnung mehr, sondern fungieren als Sensitivitätskennzeichnung.Mehr Informationen finden Sie unter [Sensitivitätskennzeichnungen](https://help.tableau.com/current/online/de-de/dm_labels_sensitivity.htm).In Tableau Server 2023.1 und früheren Versionen bleibt "Sensible Daten" eine Datenqualitätswarnung.

Die folgenden Datenqualitätswarnungen sind integriert:

- Warnung
- Veraltet
- Veraltete Daten
- Wird gewartet

So verknüpfen Sie eine Datenqualitätswarnung mit einem Asset:

Hinweis: Seit Tableau Cloud Februar 2024 und Tableau Server 2024.2 können Sie in Tableau Cloud Datenqualitätswarnungen mithilfe des konsolidierten Dialogfelds „Datenbeschriftungen“ hinzufügen und entfernen, anstatt dies für jeden Beschriftungstyp in separaten Dialogfeldern tun zu müssen.Informationen zum Dialogfeld "Datenbeschriftungen" finden Sie unter [Das Dialogfeld „Datenbeschriftungen“](https://help.tableau.com/current/online/de-de/dm_labels.htm#data-labels-dialog).

1. Suchen Sie nach dem Asset oder navigieren Sie zu dem Asset.Wie Sie zu einem Asset navigieren, hängt von der Art des Assets ab, dem Sie die Datenqualitätswarnung hinzufügen möchten:

- Datenquelle oder virtuelle Verbindung: Wählen Sie auf der Seite Erkunden die Option Alle Datenquellen oder Alle virtuellen Verbindungen aus.
- Virtuelle Verbindungstabelle: Wählen Sie auf der Seite ErkundenAlle virtuellen Verbindungen und dann die virtuelle Verbindung aus, die die virtuelle Verbindungstabelle enthält, die Sie zertifizieren möchten.Wählen Sie dann die virtuelle Verbindungstabelle aus.
- Datenbank oder Tabelle: Navigieren Sie auf der Seite Erkunden zur Datenbank oder zur Tabelle.Alternativ dazu können Sie auch auf der Seite Externe Assets die Option Datenbanken und Dateien oder Tabellen und Objekte auswählen.
- Spalte: Navigieren Sie auf der Seite Erkunden zu der Tabelle.Oder wählen Sie auf der Seite Externe Assets die Option Tabellen und Objekte aus und navigieren Sie zu der Tabelle.Suchen Sie dann die Spalte in der Liste.

3. Wählen Sie das Aktionsmenü (...) neben dem Asset aus und klicken Sie dann auf Datenbeschriftungen > Datenqualitätswarnung.(Für Spalten in Tableau Server 2022.3 und früher wählen Sie stattdessen die Spalte aus, klicken Sie dann auf das Dropdown-Menü „Aktionen“, und wählen Sie Datenqualitätswarnung aus.)  
    ![Dropdown-Menü "Datenbeschriftungen", in dem der Cursor "Datenqualitätswarnung …" auswählt.](/tableau/current/de-de/online/de-de/Img/dm_dqw_quality_warning_menu.png)
4. Aktivieren Sie das Kontrollkästchen neben den Datenqualitätswarnungen, die Sie mit dem Asset verknüpfen möchten.Optional können Sie auch, wenn Sie den Namen einer Datenqualitätswarnung kennen, oben in dem Dialogfeld nach dem Namen suchen und dann das daneben befindliche Kontrollkästchen aktivieren.(In Tableau Server 2023.3 und früher können Sie nur eine einzige Datenqualitätswarnung mit einem Asset verknüpfen.Verwenden Sie den Umschalter Warnung anzeigen oder das Kontrollkästchen Warnung aktivieren, um eine Datenqualitätswarnung für dieses Asset zu aktivieren, und wählen Sie dann die gewünschte Warnung aus der Dropdown-Liste aus.)
5. Stellen Sie die Sichtbarkeitsstufe ein.
6. Falls gewünscht, geben Sie eine Nachricht ein, die den Benutzern angezeigt werden soll.(In Tableau Server 2023.3 und früher ist eine Nachricht erforderlich.) Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen.Um Tipps zur Textformatierung anzuzeigen, klicken Sie auf das Informationssymbol (i) über der Schaltfläche Speichern.  
    ![Das Dialogfeld „Datenbeschriftungen“ mit ausgewählter Registerkarte „Datenqualitätswarnung“](/tableau/current/de-de/online/de-de/Img/dm_label_data_labels_dialog_dqw.png)
7. Wählen Sie Speichern aus.

## Entfernen einer Datenqualitätswarnung

Wenn eine Warnung nicht mehr zutrifft, können Sie sie entfernen, indem Sie zu dem Datenobjekt mit der Warnung navigieren.

Hinweis: Seit Tableau Cloud Februar 2024 und Tableau Server 2024.2 können Sie in Tableau Cloud Datenqualitätswarnungen mithilfe des konsolidierten Dialogfelds „Datenbeschriftungen“ hinzufügen und entfernen, anstatt dies für jeden Beschriftungstyp in separaten Dialogfeldern tun zu müssen.Informationen zum Dialogfeld "Datenbeschriftungen" finden Sie unter [Das Dialogfeld „Datenbeschriftungen“](https://help.tableau.com/current/online/de-de/dm_labels.htm#data-labels-dialog).

1. Wählen Sie das Aktionsmenü (...) neben dem Asset und wählen Sie dann Qualitätswarnung aus.(Für Spalten in Tableau Server 2022.3 und früher wählen Sie stattdessen die Spalte aus, klicken Sie dann auf das Dropdown-Menü „Aktionen“, und wählen Sie Datenqualitätswarnung aus.)
2. Deaktivieren Sie die Kontrollkästchen neben den Datenqualitätswarnungen, die Sie aus dem Asset entfernen möchten.(Verwenden Sie in Tableau Server 2023.3 und früher den Umschalter Warnung anzeigen oder das Kontrollkästchen Warnung aktivieren, um eine Datenqualitätswarnung für dieses Asset zu deaktivieren.)
3. Deaktivieren Sie die Warnung.
4. Wählen Sie Speichern aus.

## Einschalten einer Überwachungsqualitätswarnung

Sie können in Tableau die Überwachung auf zwei Ereignisse festlegen: Extraktdatenquellen-Aktualisierungsfehler und Schemaausführungsfehler.Wenn das Ereignis eintritt, generiert Tableau eine Qualitätswarnung, die an denselben Stellen wie eine manuelle Qualitätswarnung angezeigt wird.

Sie können die Überwachung entweder nur für den Extrakt oder das Schema aktivieren oder ab der Tableau Cloud-Version vom Oktober 2023 und Tableau Server 2023.3 die standortweite Überwachung für alle Extraktaktualisierungs- und Schemaausführungsfehler aktivieren.Informationen zur standortweiten Überwachung finden Sie im Kapitel zur [Standortweite Überwachung auf Fehler bei der Extraktaktualisierung und der Schemaausführung](#sitewide_monitoring_dqw).

So überwachen Sie entweder eine Extraktaktualisierung oder eine Schemaausführung auf Fehler:

1. Wählen Sie das Aktionsmenü (...) neben der Extraktdatenquelle oder dem Schema aus, für das Sie eine Warnung erstellen möchten, und wählen Sie dann die entsprechende Option aus:

- In Tableau Cloud und Tableau Server 2023.3 und höher:

- Datenbeschriftungen > Extraktaktualisierungsüberwachung
- Datenbeschriftungen > Schemaausführungsüberwachung

- In Tableau Server 2023.1 und früher:

- Qualitätswarnung > Extraktaktualisierungsüberwachung
- Qualitätswarnung > Schemaausführungsüberwachung

3. Aktivieren Sie die Warnung.
4. Stellen Sie die Sichtbarkeitsstufe ein.(Ältere Versionen der Dialoge haben ein Kontrollkästchen für hohe Sichtbarkeit.)
5. Falls gewünscht, geben Sie eine Nachricht ein, die Benutzern in den Warndetails angezeigt werden soll, wenn die Extraktaktualisierung oder die Schemaausführung fehlschlägt.Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen.Um Tipps zur Textformatierung anzuzeigen, klicken Sie auf das Informationssymbol (i) über der Schaltfläche Speichern.
6. Klicken Sie auf Speichern.

![Fenster "Überwachung der Schemaausführung" mit der Beispielnachricht "Diese Schemaausführung ist fehlgeschlagen.Bitte wenden Sie sich an Ashley Garcia."](/tableau/current/de-de/online/de-de/Img/dm_dqw_flow_run_dialog.png)

## Ausschalten einer Überwachungsqualitätswarnung

So schalten Sie das Überwachen auf einen Extraktaktualisierungs- oder Schemaausführungsfehler aus:

1. Wählen Sie das Aktionsmenü (...) neben der Extraktdatenquelle oder dem Schema aus, für das Sie eine Warnung erstellen möchten, und wählen Sie dann die entsprechende Option aus:
    - In Tableau Cloud und Tableau Server 2023.3 und höher:
        - Datenbeschriftungen > Extraktaktualisierungsüberwachung
        - Datenbeschriftungen > Schemaausführungsüberwachung
    - In Tableau Server 2023.1 und früher:
        - Qualitätswarnung > Extraktaktualisierungsüberwachung
        - Qualitätswarnung > Schemaausführungsüberwachung
2. Deaktivieren Sie die Warnung.
3. Klicken Sie auf Speichern.

## Standortweite Überwachung auf Fehler bei der Extraktaktualisierung und der Schemaausführung

Ab der Tableau Cloud-Version vom Oktober 2023 und Tableau Server 2023.3 kann ein Administrator die standortweite Überwachung aktivieren, um Datenqualitätswarnungen für Extraktaktualisierungs- und Schemaausführungsfehler hinzuzufügen oder zu entfernen.Sie können diese Funktion auf der Seite "Einstellungen" im Abschnitt "Extraktaktualisierung" und "Schemaausführungsüberwachung" anpassen:

![Einstellung für Extraktaktualisierungs- und Schemaausführungsüberwachung](/tableau/current/de-de/online/de-de/Img/monitoring_dqw_setting.png)

Diese Einstellungen sind standardmäßig für alle neuen Websites aktiviert.Für Websites, die vor dieser Änderung existierten, sind die Einstellungen deaktiviert, ein Administrator kann sie jedoch aktivieren.

**Hinweis**: Ab der Tableau Cloud-Version vom Oktober 2026 gelten Benachrichtigungen zu Datenqualitätswarnungen auch für Extraktaktualisierungen, die Tableau Bridge verwenden.

### Wechselbeziehung zwischen standortweiter und spezifischer Überwachung

Die Wechselbeziehung zwischen der spezifischen Überwachung von Assets und der standortweiten Überwachung aller Assets funktioniert folgendermaßen:

- Wenn die Überwachung speziell für ein Asset _und_ den gesamten Standort aktiviert ist, haben die spezifischen Einstellungen des Assets Vorrang vor den Standorteinstellungen.Zu den Einstellungen gehören Eigenschaften wie Sichtbarkeitsstufe und Nachricht.
- Wenn Sie die standortweite Überwachung deaktivieren:
    - Bei Assets _mit_ aktivierter spezifischer Überwachung wird nichts geändert.
    - Bei Assets _ohne_ aktivierte spezifische Überwachung wird die Überwachung von Extraktaktualisierungs- oder Schemaausführungsfehlern gestoppt, und Warnungen, die zuvor aufgrund dieser Fehler bei diesen Assets entstanden, werden entfernt.
    - Die Leistung der Catalog-Aufnahme kann vorübergehend beeinträchtigt sein, da Catalog Assets erneut aufnimmt, die möglicherweise keine Warnhinweise mehr haben.

Die standortweite Überwachungsfunktion wurde in der Tableau Cloud-Version vom Oktober 2023 und in Tableau Server 2023.3 veröffentlicht.In früheren Versionen gab es keine Wechselbeziehung zwischen spezifischer und standortweiter Überwachung.

## Wer kann eine Qualitätswarnung erstellen?

Zum Festlegen einer Datenqualitätswarnung müssen Sie entweder

- ein Server- oder Site-Administrator sein oder
- über die Funktion Überschreiben für das Asset verfügen.

## Anpassen von Datenqualitätswarnungen

Ab der Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 kann ein Administrator mithilfe der Beschriftungsverwaltung auf der Seite "Datenbeschriftungen" oder über die REST API die Datenqualitätswarnungen ändern, die Benutzern im Dialogfeld "Datenqualitätswarnungen" angezeigt werden, oder neue Warnungen erstellen.Weitere Informationen dazu finden Sie unter [Verwalten von Datenbeschriftungen](https://help.tableau.com/current/online/de-de/dm_labels_manage.htm).