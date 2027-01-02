---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa9fba1ec0fd21d13f52163335150e0674421bb54ebf5995e13febaa6b31cb7a
title: Sensitivitätskennzeichnungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_labels_sensitivity.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_labels_sensitivity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9a3c5a6334381a357b8f23ee0b94586f39639cb123bbd5a634debbde72a06b9
description: Attach sensitivity labels to data assets to indicate how carefully data should be handled.
products:
  - Tableau Cloud
  - Tableau Data Management
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Sensitivitätskennzeichnungen

Manche Daten erfordern einen besonders achtsamen Umgang. Damit vertrauenswürdige Nutzung und Sicherheit gewährleistet werden können, müssen Benutzer wissen, um welche Daten es sich hierbei handelt. Wenn Sie eine Datenmanagement\-Lizenz besitzen, bietet Tableau ab der Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 eine neue Kategorie von Datenbeschriftungen: _Sensitivitätskennzeichnungen_. Benutzer können mit Sensitivitätskennzeichnungen den Grad an Sorgfalt kennzeichnen, mit der beim Erstellen von Ansichten oder beim Teilen von Informationen vorgegangen werden muss. Sensitivitätskennzeichnungen können gemeinsam mit anderen Beschriftungen, wie z. B. Zertifizierungs- und Datenqualitätswarnungen, auf demselben Asset verwendet werden. Und mithilfe des Beschriftungsmanagers auf der Seite Datenbeschriftungen oder über die REST API kann ein Administrator neue Sensitivitätskennzeichnungen erstellen, die den Anforderungen seiner Organisation entsprechen.

Anmerkung: In der Tableau Cloud-Version vom März 2023 sowie Tableau Server 2023.1 und früher wurde die Datenvertraulichkeit mithilfe der Datenqualitätswarnung "Sensible Daten" gekennzeichnet. Mit dem Upgrade auf die Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 wurde die Datenqualitätswarnung "Sensible Daten" zu den Sensitivitätskennzeichnungen migriert.

Sensitivitätskennzeichnungen können zu denselben Asset-Typen wie die anderen [Datenbeschriftungen](https://help.tableau.com/current/server-linux/de-de/dm_labels.htm#assets) hinzugefügt werden.

## Hinzufügen einer Sensitivitätskennzeichnung zu einem Asset

So fügen Sie einem Asset eine Sensitivitätskennzeichnung hinzu:

Hinweis: Seit Tableau Cloud Februar 2024 und Tableau Server 2024.2 können Sie in Tableau Cloud Sensitivitätskennzeichnungen mithilfe des konsolidierten Dialogfelds „Datenbeschriftungen“ hinzufügen und entfernen, anstatt dies für jeden Beschriftungstyp in separaten Dialogfeldern tun zu müssen. Informationen zum Dialogfeld "Datenbeschriftungen" finden Sie unter [Das Dialogfeld „Datenbeschriftungen“](https://help.tableau.com/current/server-linux/de-de/dm_labels.htm#data-labels-dialog).

1. Suchen Sie nach dem Asset oder navigieren Sie zu dem Asset. Wie Sie zu einem Asset navigieren, hängt von der Art des Assets ab, dem Sie die Sensitivitätskennzeichnungen hinzufügen möchten:
    - Datenquelle oder virtuelle Verbindung: Wählen Sie auf der Seite Erkunden die Option Alle Datenquellen oder Alle virtuellen Verbindungen aus.
    - Virtuelle Verbindungstabelle: Wählen Sie auf der Seite Erkunden Alle virtuellen Verbindungen und dann die virtuelle Verbindung aus, die die virtuelle Verbindungstabelle enthält, die Sie zertifizieren möchten. Wählen Sie dann die virtuelle Verbindungstabelle aus.
    - Datenbank oder Tabelle: Navigieren Sie auf der Seite Erkunden zur Datenbank oder zur Tabelle. Alternativ dazu können Sie auch auf der Seite Externe Assets die Option Datenbanken und Dateien oder Tabellen und Objekte auswählen.
    - Spalte: Navigieren Sie auf der Seite Erkunden zu der Tabelle. Oder wählen Sie auf der Seite Externe Assets die Option Tabellen und Objekte aus und navigieren Sie zu der Tabelle. Suchen Sie dann die Spalte in der Liste.
2. Wählen Sie das Aktionsmenü (. . .) neben dem Asset und dann Datenbeschriftungen > Sensitivitätskennzeichnung aus.
3. Aktivieren Sie das Kontrollkästchen neben den Sensitivitätskennzeichnungen, die Sie mit dem Asset verknüpfen möchten. Optional können Sie auch, wenn Sie den Namen einer Sensitivitätskennzeichnung kennen, oben in dem Dialogfeld nach dem Namen suchen und dann das daneben befindliche Kontrollkästchen aktivieren. (In Tableau Server 2023.3 und früher können Sie nur eine einzige Sensitivitätskennzeichnung mit einem Asset verknüpfen. Verwenden Sie den Umschalter Beschriftung anzeigen, um eine Sensitivitätskennzeichnung für dieses Asset zu aktivieren, und wählen Sie dann die gewünschte Sensitivitätskennzeichnung in der Dropdown-Liste aus.)
4. Falls gewünscht, geben Sie eine Nachricht ein, die den Benutzern angezeigt werden soll. Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, bewegen Sie die Maus auf das Informationssymbol (i) oberhalb der Schaltfläche Speichern.
5. Wählen Sie Speichern aus.  
    ![Das Dialogfeld "Sensitivitätskennzeichnung"](/tableau/current/de-de/server-linux/de-de/Img/dm_label_sensitivity_dialog.png)

## Entfernen einer Sensitivitätskennzeichnung aus einem Asset

So entfernen Sie eine Sensitivitätskennzeichnung aus einem Asset:

Hinweis: Seit Tableau Cloud Februar 2024 und Tableau Server 2024.2 können Sie in Tableau Cloud Sensitivitätskennzeichnungen mithilfe des konsolidierten Dialogfelds „Datenbeschriftungen“ hinzufügen und entfernen, anstatt dies für jeden Beschriftungstyp in separaten Dialogfeldern tun zu müssen. Informationen zum Dialogfeld „Datenbeschriftungen“ finden Sie unter [Das Dialogfeld „Datenbeschriftungen“](https://help.tableau.com/current/server-linux/de-de/dm_labels.htm#data-labels-dialog).

1. Wählen Sie das Aktionsmenü (. . .) neben dem Asset und dann Datenbeschriftungen > Sensitivitätskennzeichnung aus.
2. Deaktivieren Sie die Kontrollkästchen neben den Sensitivitätskennzeichnungen, die Sie aus dem Asset entfernen möchten. (In Tableau Server 2023.3 und früher verwenden Sie den Umschalter Beschriftung anzeigen, um die Beschriftung zu deaktivieren.)
3. Wählen Sie Speichern aus.

## Wo Sensitivitätskennzeichnungen angezeigt werden

Sensitivitätskennzeichnungen werden beim Navigieren in Tableau Server auf Assets angezeigt. Ebenso wie Datenqualitätswarnungen werden Sensitivitätskennzeichnungen auch nachgelagert hinter den Assets angezeigt, denen sie zugeordnet sind. Eine Sensitivitätskennzeichnung für eine Spalte wird beispielsweise in der Spaltenzeile der Tabellenseite, nochmals am oberen Rand der Tabellenseite und auf der Datenbankseite angezeigt.

![Eine Sensitivitätskennzeichnung auf einer Tabellenseite](/tableau/current/de-de/server-linux/de-de/Img/dm_label_sensitivity_table_page.png)

![Eine Sensitivitätskennzeichnung auf einem Feld der Arbeitsmappenseite](/tableau/current/de-de/server-linux/de-de/Img/dm_label_sensitivity_workbook_lineage_page.png)

In der Webdokumenterstellung von Tableau Cloud wird Benutzern neben der Datenquelle im Bereich Daten ein Symbol angezeigt, wenn

- es eine Sensitivitätskennzeichnung für eine Datenquelle gibt, die in der Arbeitsmappe verwendet wird, oder
- wenn es eine Warnung gibt, die der in der Arbeitsmappe verwendeten Datenquelle vorgelagert ist.

Um die Details der Warnung anzuzeigen, halten Sie den Cursor über das Symbol. Alternativ können Sie in der Tableau Cloud-Webdokumenterstellung eine Datenquelle oder eine Spalte und dann Katalogdetails auswählen, um alle Beschriftungen zu sehen.

### Sichtbarkeit

Sensitivitätskennzeichnungen mit hoher Sichtbarkeit sehen dringender aus und werden an mehreren Stellen angezeigt. So generiert zum Beispiel eine Sensitivitätskennzeichnung mit hoher Sichtbarkeit für eine Tabelle eine Benachrichtigung, wenn jemand eine Ansicht erstellt oder eine veröffentlichte Ansicht öffnet, die von dieser Tabelle abhängig ist.

![Benachrichtigung durch eine Sensitivitätskennzeichnung mit hoher Sichtbarkeit in der Webdokumenterstellung](/tableau/current/de-de/server-linux/de-de/Img/dm_label_sensitivity_hv_alert.png)

Das Symbol und die Plakette für Sensitivitätskennzeichnungen mit hoher Sichtbarkeit sind lila, für Sensitivitätskennzeichnungen mit standardmäßiger Sichtbarkeit dagegen grau. Die integrierte Sensitivitätskennzeichnung mit dem Namen „Sensible Daten“ ist standardmäßig auf hohe Sichtbarkeit eingestellt.

Wenn für ein Asset mehrere Sensitivitätskennzeichnungen gelten (weil das Asset mehrere Sensitivitätskennzeichnungen besitzt oder eine Kennzeichnung vorgelagert geerbt hat), enthält die Plakette eine Zahl, und die Farbe richtet sich nach der Kennzeichnung mit der höchsten Sichtbarkeit. Wenn beispielsweise für ein Asset zwei Sensitivitätskennzeichnungen gelten, von denen die eine standardmäßige Sichtbarkeit und die andere eine hohe Sichtbarkeit hat, ist die Plakette lila.

![Sensitivitätsplakette am Impressum mit zwei Beschriftungen ](/tableau/current/de-de/server-linux/de-de/Img/dm_label_sensitivity_badge_2_labels.png)

### Sensitivitätskennzeichnungen in E-Mail-Abonnements

Administratoren können die Sensitivitätskennzeichnungen in E-Mail-Abonnements aktivieren, so dass Benutzer, die eine Ansicht abonnieren, in der dazugehörigen E-Mail gut sichtbare Sensitivitätskennzeichnungen angezeigt bekommen. E-Mails mit Sensitivitätskennzeichnungen mit hoher Sichtbarkeit enthalten:

- Links zu relevanten Ansichten oder Arbeitsmappen, deren Bereich Dateninformationen geöffnet ist.
- Links zu relevanten vorgelagerten Ressourcen, wie Datenquellen, Tabellen oder Datenbanken.

Administratoren können Sensitivitätskennzeichnungen in E-Mail-Abonnements aktivieren, indem sie auf der Site-Einstellungsseite von Tableau Server oder Tableau Cloud die Option Gut sichtbare Datenbeschriftungen in Ansichts- und Arbeitsmappenabonnements (zuvor die Option Datenqualitätswarnungen in Abonnements) auswählen. Weitere Informationen finden Sie unter [Gut sichtbare Datenbeschriftungen in Ansichts- und Arbeitsmappenabonnements](https://help.tableau.com/current/server-linux/de-de/sites_add.htm#data-quality-warnings-in-subscriptions) in der Referenz für Site-Einstellungen.

## Wer kann Sensitivitätskennzeichnungen festlegen?

Zum Festlegen einer Sensitivitätskennzeichnung müssen Sie entweder

- ein Server- oder Site-Administrator sein oder
- über die Funktion Überschreiben für das Asset verfügen.

## Anpassen von Sensitivitätskennzeichnungen

Es gibt nur eine integrierte Sensitivitätskennzeichnung: _Sensible Daten_. In Tableau Cloud ab Juni 2023 und ab Tableau Server 2023 kann ein Administrator mithilfe des Beschriftungsmanagers auf der Seite Datenbeschriftungen oder über die REST API Sensitivitätskennzeichnungen erstellen oder den Namen und die Beschreibung von vorhandenen Kennzeichnungen ändern. Typische Zusätze (Name und Beschreibung) könnten sein:

- **Öffentlich**: Kann von der Öffentlichkeit eingesehen werden.
- **Intern**: Beschränkt auf Mitarbeiter und Auftragnehmer des Unternehmens. Diese Daten dürfen nicht öffentlich zugänglich gemacht werden, sie können aber im Rahmen einer Geheimhaltungsvereinbarung (NDA) mit Kunden, Partnern und anderen geteilt werden.
- **Vertraulich**: Verfügbar für eine genehmigte Gruppe von Mitarbeitern und Auftragnehmern. Diese Daten unterliegen keinen Beschränkungen durch Gesetze, Vorschriften oder einen Services-Rahmenvertrag (Master Service Agreement, MSA). Sie können im Rahmen einer Geheimhaltungsvereinbarung (NDA) mit Kunden, Partnern und anderen geteilt werden.
- **Eingeschränkt**: Nur für eine genehmigte Gruppe von Mitarbeitern und Auftragnehmern zugänglich. Die Nutzung dieser Daten ist wahrscheinlich durch Gesetze, Vorschriften, eine NDA oder einen Unternehmens-MSA eingeschränkt.
- **Geschäftskritisch**: Nur für eine kleine Gruppe genehmigter Mitarbeiter und Auftragnehmer zugänglich. Für Dritte, denen Zugriff gewährt wird, können strenge vertragliche Bestimmungen gelten. Diese Daten sind fast immer durch Gesetze, Vorschriften, eine NDA oder einen Unternehmens-MSA eingeschränkt.

Weitere Informationen finden Sie unter [Verwalten von Datenbeschriftungen](https://help.tableau.com/current/server-linux/de-de/dm_labels_manage.htm).