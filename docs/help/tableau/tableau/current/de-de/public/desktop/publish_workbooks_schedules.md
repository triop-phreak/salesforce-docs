---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b94ff2824830d526bb22a947d0212ec043c69b8afbed1a3bca6584f60d4145e1
title: Planen von Extraktaktualisierungen beim Veröffentlichen einer Arbeitsmappe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f88d0168f6c160f3df56091e55b1231026de21dd94e6b91270d0512180d0ea93
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Planen von Extraktaktualisierungen beim Veröffentlichen einer Arbeitsmappe

Beim Veröffentlichen von Arbeitsmappen, die mit Extrakten verbunden sind, können Sie einen Zeitplan für die Aktualisierung dieser Extrakte festlegen, sodass die Ansichten in diesen Arbeitsmappen immer auf dem neuesten Stand sind.

Die Vorgehensweise zum Einrichten und Verwalten der Zeitpläne für die Extraktaktualisierung hängt davon ab, wo Sie die Arbeitsmappen veröffentlichen, sowie von dem ursprünglichen Datentyp.

- Wenn Sie auf **Tableau Server** veröffentlichen, wird der Zeitplan auf dem Server ausgeführt und verwaltet.
- Wenn Sie in **Tableau Cloud** veröffentlichen:
    
    - Bei Extrakten aus Cloud-Daten (beispielsweise aus Google Analytics oder Salesforce) werden Zeitpläne in Tableau Cloud ausgeführt und verwaltet.
    - Wenn Extrakte lokalen oder Webdaten-Connector-Daten (WDC) entstammen, können Sie Aktualisierungszeitpläne über Tableau Bridge erstellen und verwalten.

**Hinweis:** In vielen Organisationen werden Aktualisierungszeitpläne durch einen Server-Content-Manager oder Administrator verwaltet. Vor der Veröffentlichung sollten Sie sich bei Ihrem Administrator erkundigen, ob er Richtlinien für diese Zeitpläne besitzt.

## Einrichten eines Zeitplans beim Veröffentlichen von Inhalten

Nachdem Sie während des Veröffentlichungsvorgangs auf die Schaltfläche Veröffentlichen geklickt haben, werden die Zeitplanungsoptionen angezeigt, die für diesen Datentyp und dieses Veröffentlichungsziel geeignet sind.

Wenn Sie eine Datenquelle mit Mehrfachverbindungen veröffentlichen, müssen Sie einen Aktualisierungszeitplan für jede Extraktverbindung in der Datenquelle festlegen.

Um Aktualisierungszeitpläne mit Verbindungen zu einer Datenbank zu verwenden, die eine Anmeldung erfordert, müssen Sie Datenbankbenutzer-Anmeldeinformationen mit der Verbindung speichern (einbetten). Weitere Informationen finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/public/desktop/de-de/publishing_sharing_authentication.htm).

**Veröffentlichen und Aktualisieren von Daten in Tableau Cloud** 

Näheres zur Aktualisierung der einzelnen in Tableau Cloud veröffentlichten Datentypen finden Sie unter [Halten Sie Ihre Daten aktuell](https://help.tableau.com/current/online/de-de/help.htm#to_keep_data_fresh.htm). Hier sind einige Beispiele für Einzelheiten, die Sie wissen sollten:

- Wenn Ihre Arbeitsmappe mit Cloud-Daten verbunden ist, fügen Sie Tableau Cloud zur autorisierten Liste (Zulassungsliste) Ihres Cloud-Datenanbieters hinzu. Den IP-Adressbereich Ihres Site-Standorts finden Sie unter [Autorisieren des Zugriffs auf Daten, die in Tableau Cloud veröffentlicht sind](https://help.tableau.com/current/public/desktop/de-de/publish_tableau_online_ip_authorization.htm).
- Tableau Bridge wird während des Veröffentlichungsvorgangs geöffnet, wenn Ihre Datenquelle oder Ihre Arbeitsmappe mit lokalen Daten verbunden ist.
    
    Tableau Bridge unterstützt die Standard-Datenbankautorisierung und kann keine Daten aktualisieren, auf die Sie über OAuth zugreifen. Weitere Informationen finden Sie unter [Verwenden von Tableau Bridge zur Erweiterung von Datenaktualitätsoptionen](https://help.tableau.com/current/online/de-de/help.htm#to_sync_local_data.htm).
- Wenn Sie eine Datenquelle mit Mehrfachverbindungen in Tableau Cloud veröffentlichen und eine Verbindung mithilfe von Tableau Bridge aktualisiert wird, müssen Sie _alle_ Verbindungen in der Datenquelle mit Bridge aktualisieren.
    
    Angenommen, Sie veröffentlichen eine Datenquelle mit einer Extraktverbindung zu in der Cloud gehosteten MySQL-Daten und einer Direktverbindung zu einer lokalen SQL-Server-Datenbank. Tableau Cloud unterstützt zwar die Aktualisierung gehosteter MySQL-Daten, aber in diesem Fall müssten Sie dennoch den Bridge-Client verwenden, damit sowohl die SQL-Server-Verbindung als auch die MySQL-Verbindung aktualisiert wird.
    
    Informationen zur Verwendung von Direkt- und Extraktverbindungen in einer Datenquelle finden Sie unter [Informationen zum Arbeiten mit Mehrfachverbindungs-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.html%23aboutmulticonnection).

### Aktualisieren von Webdaten-Konnektor-Extrakten

Wenn Sie eine Arbeitsmappe mit einer Webdaten-Connector-Datenquelle (WDC) veröffentlichen, müssen Sie den Webdaten-Connector in Tableau Server _importieren_, bevor Sie eine Aktualisierung festlegen können. Dies ist nur unter Tableau Server möglich. Weitere Informationen finden Sie in der Tableau Server- Hilfe unter [Webdaten-Connectoren in Tableau Server](https://help.tableau.com/current/server/de-de/help.htm#datasource_wdc.htm#refreshing_extracts).

Informationen zur Aktualisierung von in Tableau Cloud veröffentlichten Webdaten-Connector-Datenquellen finden Sie unter [Verwenden von Tableau Bridge zur Erweiterung von Datenaktualitätsoptionen](https://help.tableau.com/current/online/de-de/help.htm#to_sync_local_data.htm) in der Tableau Cloud-Hilfe.