---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06f2492bf503f0221b5ed7e63749031ada21bbae552b778ab3dcfd08146a1f7b
title: Speichern und Freigeben von Tableau Prep-Arbeiten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a21cdf15bc2e41b0cf556739b6b2148c6fc2970c77514361f3aeb57b30fed25e
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Zum Hauptinhalt springen](#main-content)

# Speichern und Freigeben Ihrer Arbeit

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Sie können Ihre Arbeit an einem beliebigen Punkt in Ihrem Schema manuell speichern oder Tableau dazu anweisen, wenn Sie Schemata im Internet erstellen oder bearbeiten.Beim Arbeiten mit Schemata im Internet gibt es einige Unterschiede.

Weitere Informationen zum Erstellen von Schemata im Internet finden Sie unter **Tableau Prep im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm)\-Hilfe.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><th>Tableau Prep Builder</th><th>Tableau Prep im Web</th></tr><tr><td><ul><li>Zeigen Sie eine Vorschau der Daten in Ihrem Schema in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> an.</li><li>Schließen Sie direkte Dateiverbindungen in Ihre Schemaeingabe ein, oder packen Sie Ihre Dateien, und veröffentlichen Sie das gepackte Schema auf Ihrem Server.</li><li>Geben Sie das Schema in einer Datei, einer veröffentlichten Datenquelle oder in einer Datenbank aus.</li></ul></td><td><ul><li>Erstellen Sie Schemata, und bearbeiten Sie sie im Internet.</li><li>Laden Sie Dateien für Ihre Schemaeingaben hoch und stellen Sie eine Verbindung zu einer Vielzahl von Datenquellen her.</li><li>Geben Sie das Schema in einer veröffentlichten Datenquelle oder in einer Datenbank aus.</li></ul></td></tr></tbody></table>

Um die Daten auf aktuellem Stand zu halten, können Sie Ihre Schemata aus Tableau Prep Builder heraus oder über die Befehlszeile manuell ausführen.Sie können in Tableau Server oder Tableau Cloud veröffentlichte Schemata auch manuell oder nach einem Zeitplan ausführen.Weitere Informationen zum Ausführen von Schemata finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#run_flows).

## Speichern eines Schemas

Speichern Sie Ihr Schema in Tableau Prep Builder manuell, um Ihre Arbeit zu sichern, bevor Sie zusätzliche Vorgänge durchführen.Ihr Schema wird im Tableau Prep-Schemadateiformat (.tfl) gespeichert.

Sie können auch Ihre lokalen Dateien (Excel-, Textdateien und Tableau-Extrakte) mit Ihrem Schema packen, um sie für andere Benutzer freizugeben. Dies ähnelt dem Packen einer Arbeitsmappe zur Freigabe in Tableau Desktop.Nur lokale Dateien können mit einem Schema gepackt werden.Daten aus Datenbankverbindungen werden beispielsweise nicht einbezogen.

Bei der Webdokumenterstellung werden lokale Dateien automatisch mit dem Schema gepackt.Direkte Dateiverbindungen werden noch nicht unterstützt.

Einstellungen bezüglich der Schemaleistung (z. B. Regeln für Abfrageoptimierung und Sortierung, die im Dialogfeld „Leistungseinstellungen“ konfiguriert wurden) werden in der Schemadefinitionsdatei (.tfl / .tflx) gespeichert.Weitere Informationen zu dieser Einstellung finden Sie unter [Optimieren der Schemaleistung](https://help.tableau.com/current/prep/de-de/prep_optimize_performance.htm).

Wenn Sie ein gepacktes Schema speichern, wird das Schema als gepackte Tableau-Schemadatei (.tflx) gespeichert.

- Wählen Sie zum manuellen Speichern Ihres Schemas im oberen Menü Datei > Speichern aus.
- Wenn Sie in Tableau Prep Builder Ihre Datendateien mit Ihrem Schema packen möchten, führen Sie im oberen Menü eine der folgenden Aktionen aus:
    - Wählen Sie Datei > Gepacktes Schema exportieren aus.
    - Wählen Sie Datei > Speichern unter aus.Wählen Sie dann im Dialogfeld Speichern unter im Dropdown-Menü Dateityp die Option Gepackte Tableau-Schemadateien aus.

### Automatisches Speichern von Schemata im Internet

Wenn Sie Schemata im Internet erstellen oder bearbeiten, wird Ihre Arbeit automatisch aller paar Sekunden als Entwurf gespeichert, sobald Sie eine Änderung am Schema vornehmen (Verbindung zu einer Datenquelle herstellen, einen Schritt hinzufügen usw.), sodass Ihre Arbeit nicht verloren geht.

Sie können Schemata nur auf dem Server speichern, bei dem Sie derzeit angemeldet sind.Sie können kein Entwurfsschema auf einem Server erstellen und versuchen, es auf einem anderen Server zu speichern oder zu veröffentlichen.Wenn Sie das Schema in einem anderen Projekt auf dem Server veröffentlichen möchten, verwenden Sie die Menüoption Datei > Veröffentlichen als, und wählen Sie dann das Projekt im Dialogfeld aus.

Entwurfsschemata können von Ihnen nur angezeigt werden, bis Sie sie veröffentlichen und allen Personen zur Verfügung stellen, die über Berechtigungen für den Zugriff auf das Projekt auf Ihrem Server verfügen.Schemata in einem Entwurfsstatus werden mit einem Emblem Entwurf markiert, sodass Sie Ihre momentan verarbeiteten Schemata leicht finden können.Wenn das Schema nie veröffentlicht wurde, wird neben dem Entwurfsemblem das Emblem Nie veröffentlicht angezeigt.

![Eine Tabelle mit Schemata nach Namen und Status, wie z. B. „Entwurf“ oder „Nie veröffentlicht“.](/tableau/current/de-de/prep/de-de/Img/prep_save_drafts.png)

Nachdem ein Schema veröffentlicht wurde und Sie das Schema bearbeitet und erneut veröffentlicht haben, wird eine neue Version erstellt.Im Dialogfeld Revisionsverlauf können Sie eine Liste der Schemaversionen anzeigen.Klicken Sie auf der Seite Erkunden auf das Menü ![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png)**Aktionen**, und wählen Sie Revisionsverlauf aus.

Weitere Informationen zum Verwalten des Revisionsverlaufs finden Sie unter [Arbeiten mit Inhaltsrevisionen](https://help.tableau.com/current/pro/desktop/de-de/qs_revision_history.htm) in der Tableau Desktop\-Hilfe.

**Hinweis**: Das automatische Speichern ist standardmäßig aktiviert.Administratoren können das automatische Speichern zwar für eine Site deaktivieren, dies wird jedoch nicht empfohlen.Verwenden Sie zum Deaktivieren der automatischen Speicherfunktion die Tableau Server REST API-Methode "Site aktualisieren", und legen Sie das Attribut `flowAutoSaveEnabled` auf "false" fest.Weitere Informationen finden Sie unter [Tableau Server-REST API-Site-Methoden: Site aktualisieren](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site).

### Automatische Dateiwiederherstellung

Standardmäßig speichert Tableau Prep Builder automatisch einen Entwurf aller geöffneten Schemata, wenn die Anwendung nicht mehr reagiert oder abstürzt.Entwurfsschemata werden im Unterordner Wiederhergestellte Schemata des Ordners Eigenes Tableau Prep-Repository gespeichert.Wenn Sie die Anwendung das nächste Mal öffnen, wird ein Dialogfeld mit einer Liste der wiederhergestellten Schemata angezeigt, aus denen Sie auswählen können.Sie können ein wiederhergestelltes Schema öffnen und dort fortfahren, wo Sie aufgehört haben, oder die wiederhergestellte Schemadatei löschen, wenn Sie sie nicht benötigen.

**Hinweis**: Solange sich Schemata im Ordner Wiederhergestellte Schemata befinden, wird dieses Dialogfeld bei jedem Öffnen der Anwendung angezeigt, bis der Ordner leer ist.

![Im Dateiwiederherstellungsdialog ist eine einzelne wiederhergestellte Datei mit dem Namen „Superstore“ zu sehen, die zuletzt am 7. August 2020 geändert wurde.](/tableau/current/de-de/prep/de-de/Img/prep_filerecovery.png)

Wenn Sie nicht möchten, dass diese Funktion aktiviert ist, können Sie es als Administrator während oder nach der Installation deaktivieren.Weitere Informationen zum Deaktivieren dieser Funktion finden Sie unter [Deaktivieren der Dateiwiederherstellung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) im Bereitstellungshandbuch für Tableau Desktop und Tableau Prep.

### Wiederherstellen gelöschter Schemata

_Wird in der Tableau Prep-Webdokumenterstellung in Tableau Cloud und Tableau Server ab Version 2025.3 unterstützt._

In der Webdokumenterstellung können Sie zuvor gelöschte Schemata aus dem Papierkorb zurückholen.Wenn der Papierkorb aktiviert ist, werden Schemata nicht dauerhaft gelöscht, sondern vorübergehend in den Papierkorb verschoben, wo Sie sie abrufen oder dauerhaft löschen können.Schemata, die sich im Entwurfsstatus befinden, werden weiterhin dauerhaft gelöscht.Weitere Informationen dazu finden Sie unter [Papierkorb](https://help.tableau.com/current/online/de-de/recycle_bin.htm).

**Hinweis**: In Tableau Prep Builder ist dieses Feature noch nicht verfügbar.

Um dieses Feature verwenden zu können, sind die folgenden Punkte erforderlich:

- **Berechtigungen**: Ihnen muss die Rolle „Site-Administrator“, „Serveradministrator“, „Creator“ oder „Explorer (kann veröffentlichen)“ zugewiesen sein.
- **Site-Einstellung**: Der Papierkorb ist für Ihre Site aktiviert.
- **Schemastatus**: Das Schema muss veröffentlicht sein.

Wie lange Schemata im Papierkorb aufbewahrt werden sollen, wird von Ihrem Administrator festgelegt.

#### Wiederherstellen eines Schemas

1. Erweitern Sie auf der Startseite den Seitenbereich, und wählen Sie dann Papierkorb aus.
2. Wählen Sie auf der Seite Papierkorb den Eintrag Schemata im Dropdown-Menü Inhaltstyp aus.
    
    ![Die Seite „Papierkorb“, mit dem ausgewählten Eintrag „Schemata“ im Dropdown-Menü.](/tableau/current/de-de/prep/de-de/Img/prep_recycle_bin_content_type.png)
3. Wählen Sie für das Schema, das Sie wiederherstellen möchten, das Menü Weitere Aktionen aus, und klicken Sie dann auf Wiederherstellen.
    
    ![Die Seite „Papierkorb“ mit dem Menü „Weitere Aktionen“ für das Schema, mit dem ein gelöschtes Schemas wiederhergestellt werden kann.](/tableau/current/de-de/prep/de-de/Img/prep_recycle_bin_restore_menu.png)
4. Wählen Sie als Wiederherstellungsort ein Projekt aus.
    
    ![Das Dialogfeld „Wiederherstellen“, in dem Sie ein Projekt auswählen, in dem das gelöschte Schema aus dem Papierkorb wiederhergestellt werden soll.](/tableau/current/de-de/prep/de-de/Img/prep_recycle_bin_restore_dialog.png)
5. Wählen Sie Wiederherstellen aus.

## Anzeigen der Schemaausgabe in Tableau Desktop

**Hinweis**: Diese Option ist im Internet nicht verfügbar.

Beim Bereinigen von Daten ist es mitunter ratsam, den Fortschritt zu prüfen, indem Sie sie in Tableau Desktop anzeigen.Wenn Ihr Schema in Tableau Desktop geöffnet wird, erstellt Tableau Prep Builder eine permanente .hyper-Tableau-Datei und eine Tableau-Datenquellendatei (.tds).Diese Dateien werden in Ihrem Tableau-Repository in der Datei Datasources gespeichert, sodass Sie jederzeit mit Ihren Daten experimentieren können.

Beim Öffnen des Schemas in Tableau Desktop können Sie die Datenstichprobe, mit der Sie in Ihrem Schema arbeiten, einschließlich der angewandten Vorgänge, bis zu dem von Ihnen ausgewählten Schritt anzeigen.

**Hinweis**: Während Sie mit Ihren Daten experimentieren können, zeigt Tableau nur ein Beispiel für Ihre Daten an, und Sie können die Arbeitsmappe nicht als Arbeitsmappenpaket (.twbx) speichern.Wenn Sie bereit sind, mit Ihren Daten in Tableau zu arbeiten, erstellen Sie einen Ausgabeschritt in Ihrem Schema und speichern Sie die Ausgabe in einer Datei oder als veröffentlichte Datenquelle. Stellen Sie dann eine Verbindung mit der vollständigen Datenquelle in Tableau her.

Wenn Sie Ihre Stichprobe in Tableau Desktop anzeigen möchten, gehen Sie wie folgt vor:

1. Klicken Sie mit der rechten Maustaste auf den Schritt, in dem Ihre Daten angezeigt werden sollen, und wählen Sie im Kontextmenü die Option Vorschau in Tableau Desktop aus.
    
    ![Ein Datenflussdiagramm mit ausgewählter Option „Vorschau in Tableau Desktop“.](/tableau/current/de-de/prep/de-de/Img/prep_preview_in_desktop.png)
2. Tableau Desktop wird auf der Registerkarte Blatt geöffnet.

## Erstellen von Datenextraktdateien und veröffentlichten Datenquellen

Führen Sie Ihr Schema aus, um die Schemaausgabe zu erstellen.Beim Ausführen des Schemas werden die von Ihnen vorgenommenen Änderungen auf den gesamten Datensatz angewendet.Die Ausführung des Schemas führt zur Erstellung einer Tableau Data Source- (.tds) und einer Tableau Data Extract-Datei (.hyper).

**Hinweis**: Schemata, die räumliche Daten enthalten, können nur in .hyper-Dateien oder als veröffentlichte Datenquelle ausgegeben werden.Andere Ausgabetypen werden derzeit nicht unterstützt.Weitere Informationen zur Verwendung von räumlichen Daten finden Sie unter [Erstellen von räumlichen Berechnungen und Verknüpfungen](https://help.tableau.com/current/prep/de-de/prep_spatial_calculations_and_joins.htm).

#### Tableau Prep Builder

Sie können aus Ihrer Schemaausgabe eine Extraktdatei erstellen, um sie in Tableau Desktop zu verwenden oder um Ihre Daten für Dritte freizugeben.Extraktdateien können in den folgenden Formaten erstellt werden:

- Hyper-Extrakt (.hyper): Dies ist der neueste Tableau-Extraktdateityp.
- Durch Komma getrennte Werte (.csv): Speichern Sie den Extrakt in einer CSV-Datei, um Ihre Daten für Dritte freizugeben.Die Kodierung der exportierten CSV-Datei lautet UTF-8 mit BOM.
- Microsoft Excel (.xlsx): Eine Microsoft Excel-Tabelle.

#### Tableau Prep Builder und im Internet

Veröffentlichen Sie Ihre Schemaausgabe als veröffentlichte Datenquelle oder als Ausgabe in eine Datenbank.

- Speichern Sie Ihre Schemaausgabe als Datenquelle auf Tableau Server oder Tableau Cloud, um Ihre Daten freizugeben und zentralisierten Zugriff auf die Daten bereitzustellen, die Sie bereinigt, strukturiert und kombiniert haben.
- Speichern Sie Ihre Schemaausgabe in einer Datenbank, um die Tabellendaten mit Ihren bereinigten, aufbereiteten Schemadaten zu erstellen, zu ersetzen oder zu ergänzen.Weitere Informationen finden Sie unter [Speichern von Schema-Ausgabedaten in externen Datenbanken](#write_to_DB).

Verwenden Sie beim Ausführen Ihres Schemas die inkrementelle Aktualisierung, um Zeit und Ressourcen zu sparen, indem Sie nur neue Daten anstelle Ihres vollständigen Datensatzes aktualisieren.Informationen zum Konfigurieren und Ausführen des Schemas mithilfe der inkrementellen Aktualisierung finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).

Wenn Sie Schemaleistungseinstellungen (wie z. B. die im Dialogfeld „Leistungseinstellungen“ konfigurierten Regeln für Abfrageoptimierung und Sortierung) aktiviert haben, steuern die gespeicherten Abfrageleistungseinstellungen, wenn Schemas in Tableau Server für geplante Schemaausführungen veröffentlicht werden, die Batch-Ausführung in der Engine der Hintergrundprozesskomponente – genauso wie beim interaktiven Erstellen in Tableau Prep Builder.Weitere Informationen finden Sie unter [Optimieren der Schemaleistung](https://help.tableau.com/current/prep/de-de/prep_optimize_performance.htm).

**Hinweis**: Zum Veröffentlichen der Tableau Prep Builder-Ausgabe in Tableau Server muss die REST API von Tableau Server aktiviert sein.Weitere Informationen finden Sie in der Tableau Rest API-Hilfe unter [REST API-Anforderungen](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_requ.htm).Wenn Sie eine Veröffentlichung auf einem Server mit Secure Socket Layer (SSL)-Verschlüsselungszertifikaten durchführen möchten, sind auf dem Computer, auf dem Tableau Prep Builder ausgeführt wird, zusätzliche Konfigurationsschritte nötig.Weitere Informationen finden Sie unter [Vor der Installation](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_intro.htm) im Tableau Desktop\- und Tableau Prep Builder-Bereitstellungshandbuch.

#### Einbeziehen von Parametern in Ihre Schemaausgabe

_Unterstützt in Tableau Prep Builder und im Internet ab Version 2021.4_

Binden Sie Parameterwerte in die Dateinamen, Pfade, Tabellennamen oder benutzerdefinierten SQL-Skripte (ab Version 2022.1.1) Ihrer Schemaausgabe ein, um Ihre Schemata für verschiedene Datensätze einfach auszuführen.Weitere Informationen finden Sie unter [Erstellen und Verwenden von Parametern in Schemata](https://help.tableau.com/current/prep/de-de/prep_parameters.htm).

### Erstellen eines Extrakts für eine Datei

**Hinweis**: Diese Ausgabeoption ist beim Erstellen oder Bearbeiten von Schemata im Internet nicht verfügbar.

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), und wählen Sie Ausgabe hinzufügen aus.
    
    Wenn Sie das Schema zuvor ausgeführt haben, klicken Sie im Ausgabeschritt auf die Schaltfläche zum Ausführen des Schemas ![Die Schaltfläche „Schema ausführen“ wird als nach rechts zeigender Pfeil angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_run_flow.png).Dadurch wird das Schema ausgeführt und die Ausgabe aktualisiert.
    
    Der Bereich Ausgabe mit einem Snapshot Ihrer Daten wird geöffnet.
    
    ![Ausgabebereich von Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_outputpane.png)
2. Wählen Sie im linken Bereich in der Dropdown-Liste Ausgabe speichern in die Option Datei aus.Wählen Sie in vorherigen Versionen die Option In Datei speichern aus.
3. Klicken Sie auf die Schaltfläche Durchsuchen. Geben Sie dann im Dialogfeld Extrakt speichern unter einen Namen für die Datei ein, und klicken Sie auf Übernehmen.
4. Wählen Sie im Feld Ausgabetyp aus den folgenden Ausgabetypen aus:
    - Tableau Data Extract (.hyper)
    - Durch Komma getrennte Werte (.csv)
    
    **Hinweis**: Ab Version 2026.3 können Sie, wenn die Ausgabe in eine CSV-Datei erfolgt, ein Feldtrennzeichen (z. B. Komma, senkrechter Strich oder unterbrochener Strich) mit einschließen.Wenn Sie diese Ausgabe als Eingabe für ein anderes Schema verwenden, wird Tableau Prep das Feldtrennzeichen beim Einlesen der Datenquelle automatisch erkennen.
5. (Tableau Prep Builder) Zeigen Sie im Bereich Schreiboptionen die Standardschreiboption an, um die neuen Daten in Dateien zu schreiben und bei Bedarf Änderungen vorzunehmen.Weitere Informationen finden Sie unter [Konfigurieren von Schreiboptionen](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Tabelle erstellen: Über diese Option erstellen Sie eine neue Tabelle oder ersetzen die vorhandene Tabelle durch die neue Ausgabe.
    - An Tabelle anhängen: Mit dieser Option werden die neuen Daten zu der vorhandenen Tabelle hinzugefügt.Wenn die Tabelle noch nicht vorhanden ist, wird eine neue Tabelle erstellt, und in nachfolgenden Durchläufen werden neue Zeilen zu dieser Tabelle hinzugefügt.
        
        **Hinweis**: An Tabelle anhängen wird für Ausgabedateien vom Typ CSV nicht unterstützt.Weitere Informationen zu unterstützten Aktualisierungskombinationen finden Sie unter [Optionen zur Schemaaktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm#refresh-options).
6. Klicken Sie auf Schema ausführen, um das Schema auszuführen und die Extraktdatei zu generieren.

### Erstellen eines Extraktes in ein Microsoft Excel-Arbeitsblatt

_Wird in Tableau Prep Builder Version 2021.1.2 und höher unterstützt.Diese Ausgabeoption ist nicht verfügbar, wenn Schemata im Web erstellt oder bearbeitet werden oder wenn Ausgaben für Schemata erstellt werden, die räumliche Daten enthalten._

Wenn Sie Schemadaten in einem Microsoft Excel-Arbeitsblatt ausgeben, können Sie ein neues Arbeitsblatt erstellen oder Daten in einem vorhandenen Arbeitsblatt anfügen oder ersetzen.Es gelten folgende Bedingungen:

- Es werden nur .xlsx-Dateiformate von Microsoft Excel unterstützt.
- Die Arbeitsblattzeilen beginnen bei Zelle A1.
- Beim Anfügen oder Ersetzen von Daten wird davon ausgegangen, dass es sich bei der ersten Zeile um eine Kopfzeile handelt.
- Kopfzeilennamen werden beim Erstellen eines neuen Arbeitsblatts hinzugefügt, aber nicht beim Hinzufügen von Daten zu einem vorhandenen Arbeitsblatt.
- Formatierungen oder Formeln in vorhandenen Arbeitsblättern werden nicht auf die Schemaausgabe angewendet.
- Das Schreiben in benannte Tabellen oder Bereiche wird derzeit nicht unterstützt.
- Die inkrementelle Aktualisierung wird derzeit nicht unterstützt.

**Ausgeben von Schemadaten in einer Microsoft Excel-Arbeitsblattdatei**

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), und wählen Sie Ausgabe hinzufügen aus.
    
    Wenn Sie das Schema zuvor ausgeführt haben, klicken Sie im Ausgabeschritt auf die Schaltfläche zum Ausführen des Schemas ![Die Schaltfläche „Schema ausführen“ wird als nach rechts zeigender Pfeil angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_run_flow.png).Dadurch wird das Schema ausgeführt und die Ausgabe aktualisiert.
    
    Der Bereich Ausgabe mit einem Snapshot Ihrer Daten wird geöffnet.
    
    ![Ausgeben von Schemadaten in einer Microsoft Excel-Arbeitsblattdatei](/tableau/current/de-de/prep/de-de/Img/prep_write_to_excel3.png)
2. Wählen Sie im linken Bereich in der Dropdown-Liste Ausgabe speichern in die Option Datei aus.
3. Klicken Sie auf die Schaltfläche Durchsuchen. Geben Sie dann im Dialogfeld Extrakt speichern unter einen Namen für die Datei ein oder wählen Sie einen aus, und klicken Sie auf Übernehmen.
4. Wählen Sie im Feld Ausgabetyp Microsoft Excel (.xlsx) aus.
    
    ![Ausgeben von Schemadaten in einer Microsoft Excel-Arbeitsblattdatei](/tableau/current/de-de/prep/de-de/Img/prep_write_to_excel4.png)
5. Wählen Sie im Feld Arbeitsblatt das Arbeitsblatt aus, in das Sie Ihre Ergebnisse schreiben möchten, oder geben Sie stattdessen einen neuen Namen in das Feld ein. Klicken Sie dann auf Neue Tabelle erstellen.
6. Wählen Sie im Abschnitt Schreiboptionen eine der folgenden Optionen aus:
    - Tabelle erstellen: Erstellt das Arbeitsblatt mit Ihren Schemadaten oder legt es neu an (falls die Datei bereits existiert).
    - An Tabelle anhängen: Fügt einem vorhandenen Arbeitsblatt neue Zeilen hinzu.Wenn das Arbeitsblatt nicht vorhanden ist, wird eines erstellt. Nachfolgende Schemaausführungen fügen diesem Arbeitsblatt Zeilen hinzu.
    - Daten ersetzen: Ersetzt alle vorhandenen Daten außer der ersten Zeile in einem vorhandenen Arbeitsblatt durch die Schemadaten.
        
        In einem Feldvergleich sehen Sie die Felder in Ihrem Schema, die mit den Feldern in Ihrem Arbeitsblatt übereinstimmen, sofern es bereits vorhanden ist.Wenn das Arbeitsblatt neu ist, wird eine One-to-one-Feldübereinstimmung angezeigt.Alle nicht übereinstimmenden Felder werden ignoriert.
        
        ![Ausgeben von Schemadaten in einer Microsoft Excel-Arbeitsblattdatei](/tableau/current/de-de/prep/de-de/Img/prep_write_to_Excel2.png)
7. Klicken Sie auf Schema ausführen, um das Schema auszuführen und die Microsoft Excel-Extraktdatei zu generieren.

### Erstellen einer veröffentlichten Datenquelle

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), und wählen Sie Ausgabe hinzufügen aus.
    
    **Hinweis**: Tableau Prep Builder aktualisiert zuvor veröffentlichte Datenquellen und pflegt jegliche Datenmodellierung (z. B. berechnete Felder, Zahlenformatierung usw.), die ggf. in der Datenquelle enthalten ist.Wenn die Datenquelle nicht aktualisiert werden kann, wird stattdessen die Datenquelle einschließlich der Datenmodellierung ersetzt.
2. Der Bereich „Ausgabe“ mit einem Snapshot Ihrer Daten wird geöffnet.
    
    ![Das Feld „Ausgabe speichern unter“ ist auf „Veröffentlichte Datenquelle“ festgelegt.Es wird eine Datentabelle angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_publishasdatasource2.png)
3. Wählen Sie in der Dropdown-Liste Ausgabe speichern in den Eintrag Veröffentlichte Datenquelle aus (in vorherigen Versionen Als Datenquelle veröffentlichen).Füllen Sie die folgenden Felder aus:
    - Server (nur Tableau Prep Builder): Wählen Sie den Server aus, auf dem die Datenquelle und der Datenextrakt veröffentlicht werden sollen.Wenn Sie bei keinem Server angemeldet sind, werden Sie zur Anmeldung aufgefordert.
        
        **Hinweis**: Seit Tableau Prep Builder\-Version 2020.1.4 merkt sich Tableau Prep Builder beim Schließen der Anwendung Ihren Servernamen und die Anmeldeinformationen, nachdem Sie sich bei Ihrem Server angemeldet haben.Wenn Sie die Anwendung das nächste Mal öffnen, sind Sie bereits bei Ihrem Server angemeldet.
        
        Auf einem Mac werden Sie möglicherweise zur Bereitstellung des Zugriffs auf Ihren Mac-Keychain aufgefordert, damit Tableau Prep Builder die SSL-Zertifikate sicher verwenden kann, um eine Verbindung zu Ihrer Tableau Server- oder Tableau Cloud-Umgebung herzustellen.
        
        Wenn Sie die Ausgabe über Tableau Cloud vornehmen, geben Sie den Pod an, auf dem Ihre Website in der "serverUrl" gehostet ist.Zum Beispiel „https://eu-west-1a.online.tableau.com“ nicht „https://online.tableau.com“.
    - Projekt: Wählen Sie das Projekt aus, für das Sie die Datenquelle und den Datenextrakt laden möchten.
    - Name: Geben Sie einen Dateinamen ein.
    - Beschreibung: Geben Sie eine Beschreibung für die Datenquelle ein.
4. (Tableau Prep Builder) Zeigen Sie im Bereich Schreiboptionen die Standardschreiboption an, um die neuen Daten in Dateien zu schreiben und bei Bedarf Änderungen vorzunehmen.Weitere Informationen finden Sie unter [Konfigurieren von Schreiboptionen](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm#flow-writeoptions).
    - Tabelle erstellen: Über diese Option erstellen Sie eine neue Tabelle oder ersetzen die vorhandene Tabelle durch die neue Ausgabe.
    - An Tabelle anhängen: Mit dieser Option werden die neuen Daten zu der vorhandenen Tabelle hinzugefügt.Wenn die Tabelle noch nicht vorhanden ist, wird eine neue Tabelle erstellt, und in nachfolgenden Durchläufen werden neue Zeilen zu dieser Tabelle hinzugefügt.
5. Klicken Sie auf Schema ausführen, um das Schema auszuführen und die Datenquelle zu veröffentlichen.

## Speichern von Schema-Ausgabedaten in externen Datenbanken

_Diese Ausgabeoption ist nicht verfügbar, wenn Ausgaben für Schemata erstellt werden, die räumliche Daten enthalten._

> [!IMPORTANT]
> 
> **Wichtig**: Mit diesem Feature können Sie Daten in einer externen Datenbank dauerhaft löschen und ersetzen.Stellen Sie sicher, dass Sie über Berechtigungen zum Schreiben in die Datenbank verfügen.  
> Um Datenverlust zu verhindern, können Sie die Option Benutzerdefinierte SQL verwenden, um eine Kopie der Tabellendaten zu erstellen und diese auszuführen, bevor Sie die Schemadaten in die Tabelle schreiben.

Sie können eine Verbindung mit Daten über jeden Connector herstellen, der Tableau Prep Builder oder das Internet unterstützt, und Daten an eine externe Datenbank ausgeben.Auf diese Weise können Sie Daten in Ihrer Datenbank mit aufbereiteten, vorbereiteten Daten aus Ihrem Schema bei jedem Ausführen des Schemas hinzufügen oder aktualisieren.Dieses Feature ist sowohl für die inkrementelle als auch für die vollständige Aktualisierung verfügbar, sofern nichts anderes erwähnt wird.Weitere Informationen zum Konfigurieren der inkrementellen Aktualisierung finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).

Wenn Sie die Schemaausgabe in einer externen Datenbank speichern, führt Tableau Prep die folgenden Schritte aus:

1. Generieren der Zeilen und Ausführen aller SQL-Befehle für die Datenbank.
2. Schreiben der Daten in eine temporäre Tabelle (oder einen Staging-Bereich bei Ausgabe an Snowflake) in die Ausgabedatenbank.
3. Wenn der Vorgang erfolgreich durchgeführt wird, werden die Daten aus der temporären Tabelle (oder Ihrem Staging-Bereich für Snowflake) in die Zieltabelle verschoben.
4. Ausführen aller SQL-Befehle, die Sie ausführen möchten, nachdem die Daten in die Datenbank geschrieben wurden.

Wenn das SQL-Skript fehlschlägt, schlägt das Schema fehl.Ihre Daten werden jedoch weiterhin in Ihre Datenbanktabellen geladen.Sie können versuchen, das Schema erneut auszuführen, oder Ihr SQL-Skript manuell in der Datenbank ausführen, um es anzuwenden.

### Ausgabeoptionen

Sie können beim Schreiben von Daten in eine Datenbank die folgenden Optionen auswählen.Wenn die Tabelle noch nicht vorhanden ist, wird sie beim ersten Ausführen des Schemas erstellt.

- An Tabelle anhängen: Mit dieser Option werden Daten zu einer vorhandenen Tabelle hinzugefügt.Wenn die Tabelle nicht vorhanden ist, wird sie beim ersten Ausführen des Schemas erstellt. Dieser Tabelle werden bei jeder nachfolgenden Schema-Ausführung Daten hinzugefügt.
- Tabelle erstellen: Mit dieser Option wird eine neue Tabelle mit den Daten aus Ihrem Schema erstellt.Wenn die Tabelle bereits vorhanden ist, werden die Tabelle und alle vorhandenen Datenstrukturen oder Eigenschaften, die für die Tabelle definiert wurden, gelöscht und durch eine neue Tabelle mit der Schemadatenstruktur ersetzt.Alle Felder, die im Schema vorhanden sind, werden der neuen Datenbanktabelle hinzugefügt.
- Daten ersetzen: Mit dieser Option werden die Daten in Ihrer vorhandenen Tabelle gelöscht und durch die Daten in Ihrem Schema ersetzt. Die Struktur und die Eigenschaften der Datenbanktabelle werden jedoch beibehalten.Wenn die Tabelle nicht vorhanden ist, wird sie beim ersten Ausführen des Schemas erstellt, und die Tabellendaten werden bei jeder nachfolgenden Schema-Ausführung ersetzt.

### Zusätzliche Optionen

Zusätzlich zu den Schreiboptionen können Sie auch benutzerdefinierte SQL-Skripts einschließen oder Ihrer Datenbank neue Tabellen hinzufügen.

- **Benutzerdefinierte SQL-Skripte**: Geben Sie Ihre benutzerdefinierte SQL ein und wählen Sie, ob Ihr Skript vor, nach oder sowohl vor als auch nach dem Schreiben der Daten in die Datenbanktabellen ausgeführt werden soll.Sie können diese Skripte verwenden, um eine Kopie Ihrer Datenbanktabelle zu erstellen, bevor die Schemadaten in die Tabelle geschrieben werden, um einen Index hinzuzufügen, um andere Tabelleneigenschaften hinzuzufügen und so weiter.
    
    **Hinweis**: Seit Version 2022.1.1 können Sie auch Parameter in Ihre SQL-Skripte einfügen.Weitere Informationen finden Sie unter [Anwenden von Benutzerparametern auf Ausgabeschritte](https://help.tableau.com/current/prep/de-de/prep_parameters.htm#output_parameters).
- **Neue Tabelle hinzufügen**: Fügen Sie der Datenbank eine neue Tabelle mit einem eindeutigen Namen hinzu, anstatt eine Tabelle aus der vorhandenen Tabellenliste auszuwählen.Wenn Sie ein anderes Schema als das Standardschema (Microsoft SQL Server und PostgreSQL) anwenden möchten, können Sie es mithilfe der Syntax `[schema name].[table name]` angeben.

### Unterstützte Datenbanken und Datenbankanforderungen

Tableau Prep unterstützt das Schreiben von Schemadaten in Tabellen in einer ausgewählten Anzahl Datenbanken.Schemata, die nach einem Zeitplan in Tableau Cloud ausgeführt werden, können nur dann in diese Datenbanken schreiben, wenn sie in der Cloud gehostet werden.

Wenn Sie eine Verbindung zu lokalen Datenquellen herstellen, können Sie seit Version 2025.1 einen Tableau Bridge-Client verwenden, um eine Verbindung zu Ihren Daten in Tableau Cloud herzustellen und diese zu aktualisieren.Dies erfordert einen Tableau Bridge-Client, der in einem Bridge-Client-Pool konfiguriert ist, wobei die Domäne der Zulassungsliste für Privatnetzwerke hinzugefügt worden ist.Stellen Sie in Tableau Prep Builder und im Web beim Herstellen einer Verbindung mit Ihrer Datenquelle sicher, dass die Server-URL mit der Domäne im Bridge-Pool übereinstimmt.Weitere Informationen finden Sie unter „Datenbanken“ im Tableau Cloud-Abschnitt in [Veröffentlichen eines Schemas aus Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Einige Datenbanken weisen Dateneinschränkungen oder -anforderungen auf.Tableau Prep kann auch einige Einschränkungen festlegen, um die Spitzenleistung beim Schreiben von Daten in die unterstützten Datenbanken beizubehalten.In der folgenden Tabelle sind die Datenbanken aufgeführt, in denen Sie Ihre Schemadaten speichern können, sowie alle Datenbankeinschränkungen oder -anforderungen.Daten, die diese Anforderungen nicht erfüllen, können beim Ausführen des Schemas zu Fehlern führen.

**Hinweis:** Das Festlegen von Zeichenbeschränkungen für Ihre Felder wird noch nicht unterstützt.Sie können jedoch die Tabellen in Ihrer Datenbank erstellen, die Zeichenbeschränkungen enthalten, und dann die Option Daten ersetzen verwenden, um Ihre Daten zu ersetzen, aber die Struktur der Tabelle in Ihrer Datenbank beizubehalten.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Datenbank</th><th>Anforderungen oder Einschränkungen</th></tr><tr><td>Amazon Redshift</td><td><ul><li>Kollatierungssequenzen werden nicht unterstützt.Weitere Informationen finden Sie in der <a href="https://docs.aws.amazon.com/redshift/index.html" target="_blank">Amazon Redshift</a>-Dokumentation.</li><li>Feldnamen werden in ein Format nur mit Kleinbuchstaben konvertiert.</li><li>Für Textfeldwerte können bis zu 8192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr><tr><td>Amazon S3 (nur Ausgabe)</td><td>Siehe <a href="#AmazonS3" class="xref">Speichern von Schema-Ausgabedaten in Amazon&nbsp;S3</a></td></tr><tr><td>Databricks</td><td><ul><li><p>Für Tableau Prep Builder oder Tableau Server ist der Databricks-ODBC-Treiber der Version&nbsp;2.8.2 (oder höher) erforderlich.Erforderliche Treiber werden in Tableau Cloud-Umgebungen automatisch bereitgestellt.</p></li><li><p>Wird in Tableau Cloud oder beim Veröffentlichen in Tableau Cloud (ab Version&nbsp;2025.3) unterstützt.</p></li><li><p>Der Tabellenname darf nicht länger als 255 Zeichen sein und keines der folgenden Zeichen enthalten:</p><ul><li><p>Punkt (.)</p></li><li><p>Leerzeichen ( )</p></li><li><p>Schrägstrich (/)</p></li><li><p>Alle ASCII-Steuerzeichen (00–1F hexadezimal)</p></li><li><p>Das DELETE-Zeichen (7F hexadezimal)</p></li><li><p>Semikolon (;)</p></li></ul></li><li><p>Unterstützt nur die Schreiboptionen <span class="uicontrol">Create</span> (Erstellen) und <span class="uicontrol">Replace</span> (Ersetzen).<span class="uicontrol">Append</span> (Anfügen) wird derzeit nicht unterstützt.</p></li><li><p>Unterstützt nur <span class="uicontrol">vollständige</span> Aktualisierung.Inkrementelle Aktualisierung wird nicht unterstützt.</p></li></ul></td></tr><tr><td>Google BigQuery</td><td><ul><li><p>Tableau kann bis zu 2&nbsp;GB als Ausgabe in die Tabelle schreiben.</p></li></ul></td></tr><tr><td>Microsoft SQL Server</td><td><ul><li>Für Textfeldwerte können bis zu 3072 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li><li>(Ab Version:&nbsp;2022.3.1) In Tableau Server veröffentlichte Schemaausgaben erhalten Schreibzugriff auf eine Microsoft SQL&nbsp;Server-Datenbank mit „Ausführen als“-Anmeldeinformationen.Siehe <code>maestro.output.write_to_mssql_using_runas</code> in <a href="https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm">tsm configuration set-Optionen</a>.</li></ul></td></tr><tr><td>MySQL</td><td><ul><li>Für Textfeldwerte können bis zu 8192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr><tr><td>Oracle</td><td><ul><li>Feld- und Tabellennamen dürfen nicht länger als 30 Zeichen sein.</li><li>Für Textfeldwerte können bis zu 1000 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li><li>Sonderzeichen in Feldnamen können Fehler verursachen.</li></ul></td></tr><tr><td>Pivotal Greenplum Database</td><td><ul><li>Für Textfeldwerte können bis zu 8.192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr><tr><td>PostgreSQL</td><td><ul><li>Für Textfeldwerte können bis zu 8192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr><tr><td>SAP HANA</td><td><ul><li>Für Textfeldwerte können bis zu 8192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr><tr><td>Snowflake</td><td><ul><li>Für Textfeldwerte können bis zu 8192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li><li><p>Für Warehouse-Optionen muss "Automatische Wiederaufnahme" festgelegt werden, damit Tableau Prep Daten in das Datenbank-Warehouse schreiben kann.Weitere Informationen finden Sie unter <a href="https://docs.snowflake.com/en/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">Automatisches Aussetzen und automatische Wiederaufnahme</a> in der Snowflake-Dokumentation.</p></li></ul></td></tr><tr><td>Teradata</td><td><ul><li>Für Textfeldwerte können bis zu 1000 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr><tr><td>Vertica</td><td><ul><li>Für Textfeldwerte können bis zu 8.192 Zeichen geschrieben werden.Längere Werte werden abgeschnitten.</li></ul></td></tr></tbody></table>

### Speichern von Schemadaten in einer Datenbank

**Hinweis**: Sie können Ihre Anmeldeinformationen für die Datenbank einbetten, wenn Sie das Schema veröffentlichen.Weitere Informationen zum Einbetten von Anmeldeinformationen finden Sie im Abschnitt **Datenbanken** in [Veröffentlichen eines Schemas in Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#Publish).

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), und wählen Sie Ausgabe hinzufügen aus.
2. Wählen Sie in der Dropdown-Liste Ausgabe speichern in die Option Datenbank und Cloud-Speicher aus.
3. Geben Sie auf der Registerkarte Einstellungen die folgenden Informationen ein:
    - Wählen Sie in der Dropdown-Liste Verbindung den Datenbank-Connector aus, in den Sie Ihre Schema-Ausgabe schreiben möchten.Es werden nur unterstützte Connectors angezeigt.Dabei kann es sich um denselben Connector handeln, den Sie für die Schema-Eingabe verwendet haben, oder um einen anderen.Wenn Sie einen anderen Connector auswählen, werden Sie zur Anmeldung aufgefordert.
        
        > [!IMPORTANT]
        > 
        > **Wichtig**: Stellen Sie sicher, dass Sie über Schreibberechtigungen für die ausgewählte Datenbank verfügen.Andernfalls verarbeitet das Schema die Daten möglicherweise nur teilweise.
        
        ![Speichern von Schemadaten in einer Datenbank.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb1_254.png)
    - Wählen Sie in der Dropdown-Liste Datenbank die Datenbank aus, in der Sie Ihre Schema-Ausgabedaten speichern möchten.Schemata oder Datenbanken müssen mindestens eine Tabelle enthalten, damit sie in der Dropdown-Liste aufgeführt werden.
    - Wählen Sie in der Dropdown-Liste Tabelle die Tabelle aus, in der Sie Ihre Schema-Ausgabedaten speichern möchten.Abhängig von der ausgewählten Schreiboption wird eine neue Tabelle erstellt. Die Schemadaten ersetzen dabei alle vorhandenen Daten in der Tabelle oder Schemadaten werden der vorhandenen Tabelle hinzugefügt.
        
        Um eine neue Tabelle in der Datenbank zu erstellen, geben Sie stattdessen einen eindeutigen Tabellennamen in das Feld ein, und klicken Sie dann auf Neue Tabelle erstellen.Beim ersten Ausführen des Schemas wird die Tabelle in der Datenbank unabhängig von der ausgewählten Schreiboption mit demselben Schema wie das entsprechende Schema erstellt.
        
        ![Dialogfeld „Ausgabe speichern in“.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb3.png)
4. Im Ausgabebereich wird ein Snapshot Ihrer Daten angezeigt.In einem Feldvergleich sehen Sie die Felder in Ihrem Schema, die mit den Feldern in Ihrer Tabelle übereinstimmen, sofern die Tabelle bereits vorhanden ist.Wenn die Tabelle neu ist, wird eine One-to-one-Feldübereinstimmung angezeigt.
    
    ![Speichern von Schemadaten in einer Datenbank.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb1.png)
    
    Wenn Felder nicht übereinstimmen, werden entsprechende Fehler in einer Statusnotiz angezeigt.
    
    - **Keine Übereinstimmung: Feld wird ignoriert**: Felder sind im Schema vorhanden, aber nicht in der Datenbank.Das Feld wird der Datenbanktabelle nur hinzugefügt, wenn Sie die Schreiboption Tabelle erstellen auswählen und eine vollständige Aktualisierung durchführen.Anschließend werden die Schemafelder der Datenbanktabelle hinzugefügt. Sie verwenden das Schema der Schema-Ausgabe.
    - **Keine Übereinstimmung: Feld enthält Nullwerte**: Felder sind in der Datenbank vorhanden, aber nicht im Schema.Das Schema übergibt einen Nullwert an die Datenbanktabelle für das Feld.Wenn das Feld im Schema vorhanden ist, aber aufgrund eines unterschiedlichen Feldnamens nicht übereinstimmt, können Sie zu einem entsprechenden Bereinigungsschritt navigieren und den Feldnamen bearbeiten, damit dieser dem Datenbankfeldnamen entspricht.Weitere Informationen zum Bearbeiten von Feldnamen finden Sie unter [Anwenden von Bereinigungsvorgängen](https://help.tableau.com/current/prep/de-de/prep_clean.htm#clean_list).
    - **Fehler: Felddatentypen stimmen nicht überein**: Der Datentyp, der einem Feld sowohl im Schema als auch in der Datenbanktabelle zugewiesen ist, in die Sie Ihre Ausgabe schreiben, muss derselbe sein, andernfalls schlägt das Schema fehl.Sie können zu einem entsprechenden Bereinigungsschritt navigieren und den Felddatentyp bearbeiten, wenn nötig.Weitere Informationen zum Ändern von Datentypen finden Sie unter [Überprüfen der Ihren Daten zugeordneten Datentypen](https://help.tableau.com/current/prep/de-de/prep_explore.htm#reviewdatatypes).
5. Wählen Sie eine Schreiboption aus.Sie können eine andere Option für die vollständige und die inkrementelle Aktualisierung auswählen. Diese Option wird dann beim Auswählen einer Schema-Ausführungsmethode angewendet.Weitere Informationen zum Ausführen eines Schemas mithilfe der inkrementellen Aktualisierung finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).
    - An Tabelle anhängen: Mit dieser Option werden Daten zu einer vorhandenen Tabelle hinzugefügt.Wenn die Tabelle nicht vorhanden ist, wird sie beim ersten Ausführen des Schemas erstellt. Dieser Tabelle werden bei jeder nachfolgenden Schema-Ausführung Daten hinzugefügt.
    - Tabelle erstellen: Mit dieser Option wird eine neue Tabelle erstellt.Wenn eine Tabelle mit demselben Namen bereits vorhanden ist, wird die vorhandene Tabelle gelöscht und mit der neuen Tabelle ersetzt.Alle vorhandenen Datenstrukturen oder -eigenschaften, die für die Tabelle definiert sind, werden ebenfalls gelöscht und mit der Schemadatenstruktur ersetzt.Alle Felder, die im Schema vorhanden sind, werden der neuen Datenbanktabelle hinzugefügt.
    - Daten ersetzen: Mit dieser Option werden die Daten in Ihrer vorhandenen Tabelle gelöscht und durch die Daten in Ihrem Schema ersetzt. Die Struktur und die Eigenschaften der Datenbanktabelle werden jedoch beibehalten.
6. (Optional) Klicken Sie auf die Registerkarte Benutzerdefinierte SQL und geben Sie Ihr SQL-Skript ein.Sie können ein Skript eingeben, das vor und nach dem Schreiben der Daten in die Tabelle ausgeführt werden soll.
    
    ![Ausgabe in Datenbanktabelle speichern.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb4.png)
7. Klicken Sie auf Schema ausführen, um das Schema auszuführen und Ihre Daten in die ausgewählte Datenbank zu schreiben.

## Speichern von Schema-Ausgabedaten in Datensätzen in CRM Analytics

_Unterstützt in Tableau Prep Builder und im Internet seit Version 2022.3._

**Hinweis**: Beim Integrieren von Daten aus externen Quellen in CRM Analytics müssen einige Anforderungen und Einschränkungen beachtet werden.Um sicherzustellen, dass Ihre Schemaausgaben erfolgreich nach CRM Analytics geschrieben werden, lesen Sie das Thema [Vorab-Überlegungen zur Integration von Daten in Datensets](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm&type=5) in der Salesforce-Hilfe.

Bereinigen Sie Ihre Daten mithilfe von Tableau Prep, damit Sie bessere Prognoseergebnisse in CRM Analytics erhalten.Stellen Sie einfach eine Verbindung zu Daten aus einem der Connectoren her, die Tableau Prep Builder oder Tableau Prep für das Web unterstützen.Wenden Sie dann Transformationen an, um Ihre Daten zu bereinigen, und geben Sie Ihre Schemadaten direkt in Datensätze in CRM Analytics aus, auf die Sie Zugriff haben.

Schemas, die Daten nach CRM Analytics ausgeben, können nicht über die Kommandozeile ausgeführt werden.Sie können Schemata manuell mithilfe von Tableau Prep Builder oder über einen Zeitplan im Web mit Tableau Prep Conductor ausführen.

### Voraussetzungen

Für die Ausgabe von Schemadaten nach CRM Analytics müssen Sie sicherstellen, dass Sie über die folgenden Lizenzen, Zugriffsrechte und Berechtigungen in Salesforce und Tableau verfügen.

#### Salesforce-Anforderungen

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Anforderung</th><th class="table--plain" style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr><td class="table--plain"><b>Salesforce-Berechtigungen</b></td><td class="table--plain"><p>Sie müssen entweder der <span class="uicontrol"> CRM Analytics Plus</span>- oder der<span class="uicontrol">CRM Analytics Growth</span>-Lizenz zugeordnet sein.</p><p>Die <span class="uicontrol">CRM Analytics Plus</span>-Lizenz umfasst die Berechtigungssätze:</p><ul><li><p><span class="uicontrol">CRM Analytics Plus Admin</span>: Aktiviert alle Berechtigungen, die zum Verwalten der CRM Analytics-Plattform und von Einstein Discovery erforderlich sind. Dies beinhaltet auch Berechtigungen zum Erstellen und Verwalten von CRM Analyse-Anwendungen mit Vorlagen und Anwendungen.</p></li><li><p><span class="uicontrol">CRM Analytics Plus User</span>: Aktiviert alle Berechtigungen, die zum Verwenden der CRM Analytics-Plattform, von Einstein Discovery und von CRM Analytics-Anwendungen mit Vorlagen und Anwendungen erforderlich sind.</p></li></ul><p>Die <span class="uicontrol">CRM Analytics Growth</span>-Lizenz umfasst die Berechtigungssätze:</p><ul><li><p><span class="uicontrol">CRM Analytics Growth Admin</span>: Aktiviert alle Berechtigungen, die zum Verwalten der CRM Analytics-Plattform erforderlich sind. Dies beinhaltet auch Berechtigungen zum Erstellen und Verwalten von CRM Analytics-Anwendungen mit Vorlagen und Anwendungen.</p></li><li><p><span class="uicontrol">CRM Analytics Growth User</span>: Aktiviert alle Berechtigungen, die zum Verwenden der CRM Analytics-Plattform und von CRM Analytics-Anwendungen mit Vorlagen und Anwendungen erforderlich sind.</p></li></ul><p>Weitere Informationen finden Sie in der Salesforce-Hilfe unter <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm&amp;type=5" target="_blank">Informationen zu Lizenzen und Berechtigungssätzen für CRM Analytics</a> und <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm&amp;type=5" target="_blank">Auswählen und Zuweisen von Benutzerberechtigungssätzen</a>.</p></td></tr><tr><td class="table--plain"><p><b>Administratoreinstellungen</b></p></td><td class="table--plain"><p>Salesforce-Administratoren müssen Folgendes konfigurieren:</p><ul><li><b>Tableau Prep-Erweiterungen</b>: Konfigurieren Sie Salesforce, um <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">eine externe Client-App zu erstellen</a> (empfohlen), oder <a href="https://help.tableau.com/current/server/de-de/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">erstellen Sie eine verbundene App</a> (veraltet) für Tableau Server (allgemein).Nur für Tableau Server erforderlich.</li></ul></td></tr></tbody></table>

#### Anforderungen für Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Anforderung</th><th class="table--plain" style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau Prep-Lizenz und -Berechtigungen</b></p></td><td class="table--plain"><p>Creator-Lizenz.</p><p>Als ein Creator müssen Sie sich in dem Konto Ihrer Salesforce-Organisation anmelden und authentifizieren, bevor Sie Anwendungen und Datensätze für die Ausgabe Ihrer Schemadaten auswählen können.</p></td></tr><tr><td class="table--plain"><p><b>OAuth-Datenverbindungen</b></p></td><td class="table--plain"><p>Als ein Serveradministrator konfigurieren Sie Tableau Server mit einer OAuth-Client-ID und einem -Geheimnis für den Connector.Dies ist erforderlich, um Schemata in Tableau Server auszuführen.</p><p>Weitere Informationen finden Sie in der Tableau Server-Hilfe im Abschnitt <a href="https://help.tableau.com/current/server/de-de/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Konfigurieren von <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> für Salesforce.com-Oauth</a>.</p></td></tr></tbody></table>

### Speichern von Schemadaten in CRM Analytics

Beim Speichern von Tableau Prep Builder zu CRM Analytics gelten die folgenden CRM Analytics-Eingabegrenzen.

- Maximale Dateigröße für externe Daten-Uploads: 40 GB
- Maximale Dateigröße für alle externen Daten-Uploads in einem fortlaufenden 24-Stunden-Zeitraum: 50 GB

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), und wählen Sie Ausgabe hinzufügen aus.
2. Wählen Sie in der Dropdown-Liste Ausgabe speichern in den Eintrag CRM Analytics aus.
    
    ![Optionen zum Speichern von Datensätzen mit erweiterter Dropdown-Liste „Verbindungen“.](/tableau/current/de-de/prep/de-de/Img/prep_output_crma_signin.png)
3. Stellen Sie im Abschnitt Datensatz eine Verbindung mit Salesforce her.
    
    Melden Sie sich bei Salesforce an und klicken Sie auf Erlauben, um Tableau Zugriff auf CRM Analytics-Anwendungen und -Datensätze zu gewähren, oder wählen Sie eine vorhandene Salesforce-Verbindung aus.
4. Wählen Sie im Feld Name den Namen eines vorhandenen Datensatzes aus.Dadurch wird der Datensatz überschrieben und mit der Ausgabe Ihres Schemas ersetzt.Oder Sie geben einen neuen Namen ein und klicken dann auf Neuen Datensatz erstellen, um einen neuen Datensatz in der ausgewählten CRM Analytics-Anwendung zu erstellen.
    
    **Hinweis**: Namen für Datensätze dürfen nicht länger als 80 Zeichen lang sein.
    
    ![Optionen zum Speichern von Datensätzen mit der Eingabe „MyDataSet“ im Namensfeld.](/tableau/current/de-de/prep/de-de/Img/prep_output_crma_dataset.png)
5. Überprüfen Sie, dass die unter dem Feld Name angegebene Anwendung die Anwendung ist, für die Sie Schreibberechtigungen besitzen.
    
    Wenn Sie die Anwendung ändern möchten, klicken Sie auf Datensätze durchsuchen, wählen Sie dann die Anwendung in der Liste aus, geben Sie in den Datensatznamen in das Feld Name ein und klicken Sie auf Akzeptieren.
    
    ![Das Dialogfeld „Datensatz auswählen“ mit einer Liste von Datensätzen.](/tableau/current/de-de/prep/de-de/Img/prep_output_crma_dataset_app.png)
6. Im Abschnitt Schreiboptionen werden nur die Optionen Vollständige Aktualisierung und Tabelle erstellen unterstützt.
7. Klicken Sie auf Schema ausführen, um das Schema auszuführen und Ihre Daten in den CRM Analytics-Datensatz zu schreiben.
    
    Wenn Ihr Schema erfolgreich ausgeführt wurde, können Sie die ausgegebenen Ergebnisse in CRM Analytics in der Registerkarte "Überwachen" des Datenmanagers überprüfen.Weitere Informationen finden Sie in der Salesforce-Hilfe unter [Überwachen des Hochladens externer Daten](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm&type=5).

## Speichern von Schema-Ausgabedaten in Data Cloud

_Unterstützt in Tableau Prep Builder und im Internet ab Version 2023.3._

Bereiten Sie Ihre Daten mit Tableau Prep vor und verknüpfen Sie die Daten dann mit vorhandenen Datensätzen in Data Cloud.Verwenden Sie einen der von Tableau Prep Builder oder Tableau Prep im Web unterstützten Connectoren, um Ihre Daten zu importieren, zu bereinigen und vorzubereiten und Ihre Schemadaten dann mithilfe der Aufnahme-API direkt an Data Cloud auszugeben.

### Berechtigungsvoraussetzungen

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr><td class="table--plain"><p><b>Salesforce-Lizenz</b></p></td><td class="table--plain"><p>Informationen zu Data Cloud-Editionen und Add-on-Lizenzen finden Sie unter <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Data Cloud Standard-Editionen und -Lizenzen</a> in der Salesforce-Hilfe.</p><p>Siehe auch <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Grenzen und Richtlinien für Data Cloud</a>.</p></td></tr><tr><td class="table--plain"><b>Datenspeicherplatzberechtigungen</b></td><td class="table--plain"><p>Sie müssen einem Datenspeicherplatz zugewiesen sein und einem der folgenden Berechtigungssätze in Data Cloud zugewiesen sein:</p><ul><li>Data Cloud-Administrator für Kunden</li><li>Data Cloud für Marketingadministratoren</li><li>Data Cloud für Marketing-Data-Aware-Spezialisten</li></ul><p>Weitere Informationen finden Sie unter <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Manage Data Spaces</a> (Datenspeicherplätze verwalten) und <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Manage Data Spaces with Legacy Permission Sets</a> (Datenspeicherplätze mit veralteten Berechtigungssätzen verwalten).</p></td></tr><tr><td class="table--plain"><p><b>Berechtigung zur Aufnahme in Data Cloud</b></p></td><td class="table--plain"><p>Für den Feldzugriff für die Aufnahme in Data Cloud müssen Ihnen folgende Berechtigungen zugewiesen sein:</p><ul><li>Data Cloud Salesforce Connector</li></ul><p>Weitere Informationen finden Sie unter <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Aktivieren von Objekt- und Feldberechtigungen</a>.</p></td></tr><tr><td class="table--plain"><b>Salesforce-Profile</b></td><td class="table--plain"><p>Aktivieren Sie den Profilzugriff für:</p><ul><li>Administratorrechte: API aktiviert</li><li>App-Zugriff (externe Client-App oder verbundene App): <i>NameOfApp</i></li></ul></td></tr><tr><td class="table--plain"><b>Tableau Prep-Lizenz und -Berechtigungen</b></td><td class="table--plain">Creator-Lizenz.Als ein Creator müssen Sie sich in dem Konto Ihrer Salesforce-Organisation anmelden und authentifizieren, bevor Sie Anwendungen und Datensätze für die Ausgabe Ihrer Schemadaten auswählen können.</td></tr></tbody></table>

### Speichern von Schemadaten in Data Cloud

Wenn Sie bereits die Aufnahme-API verwenden und die APIs manuell aufrufen, um Datensätze in Data Cloud zu speichern, können Sie diesen Workflow mit Tableau Prep vereinfachen.Die erforderlichen Konfigurationen sind für Tableau Prep identisch.

Wenn Sie Daten zum ersten Mal in Data Cloud speichern, befolgen Sie die Einrichtungsanforderungen in [Voraussetzungen für die Einrichtung von Data Cloud](#saveDC_setup).

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) und wählen Sie Ausgabe hinzufügen aus.
2. Wählen Sie aus der Dropdown-Liste "Ausgabe speichern in" **Salesforce Data Cloud** aus.

![Ein Dropdown-Menü mit Optionen zum Speichern Ihrer Ausgabe.](/tableau/current/de-de/prep/de-de/Img/prep_saveDC.png)

4. Wählen Sie im Abschnitt „Objekt“ die Salesforce Data Cloud-Organisation aus, bei der Sie sich anmelden möchten.
    
    ![Beispiel für das Speichern der Ausgabe in Salesforce Data Cloud.](/tableau/current/de-de/prep/de-de/Img/prep_saveDCName.png)
5. Klicken Sie im Menü "Salesforce Data Cloud" auf Anmelden.

Es öffnet sich ein Browserfenster auf _https://login.salesforce.com/_.

![Das Authentifizierungsfenster für Salesforce Data Cloud fordert Benutzer auf, sich mit OAuth anzumelden.](/tableau/current/de-de/prep/de-de/Img/prep_saveDC_login.png)

8. Melden Sie sich mit Ihrem Benutzernamen und Passwort bei der Data Cloud-Organisation an.
9. Klicken Sie im Formular "Zugriff zulassen" auf **Zulassen**.

![Das Formular „Zugriff zulassen“, das beim Anmelden bei Data Cloud angezeigt wird.](/tableau/current/de-de/prep/de-de/Img/prep_saveDC_allow.png)

11. Geben Sie im Abschnitt „Ausgabe speichern unter“ den Aufnahme-API-Connector und den Objektnamen ein.

![Ein Formular zum Speichern der Ausgabe in Salesforce Data Cloud.](/tableau/current/de-de/prep/de-de/Img/prep_saveDC_ingestion.png)

13. Um den Namen des Aufnahme-API-Connectors und den entsprechenden Objektnamen zu finden, führen Sie die folgenden Schritte aus:
    - Melden Sie sich bei Salesforce Data Cloud an und navigieren Sie zu Daten-Cloud-Setup.
        
        ![Das Setup-Menü in einer Salesforce-Organisation zeigt die Menüoption „Data Cloud Setup“.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb_DC_setup.png)
    - Geben Sie im Feld „Schnellsuche“ die Zeichenfolge Aufnahme-API ein und wählen Sie in den Suchergebnissen den Eintrag Aufnahme-API aus.
        
        ![Das Schnellsuchmenü „Salesforce Org Data Cloud Setup“ zeigt die Menüoption „Aufnahme-API“.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - Auf der Seite Aufnahme-API sehen Sie die verfügbaren Connectoren unter Connectorname aufgelistet.
        
        ![Salesforce Data Cloud API Ingestion-Seite mit der Liste der API Ingestion-Connectornamen.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - Um die entsprechenden Objektnamen für den Connector zu finden, den Sie verwenden möchten, wählen Sie einen Connector aus der Liste aus.Auf der Seite Connectordetails werden unter dem Abschnitt Schema die entsprechenden Objekte unter Objektname aufgelistet.
        
        ![Detailseite des Salesforce Data Cloud Ingestion API-Connectoren, auf der die entsprechenden Objekte für den Connector angezeigt werden.](/tableau/current/de-de/prep/de-de/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. Der Abschnitt „Schreiboptionen“ gibt an, dass vorhandene Zeilen aktualisiert werden, wenn der angegebene Wert bereits in einer Tabelle vorhanden ist, oder dass eine neue Zeile eingefügt wird, wenn der angegebene Wert noch nicht vorhanden ist.
15. Klicken Sie auf Schema ausführen, um das Schema auszuführen und Ihre Daten in Data Cloud zu schreiben.
16. Validieren Sie die Daten in Data Cloud, indem Sie den Ausführungsstatus im Datenstrom und die Objekte im Daten-Explorer anzeigen.

#### Überlegungen

- Sie können jeweils nur ein Schema ausführen.Der Lauf muss in Data Cloud abgeschlossen sein, bevor eine weitere Ausgabe mit Speichern ausgeführt werden kann.
- Die Wartezeiten für das Speichern eines Flows in Data Cloud können einige Zeit in Anspruch nehmen.Überprüfen Sie den Status in Data Cloud.
- Die Daten werden mithilfe der Upsert-Funktion in Data Cloud gespeichert.Wenn ein Datensatz in einer Datei mit einem vorhandenen Datensatz übereinstimmt, wird der vorhandene Datensatz mit den Werten in Ihren Daten aktualisiert.Wenn keine Übereinstimmung gefunden wird, wird der Datensatz als neue Entität erstellt.
- Wenn Sie für Prep Conductor die automatische Ausführung desselben Ablaufs planen, werden die Daten nicht aktualisiert.Dies liegt daran, dass nur Upsert unterstützt wird.
- Sie können den Auftrag während des Speichervorgangs in Data Cloud nicht abbrechen.
- Es erfolgt keine Validierung der in Data Cloud gespeicherten Felder.Validieren Sie die Daten in Data Cloud.

### Voraussetzungen für die Einrichtung von Data Cloud

Diese Schritte sind eine Voraussetzung für das Speichern von Tableau Prep-Schemata in Data Cloud.Ausführliche Informationen zu Data Cloud-Konzepten und zur Zuordnung von Daten zwischen Tableau-Datenquellen und Data Cloud finden Sie unter [Über Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm).

#### Einrichten des Aufnahme-API-Connectors

Erstellen Sie einen Aufnahme-API-Datenstrom aus Ihren Quellobjekten, indem Sie eine Schemadatei im OpenAPI-Format (OAS) mit der Dateierweiterung .yaml hochladen.Die Schemadatei beschreibt, wie die Daten Ihrer Website strukturiert sind.Weitere Informationen finden Sie unter [Beispiel für eine YAML-Datei](#YMAL) Und [Aufnahme-API.](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm)

1. Klicken Sie auf das Zahnradsymbol Setup und dann auf Data Cloud-Setup.
2. Klicken Sie auf Aufnahme-API.
3. Klicken Sie auf Neu und geben Sie einen Connector-Namen an.
4. Laden Sie auf der Detailseite für den neuen Connector eine Schemadatei im OpenAPI-Format (OAS) mit der Dateierweiterung `.yaml` hoch.Die Schemadatei beschreibt, wie die über die API übertragenen Daten strukturiert sind.

**Hinweis:** Für Aufnahme-API-Schemata gelten festgelegte Anforderungen.Siehe [Schemaanforderungen](#saveDC_schemReq) vor der Aufnahme.

6. Klicken Sie auf Speichern im Formular "Schemavorschau anzeigen".

#### Erstellen eines Datenstroms

Datenströme sind eine Datenquelle, die in Data Cloud eingebracht wird.Sie besteht aus den Verbindungen und den zugehörigen Daten, die in Data Cloud aufgenommen werden.

1. Gehen Sie zum App Launcher und wählen Sie Data Cloud aus.
2. Klicken Sie auf die Registerkarte Datenströme.
3. Klicken Sie auf "Neu" und wählen Sie Aufnahme-API aus, dann klicken Sie auf Weiter.
4. Wählen Sie die Aufnahme-API und die Objekte aus.
5. Wählen Sie den Datenspeicherplatz, die Kategorie und den Primärschlüssel aus und klicken Sie dann auf Weiter.

Für Data Cloud muss ein echter Primärschlüssel verwendet werden.Wenn keiner vorhanden ist, müssen Sie ein Formelfeld für den Primärschlüssel erstellen.

Wählen Sie für „Kategorie“ zwischen „Profil“, „Engagement“ oder „Andere“.Für Objekte, die für die Engagement-Kategorie vorgesehen sind, muss ein Datum-Uhrzeit-Feld vorhanden sein.Für Objekte vom Typ Profil oder anderen gilt diese Anforderung nicht.Weitere Informationen finden Sie unter [Kategorie](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) und [Primärschlüssel](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm).

8. Klicken Sie auf Bereitstellen.

Sie haben jetzt einen Datenstrom und ein Data Lake-Objekt.Ihr Datenstrom kann nun einem Datenspeicherplatz hinzugefügt werden.

![Eine Datenstromseite in Salesforce Data Cloud.](/tableau/current/de-de/prep/de-de/Img/prep_saveDC_data_stream.png)

#### Hinzufügen Ihres Datenstroms zu einem Datenspeicherplatz

Wenn Sie Daten aus einer beliebigen Quelle in die Data Cloud einbringen, verknüpfen Sie die Data-Lake-Objekte (DLOs) mit oder ohne Filter mit dem relevanten Datenraum.

1. Klicken Sie auf die Registerkarte Datenspeicherplätze.

![Eine Tabelle mit zuletzt angezeigten Datenräumen.](/tableau/current/de-de/prep/de-de/Img/prep_saveDCSF_recent.png)

3. Wählen Sie den Standard-Datenspeicherplatz oder den Namen des Datenspeicherplatzes, dem Sie zugewiesen sind.
4. Klicken Sie auf Daten hinzufügen.
5. Wählen Sie das von Ihnen erstellte Data-Lake-Objekt aus und klicken Sie auf Weiter.
6. (Optional) Wählen Sie Filter für das Objekt aus.
7. Klicken Sie auf Speichern.

#### Zuordnen des Data-Lake-Objekts zu Salesforce-Objekten

Durch die Datenzuordnung werden Data-Lake-Objektfelder mit DMO-Feldern (Datenmodellobjekt) verknüpft.

1. Gehen Sie zur Registerkarte „Datenstrom“ und wählen Sie den von Ihnen erstellten Datenstrom aus.
    
    ![Formular für Datenmapping-Status mit Start-Schaltfläche.](/tableau/current/de-de/prep/de-de/Img/prep_saveDC_map.png)
2. Klicken Sie im Abschnitt „Datenzuordnung“ auf Start.

Im Arbeitsbereich zur Feldzuordnung werden links Ihre Quell-DLOs und rechts die Ziel-DMOs angezeigt.Weitere Informationen finden Sie unter [Zuordnen von Datenmodellobjekten](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm).

#### Erstellen einer externen Client-Anwendung oder einer verbundenen App für die Data Cloud-Aufnahme-API

Bevor Sie Daten mithilfe der Aufnahme-API an Data Cloud senden können, müssen Sie Salesforce so konfigurieren, dass entweder eine externe Client-App (empfohlen) oder eine verbundene App (veraltet) verwendet wird.Weitere Informationen finden Sie in der Salesforce-Hilfe an den folgenden Stellen:

- Für externe Client-Apps: [Konfigurieren der OAuth-Einstellungen der externen Client-App](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) und [Erstellen einer externen Client-App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- Für verbundene Apps: [Aktivieren von OAuth-Einstellungen für die API-Integration](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm) und [Erstellen einer verbundenen App für Data Cloud Ingestion API](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm)

Im Zuge Ihrer Einrichtung der externen Client-App oder der verbundenen App für die Aufnahme-API müssen Sie die folgenden OAuth-Bereiche auswählen:

- Zugreifen auf und Verwalten Ihrer Daten der Data Cloud-Aufnahme-API (cdp\_ingest\_api)
- Data Cloud-Profildaten verwalten (cdp\_profile\_api)
- ANSI-SQL-Abfragen für Data Cloud-Daten durchführen (cdp\_query\_api)
- Benutzerdaten über APIs verwalten (api)
- Anforderungen in Ihrem Auftrag jederzeit durchführen (refresh\_token, offline\_access)

#### Schemaanforderungen

Um eine Aufnahme-API-Quelle in Data Cloud zu erstellen, muss die von Ihnen hochgeladene Schemadatei bestimmte Anforderungen erfüllen.Siehe [Anforderungen für das Aufnahme-API-Schema](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm).

- Hochgeladene Schemata müssen im gültigen OpenAPI-Format mit der Erweiterung .yml oder .yaml vorliegen.OpenAPI-Version 3.0.x wird unterstützt.
- Objekte können keine verschachtelten Objekte haben.
- Jedes Schema muss mindestens ein Objekt haben.Jedes Objekt muss mindestens ein Feld haben.
- Objekte können nicht mehr als 1000 Felder haben.
- Objekte dürfen nicht länger als 80 Zeichen sein.
- Objektnamen dürfen nur a-z, A-Z, 0–9, \_, - enthalten.Keine Unicode-Zeichen.
- Feldnamen dürfen nur a-z, A-Z, 0–9, \_, - enthalten.Keine Unicode-Zeichen.
- Feldnamen dürfen keines dieser reservierten Wörter sein: date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pacing\_period, pacing\_end\_date, row\_count, version.Feldnamen dürfen nicht die Zeichenfolge \_\_ enthalten.
- Feldnamen dürfen nicht länger als 80 Zeichen lang sein.
- Felder erfüllen den folgenden Typ und das folgende Format:
    - Für Text oder booleschen Typ: Zeichenfolge
    - Für Nummerntyp: Nummer
    - Für Datumstyp: Zeichenfolge; Format: Datum-Uhrzeit
- Objektnamen können nicht dupliziert werden; Groß- und Kleinschreibung wird nicht beachtet.
- Objekte dürfen keine doppelten Feldnamen haben; Groß- und Kleinschreibung wird nicht beachtet.
- DateTime-Datentypfelder in Ihren Nutzlasten müssen im ISO 8601 UTC Zulu mit dem Format yyyy-MM-dd’T’HH:mm:ss.SSS’Z’ vorliegen.

Beachten Sie beim Aktualisieren Ihres Schemas Folgendes:

- Vorhandene Felddatentypen können nicht geändert werden.
- Beim Aktualisieren eines Objekts müssen alle vorhandenen Felder für dieses Objekt vorhanden sein.
- Ihre aktualisierte Schemadatei enthält nur geänderte Objekte, sodass Sie nicht jedes Mal eine umfassende Liste von Objekten bereitstellen müssen.
- Für Objekte, die für die Engagement-Kategorie vorgesehen sind, muss ein Datum-Uhrzeit-Feld vorhanden sein.Objekte vom Typ `profile` oder `other` erzwingen nicht dieselbe Anforderung.

#### Beispiel für eine YAML-Datei

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Speichern von Schema-Ausgabedaten in Amazon S3

_Verfügbar in Tableau Prep Builder 2024.2 und höher sowie in der Webdokumenterstellung und in Tableau Cloud.Diese Funktion ist in Tableau Server noch nicht verfügbar._

Sie können eine Verbindung zu Daten über jeden der von Tableau Prep Builder oder dem Web unterstützten Connectoren herstellen und Ihre Schema-Ausgabe als Parquet- oder CSV-Datei in Amazon S3 speichern.Dabei können Sie die Ausgabe als neue Daten speichern oder vorhandene S3-Daten überschreiben.Um Datenverlust zu verhindern, können Sie mithilfe der Option „SQL (benutzerdefiniert)“ eine Kopie Ihrer Tabellendaten erstellen und ausführen, bevor Sie die Schemadaten in S3 speichern.

Das Speichern Ihrer Schema-Ausgabe und die Verbindung zum S3-Connector erfolgen unabhängig voneinander.Es ist nicht möglich, eine vorhandene S3-Verbindung, die Sie als Tableau Prep-Eingabeverbindung verwendet haben, wiederzuverwenden.

Das Datenvolumen und die Anzahl der Objekte, die Sie in Amazon S3 speichern können, sind unbegrenzt.Die Größe einzelner Amazon S3-Objekte kann zwischen 0 Byte und 5 TB betragen.Das größte Objekt, das in einem einzelnen PUT hochgeladen werden kann, ist 5 GB.Bei Objekten, die größer als 100 MB sind, ist die Verwendung der Funktion zum mehrteiligen Hochladen empfehlenswert.Siehe [Uploading and copying objects using multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) (Hochladen und Kopieren von Objekten per mehrteiligem Upload).

#### Berechtigungen

Damit Sie in Ihren Amazon S3-Bucket schreiben können, benötigen Sie Ihre Bucket-Region, Ihren Bucket-Namen, die Zugangsschlüssel-ID und den geheimen Zugangsschlüssel.Um diese Schlüssel zu erhalten, müssen Sie innerhalb von AWS einen Identity and Access Management-Benutzer (IAM) erstellen.Siehe [Verwalten von Zugangsschlüsseln für IAM-Benutzer.](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html)

### Speichern von Schemadaten in Amazon S3

1. Klicken Sie in einem Schritt auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png), und wählen Sie Ausgabe hinzufügen aus.
2. Wählen Sie in der Dropdown-Liste „Ausgabe speichern in“ die Option **Datenbank und Cloud-Speicher** aus.
3. Wählen Sie im Abschnitt „Table“ (Tabelle) > „Connection“ (Verbindung) die Option Amazon S3 (Output Only) aus.
4. Fügen Sie im Formular „Amazon S3 (Output Only)“ die folgenden Informationen hinzu:
    
    - **Access Key ID**: Die Schlüssel-ID, die Sie zum Signieren der an Amazon S3 gesendeten Anfragen verwendet haben.
    - **Secret Access Key**: Sicherheitsanmeldeinformationen (Passwörter, Zugangsschlüssel), mit denen überprüft wird, ob Sie über die Berechtigung zum Zugriff auf die AWS-Ressource verfügen.
    - **Bucket Region**: Der Standort des Amazon S3-Buckets (Endpunkt der AWS-Region).Beispiel: us-east-2.
    - **Bucket name**: Der Name des S3-Buckets, in den Sie die Schema-Ausgabe schreiben möchten.Die Bucket-Namen von mehreren AWS-Konten in der gleichen Region dürfen nicht identisch sein.
    
    **Hinweis**: Um Ihre S3-Region und Ihren Bucket-Namen zu finden, melden Sie sich bei Ihrem AWS S3-Konto an und navigieren Sie zur AWS S3-Konsole.
5. Klicken Sie auf Sign In (Anmelden).
6. Geben Sie im Feld „S3 URI“ den Namen der `.csv`\- oder `.parquet`\-Datei ein.Standardmäßig wird in das Feld `s3://<your_bucket_name>` geladen.Der Dateiname muss die Erweiterung `.csv` oder `.parquet.` aufweisen.
    
    Sie können die Schema-Ausgabe als neues S3-Objekt speichern oder ein vorhandenes S3-Objekt überschreiben.
    
    - Geben Sie für ein neues S3-Objekt den Namen der `.parquet`\- oder `.csv`\-Datei ein.Die URI wird im Vorschautext angezeigt.Beispiel: `s3://<bucket_name><name_file.csv>`.
    - Um ein vorhandenes S3-Objekt zu überschreiben, geben Sie den Namen der `.parquet`\- oder `.csv`\-Datei ein, oder klicken Sie auf Browse (Durchsuchen), um vorhandene S3 `.parquet`\- oder `.csv`\-Dateien zu finden.
        
        **Hinweis**: Im Fenster „Browse Object“ (Objekt durchsuchen) werden nur Dateien angezeigt, die bei früheren Anmeldungen bei Amazon S3 gespeichert wurden.
7. Für die Option „Write“ (Schreiben) wird ein neues S3-Objekt mit den Daten aus Ihrem Schema erstellt.Wenn bereits Daten vorhanden sind, werden alle existierenden Datenstrukturen oder Eigenschaften, die für das Objekt definiert wurden, gelöscht und durch neue Schemadaten ersetzt.Alle Felder im Schema werden dem neuen S3-Objekt hinzugefügt.
8. Klicken Sie auf Run (Ausführen), um das Schema auszuführen und Ihre Daten in S3 zu schreiben.
    
    Sie können überprüfen, ob die Daten in S3 gespeichert wurden, indem Sie sich bei Ihrem AWS S3-Konto anmelden und zur AWS S3-Konsole navigieren.

## Andere Artikel in diesem Abschnitt