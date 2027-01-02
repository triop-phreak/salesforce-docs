---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8ecb55f576ef6799cc504165febc291348d48da2bf6ba92bc0808a018ea687f
title: Verwendung eingebetteter Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a83ffa5842f2a693b517b3f2f1e9e8d1ffcb613554dce180efaab6630f67b49
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verwendung eingebetteter Datenquellen

Tableau Bridge unterstützt eingebettete Datenquellen (EDS) und veröffentlichte Datenquellen. Durch die Unterstützung von EDS können vorhandene Inhalte, die Bridge erfordern, unverändert migriert werden, sodass eingebettete Datenquellen nicht in veröffentlichte Datenquellen konvertiert werden müssen.

**Hinweis**: Für Bridge-Extraktaktualisierungsverbindungen, die eingebettete Datenquellen enthalten, können Sie Daten aus mehreren Quellen kombinieren. Siehe [Mehrere Verbindungsszenarien](https://help.tableau.com/current/online/de-de/to_bridge_manage.htm).

## Überlegungen

- Bridge unterstützt bis zu 16 Live-Abfragen pro Client. Bei der Unterstützung eingebetteter Datenquellen erfolgt eine zusätzliche Anrechnung auf das Kontingent der Aktualisierungen.
- Weitere Informationen dazu, wie sich Tableau Bridge auf die Site-Kapazität auswirken kann, finden Sie unter [Bridge und Site-Kapazität](https://help.tableau.com/current/online/de-de/to_bridge_site_capacity.htm).
- Wenn Daten in die Arbeitsmappe eingebettet sind, sind sie nur dort verfügbar. Andere Tableau Desktop\-Benutzer können keine Verbindung dazu herstellen. Sie können ähnlich wie für veröffentlichte Datenquellen einen Zeitplan für Extraktaktualisierungen festlegen.
- Jede eingebettete Datenquelle hat eine getrennte Verbindung zu den Daten. Leistungseinbußen sind möglich, wenn Verbindungen zu duplizierten Daten hergestellt werden, z. B. wenn mit denselben Originaldaten eine Verbindung besteht und jede Arbeitsmappe über einen eigenen Aktualisierungszeitplan verfügt.
- Vorhandene geplante Aufträge werden an Bridge weitergeleitet, sobald die Poolzuordnungen und die Zulassungsliste für private Netzwerke für die Datenquelle konfiguriert sind. Dies liegt daran, dass der Netzwerktyp für eingebettete Datenquellen durch die Poolzuordnungen und die Zulassungsliste für private Netzwerke bestimmt wird.
- Eine veröffentlichte Datenquelle ist in der Regel die beste Option für Extraktaktualisierungsaufgaben mit langer Laufzeit. Weitere Informationen finden Sie unter [Optimieren der Bridge-Aktualisierungsleistung](https://help.tableau.com/current/online/de-de/to_bridge_eds_performance.htm).
- Eingebettete Extrakte, die mit Tableau Bridge aktualisiert werden, verwenden Live-Abfragen. Der Extrakt wird anstatt auf den Tableau Bridge-Clientcomputer auf den Tableau Cloud-Server geschrieben. Berücksichtigen Sie daher das Zeitüberschreitungslimit für Live-Abfragen, wenn Sie die Verwendung eingebetteter Extrakte in Ihrer Organisation planen. Siehe [Zeitüberschreitungsobergrenzen](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm#timeout).

### Einschränkungen

- Zeitpläne in älteren Bridge-Versionen werden nicht unterstützt.
- Der Standardpool unterstützt keine eingebetteten Datenquellen. Sie müssen einen konfigurierten Pool verwenden. Weitere Informationen finden Sie im Thema über das [Konfigurieren des Bridge-Clientpools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).
- Direktverbindungen für Dateidaten (z. B. im CVS- und XLSX-Format) werden von Bridge nicht unterstützt, wenn es sich bei der Verbindung um eine eingebettete Datenquelle handelt.
- Extraktaktualisierungen für eingebettete Datenquelldateien werden auf dem Bridge Windows-Client unterstützt. Sie müssen einen konfigurierten Pool für eingebettete Datenquellen verwenden und der Dateipfad muss das UNC-Format verwenden. Tableau empfiehlt, die Größe von Dateien auf 5 GB zu begrenzen.
- Dateidaten werden auf Bridge für Linux für Container nicht unterstützt.
- Mit der Tableau REST API veröffentlichte Arbeitsmappen oder Tools, die die API verwenden (z. B. das Content Migration Tool), unterstützen keine Datenaktualisierungen über Tableau Bridge, wenn die Datenquellen eingebettet sind.
    - Diese Einschränkung gilt auch für Arbeitsmappen, die manuell über die Option „Hochladen“ direkt in der Tableau Cloud-Weboberfläche hochgeladen werden.
    - Bei Excel- oder Flatfiles, die auf einen UNC-Pfad zeigen, führt die Veröffentlichung mit der REST-API zu einem [`FAKEPATH`\-Fehler](https://help.salesforce.com/s/articleView?id=005232592&type=1). Dies liegt daran, dass der API-basierte Veröffentlichungsprozess den lokalen oder Netzwerkdateipfad für den Bridge-Client nicht ordnungsgemäß auflösen kann.
    - Problemumgehung: Um sicherzustellen, dass eingebettete Excel-Datenquellen erfolgreich mit Tableau Bridge aktualisiert werden können, müssen Sie die Arbeitsmappe direkt von Tableau Desktop aus veröffentlichen. Alternativ empfehlen wir, die Datenquelle separat in Tableau Cloud zu veröffentlichen und dann die Arbeitsmappe mit dieser veröffentlichten Datenquelle zu verbinden.

### Eingebettete Datenquelle mit einer Direktverbindung

1. Richten Sie Poolzuordnungen für die Datenquelle ein. Weitere Informationen finden Sie im Thema über das [Konfigurieren des Bridge-Clientpools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).
2. Legen Sie in Tableau Desktop für die Datenquellenverbindung Live fest.
3. Klicken Sie im Arbeitsblatt auf Server > Arbeitsmappe veröffentlichen.

![](/tableau/current/de-de/online/de-de/Img/bridge_eds_wb.png)

5. Um die in der Arbeitsmappe eingebetteten Datenquellen anzuzeigen, klicken Sie auf Datenquellen.

![](/tableau/current/de-de/online/de-de/Img/bridge_eds_ds.png)

7. Klicken Sie auf Veröffentlichen.

Nachdem die Arbeitsmappe veröffentlicht wurde, wird sie mit den in der Arbeitsmappe enthaltenen Datenquellen gerendert.

### Eingebettete Datenquelle mit einer Datenextraktverbindung

1. Richten Sie Poolzuordnungen für die Datenquelle ein. Weitere Informationen finden Sie im Thema über das [Konfigurieren des Bridge-Clientpools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).
2. Legen Sie in Tableau Desktop für die Datenquellenverbindung Extrakt fest.
3. Klicken Sie auf das Arbeitsblatt und geben Sie im Formular Extrakt speichern unter einen Namen für die Extraktdatenquelle ein.
4. Klicken Sie im Arbeitsblatt auf Server > Arbeitsmappe veröffentlichen.

![](/tableau/current/de-de/online/de-de/Img/bridge_EDS_extract2.png)

6. (Optional) Wählen Sie im Menü "Datenquellen verwalten" aus, dass Sie den Aktualisierungszugriff zulassen möchten.

![](/tableau/current/de-de/online/de-de/Img/bridge_EDS_extract_access.png)

8. Klicken Sie auf Veröffentlichen.

Nachdem die Arbeitsmappe veröffentlicht wurde, wird sie mit den in der Arbeitsmappe enthaltenen Datenquellen gerendert.

### Bearbeiten der Datenquelle

Optional können Sie nach der Veröffentlichung der Arbeitsmappe auf der Registerkarte "Datenquellen" oder in der Arbeitsmappe den Verbindungstyp von "Live" in "Extrakt" ändern. Sie können den Verbindungstyp auch in der Arbeitsmappe von "Extrakt" in "Live" ändern.

So ändern Sie den Verbindungstyp auf der Registerkarte "Datenquellen" von "Live" in "Extrakt".

1. Gehen Sie zur Registerkarte Datenquellen.
2. Wählen Sie im Menü "Aktionen" die Option Extrakt aus.

![](/tableau/current/de-de/online/de-de/Img/bridge_eds_extract.png)

So ändern Sie den Verbindungstyp in der Arbeitsmappe von "Live" in "Extrakt".

1. Gehen Sie zur Registerkarte Ansicht.
2. Klicken Sie auf Arbeitsmappe bearbeiten.

![](/tableau/current/de-de/online/de-de/Img/bridge_eds_edit_workbook.png)

4. Klicken Sie links unten auf die Registerkarte Datenquelle und danach rechts oben auf Extrakt.
5. Klicken Sie auf Extrakt erstellen.

Wenn eine Arbeitsmappen-Datenquelle in "Extrakt" geändert wird, wird automatisch ein Auftrag erstellt.

Um den Verbindungstyp von "Extrakt" in "Live" zu ändern, ändern Sie die Verbindung in der Arbeitsmappe. Ändern Sie die Datenquelle von "Extrakt" in "Live" nicht in der Registerkarte Datenquellen.

1. Gehen Sie zur Registerkarte Ansicht.
2. Klicken Sie auf Arbeitsmappe bearbeiten.

![](/tableau/current/de-de/online/de-de/Img/bridge_eds_edit_workbook.png)

4. Klicken Sie links unten auf die Registerkarte Datenquelle und danach rechts oben auf Live.
5. Klicken Sie auf Veröffentlichen, und aktualisieren Sie die Arbeitsmappenseite.

### Anzeigen von Aktualisierungsaufträgen

Auf der Seite "Aufträge" stehen verschiedene Aufgabentypen zur Ansicht zur Verfügung.

Für eingebettete Datenquellen, die Bridge verwenden, lautet der Aufgabentyp Extraktaktualisierung/-erstellung. Für veröffentlichte Datenquellen, die den Bridge-Client verwenden, lautet der Aufgabentyp Bridge-Aktualisierung.

![](/tableau/current/de-de/online/de-de/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Anmerkung**: Beim Ändern des Verbindungstyps der veröffentlichten Arbeitsmappe von "Live" in "Extrakt" wird ein geplanter Auftrag erstellt. Der Aufgabentyp gibt jedoch nicht an, dass zur geplanten Auftragsaktualisierung oder beim Ausführen von "Jetzt aktualisieren" der Bridge-Client für die Datenquelle verwendet wurde. Der Aufgabentyp wird als Extraktaktualisierung/-erstellung aufgeführt.

### Aktualisieren eines Extrakts

Sie können Extrakte von vom Großteil der Cloud-Datenanbieter gehosteten Daten direkt in Tableau Cloud aktualisieren.

1. Melden Sie sich bei der Tableau Cloud-Site an, auf der die Datenquelle veröffentlicht ist.
2. Wählen Sie auf der Seite "Datenquellen" das Symbol "Weitere Aktionen" (…) neben der Datenquelle aus, die Sie aktualisieren möchten, und wählen Sie dann im Menü die Option "Extrakte aktualisieren" oder "Extrakte jetzt aktualisieren" aus.

![](/tableau/current/de-de/online/de-de/Img/bridge_edsextract_refresh.png)

4. Wenn Sie "Extrakte aktualisieren" auswählen, wird die Aktualisierung geplant, aber nicht sofort ausgeführt. Um die Aktualisierung auszuführen, gehen Sie zur Registerkarte Extraktaktualisierungen, wählen Sie das Symbol Weitere Aktionen (…) neben der Datenquelle aus, und klicken Sie dann auf Jetzt ausführen.

## Andere Artikel in diesem Abschnitt