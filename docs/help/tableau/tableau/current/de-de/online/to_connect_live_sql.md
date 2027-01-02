---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df472d1c5be9fbaa3f5f712b28b83c226749ca8b72c6bc128db8379508da16a9
title: "Tableau Cloud: Zulassen von Direktverbindungen zu SQL-basierten Daten in der Cloud"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/de-de/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08aecb78138642e6d06424259c75780ecdccd9b761ab653092ad189bb5605578
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Zulassen von Direktverbindungen zu Daten, die auf einer Cloud-Plattform gehostet werden

Für die Verwaltung der Daten, die Ihren Tableau Cloud-Arbeitsmappen zugrunde liegen, stehen Ihnen zahlreiche Optionen zur Verfügung. Sie können entsprechend Ihren Geschäftsanforderungen wählen, wie die Daten aktuell gehalten werden sollen. Je nach Datenquelle können Sie eine Live-Verbindung nutzen oder ein Extrakt erstellen und einen Extrakt-Zeitplan definieren, um die Daten aktuell zu halten. Sie können auch Anmeldeinformationen einbetten oder festlegen, dass Benutzer Anmeldeinformationen für den Zugriff auf die Daten eingeben müssen, wenn sie Ansichten öffnen, die darauf zugreifen.

Wenn Sie relationale Daten auf einer Cloud-Plattform verwalten, können Sie Dirketverbindungen: mit diesen Daten verwenden, wenn Sie Arbeitsmappen und Datenquellen auf Tableau Cloud veröffentlichen. Wenn Sie eine Direktverbindung verwenden, müssen Sie kein statisches Extrakt der Daten veröffentlichen.

## Ermöglichen von verschlüsselten Verbindungen

Das Verschlüsseln von Verbindungen mit SSL ist eine Option für zugrunde liegende Datenquellen. Sie können die SSL-Verschlüsselung für Verbindungen zu Ihren gehosteten SQL-Daten aktivieren, wenn Sie die Verbindung in Tableau Desktop erstellen. Führen Sie die folgenden Schritte aus, um verschlüsselte Verbindungen zu aktivieren.

> [!TIP]
> 
> **Tipp:** Stellen Sie sicher, dass Tableau Cloud in der Autorisierungsliste (Zulassungsliste) Ihres Datenanbieters aufgeführt wird.

1. Stellen Sie die Verbindung mit den Daten in Tableau Desktop her.
2. Wählen Sie im Dialogfeld Serververbindung das Kontrollkästchen SSL erfordern aus.
3. Klicken Sie bei PostgreSQL, SQL Server-kompatiblen Verbindungen und anderen Verbindungen, die keine Option zum Einbetten von Zertifikaten in die Datenquelle haben, auf OK, um den Vorgang abzuschließen.
    
    Bei einigen kompatiblen Verbindungen wird verlinkter Text unter dem Kontrollkästchen SSL erfordern angezeigt. Dies gibt an, dass Sie eine alternative Zertifikatdatei zur Verwendung angeben können, beispielsweise ein selbstsigniertes Zertifikat.
4. (Optional) Verwenden Sie ein selbstsigniertes oder ein anderes benutzerdefiniertes Zertifikat, um eine Verbindung mit diesen Daten über SSL herzustellen.
    
    1. Wählen Sie den Linktext aus, der nun erscheint.
        
        ![](/tableau/current/de-de/online/de-de/Img/to_connect_live_sql1.png)
    2. Geben Sie im Dialogfeld SSL-Zertifikat konfigurieren und verwenden die **.pem**\-Datei des Zertifikats an.
        
        Beispielsweise können Sie für MySQL-Verbindungen zu auf Amazon RDS gehosteten Daten auf die selbstsignierte Zertifikatdatei von Amazon unter [dieser Adresse](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem) verweisen.

### Nicht vertrauenswürdige Zertifikate

Wenn Sie Zertifikate verwenden, denen Tableau Cloud nicht vertraut, wie z. B. selbstsignierte Zertifikate oder Zertifikate, die von der internen Zertifizierungsstelle Ihres Unternehmens signiert wurden, kann es zu Problemen bei der Verbindung von Tableau Cloud kommen. Versuchen Sie eine der folgenden Lösungen.

- Wenn Ihr Connector das Einbetten von benutzerdefinierten Zertifikaten erlaubt, verwenden Sie diese Option. (Dies ist die im vorherigen Abschnitt verwendete Methode.)
- Rufen Sie neue Zertifikate für Ihre Datenbank ab, die von einer vertrauenswürdigen öffentlichen Zertifizierungsstelle signiert sind.
- Verwenden Sie [Tableau Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm), den Verbindungsproxy von Tableau. Sie können Ihre Zertifikate so konfigurieren, dass sie auf dem Computer, auf dem Bridge ausgeführt wird, als vertrauenswürdig gelten, indem Sie entweder TDC-Dateien oder Eigenschaftsdateien verwenden oder Ihre Zertifikate im Vertrauensspeicher des Windows-Systems installieren.

### Unterstützte Connectoren

Eine Liste der unterstützten Connectoren finden Sie auf der Registerkarte "Tableau Cloud" im Thema [Creators: Herstellen einer Verbindung zu Daten im Internet](https://help.tableau.com/current/online/de-de/creator_connect.htm#connector_list).

Weitere Informationen zu den unterstützten Features je nach Connector finden Sie im Thema zum jeweiligen Connector im Abschnitt [Unterstützte Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) in der Hilfe.

**Anmerkung:** Nicht alle Connectoren in dieser Liste werden von Tableau Prep Conductor unterstützt. Um die unterstützte Liste der Connectoren anzuzeigen, öffnen Sie Tableau Prep Builder und erweitern den Bereich Verbinden.

## Siehe auch

- [Connector-Beispiele](https://help.tableau.com/current/pro/desktop/de-de/help.htm#exampleconnections_overview.htm) in Tableau-Help