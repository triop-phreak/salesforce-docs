---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 870cdcb1a38536f11e81a6b7f408363b07e7c6b3125411782940fe87ed581aee
title: Virtuelle Verbindungen migrieren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87da91e12262de81c378ed491118889d5cea6f004dda6369f2ca45a807139b55
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Virtuelle Verbindungen migrieren

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

Wenn Ihre Organisation auf virtuelle Verbindungen in Tableau Server angewiesen ist, müssen Sie diese migrieren, bevor Sie fortfahren. Wenn Sie keine virtuellen Verbindungen für Tableau Server konfiguriert haben, überspringen Sie dieses Verfahren.

Die Migration virtueller Verbindungen von Tableau Server zu Tableau Cloud ist ein manueller Prozess. Sie müssen die virtuelle Verbindung (oder die veröffentlichte Datenquelle und die virtuelle Verbindung) auf Ihrer Tableau Cloud-Site neu erstellen, die Datenquelle in jeder Arbeitsmappe durch die neue virtuelle Verbindung ersetzen und dann alle Berechnungsformeln aus der ursprünglichen Arbeitsmappen-Datenquelle in die aktualisierte kopieren/einfügen.

**Schritt 1: Erstellen Sie die virtuelle Verbindung neu und testen Sie sie in Tableau Cloud**

Siehe [Herstellen einer virtuellen Verbindung.](https://help.tableau.com/current/online/de-de/dm_vconn_create_conn.htm)

**Schritt 2: Erstellen Sie veröffentlichte Datenquellen neu, die mit der virtuellen Verbindung erstellt wurden**

Sie müssen alle veröffentlichten Datenquellen neu erstellen, die die virtuellen Verbindungen verwenden:

1. Befolgen Sie die Anweisungen unter [Verwenden einer virtuelle Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_use.htm).
2. [Erstellen Sie eine veröffentlichte Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm) in Tableau Cloud so, dass sie die ursprüngliche Serverdatenquelle genau widerspiegelt. Folgende Angaben müssen übereinstimmen:
    - Alle Felder der ursprünglichen Datenquelle müssen in der neuen Datenquelle vorhanden sein
    - Feldnamen: Groß- und Kleinschreibung muss ebenfalls übereinstimmen
    - Kennzahl und Dimension müssen vom Original auf die neuen Felder abgebildet werden
    - Standardfeldeinstellungen. Siehe [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm).
3. Notieren Sie sich, ob Tableau Bridge für die Datenquelle erforderlich ist.

**Schritt 3: Aktualisieren Sie Arbeitsmappen, um frühere Datenquellen zu ersetzen**

Führen Sie das folgende Verfahren in Tableau Desktop für jede Arbeitsmappe aus, die Sie zu Tableau Cloud migrieren möchten:

1. Melden Sie sich bei Tableau Server an, navigieren Sie zu der Arbeitsmappe, die Sie migrieren, und laden Sie dann die Arbeitsmappe herunter.
2. Wählen Sie innerhalb der Arbeitsmappe **Datei > Schließen**. Schließen Sie nicht Tableau Desktop.
3. Melden Sie sich von Tableau Server ab: **Server > Bei http://example angemeldet > Abmelden**. Sie erhalten eine Warnung zum Abmelden, während Sie mit Tableau Server verbunden sind. Klicken Sie auf **OK**.
4. Melden Sie sich bei Tableau Cloud an: **Server > Anmelden > Tableau Cloud.**
5. Wählen Sie auf dem Desktop-Startbildschirm die Arbeitsmappendatei aus, um sie erneut zu öffnen.
    
    Sie erhalten zwei Fehlermeldungen vom Stil _Aktion konnte nicht abgeschlossen werden_. Schließen Sie die Fehlermeldungen. Wenn das Arbeitsblatt geöffnet wird, wird eine Nachricht _Arbeitsblatt nicht verfügbar_ angezeigt. Bearbeiten Sie die Verbindung nicht im Hauptfenster.
6. Wenn Sie bereits eine neue veröffentlichte Datenquelle erstellt haben, fahren Sie mit Schritt 8 fort. Andernfalls aktualisieren Sie die Datenquelle, indem Sie zu **Daten > Neue Datenquelle** navigieren.
    
    - Navigieren Sie zu der neuen virtuellen Verbindung, die Sie für diese Arbeitsmappe erstellt haben, und klicken Sie dann auf **Verbinden**.
    - Öffnen Sie die ursprüngliche Tableau Server-Arbeitsmappe und kopieren Sie die Formeln. Fügen Sie die Formeln in die aktualisierte Cloud-Arbeitsmappe ein.
7. Erstellen Sie eine neue Datenquelle, die genau mit der vorherigen Datenquelle übereinstimmt. Die Feldnamen müssen genau übereinstimmen.
8. Ersetzen Sie die Datenquelle: Klicken Sie auf der Registerkarte "Daten" mit der rechten Maustaste auf die Datenquelle, die Sie gerade erstellt haben, und klicken Sie dann auf **Datenquelle ersetzen**. Geben Sie in **Datenquelle ersetzen** die richtige Quelle im Selektor **Ersatz** an und klicken Sie dann auf **OK**.
9. Klicken Sie mit der rechten Maustaste auf die alte Datenquelle und wählen Sie **Schließen**.
10. So veröffentlichen Sie die Datenquelle:
    - Wählen Sie separat zu Tableau Cloud **Veröffentlichen > Datenquelle > Datenquellenname** aus.
    - In die Arbeitsmappe eingebettet, wählen Sie **Veröffentlichen > Arbeitsmappe**.

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm)
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2.htm)
3. **Sie sind hier**: Virtuelle Verbindungen migrieren
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part3.htm#clou)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part4.htm)
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm)
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part6.htm)
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm)