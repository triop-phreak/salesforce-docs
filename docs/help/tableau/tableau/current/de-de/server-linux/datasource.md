---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f80d148cbbf5a72fc656abcc0865e87a540b87eb570bb253a14b06670e0d18af
title: Tableau Server-Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 661bb4c98339a9d52d8621c61b521644f2b9431e6fcd15666509e65b4a029804
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Datenquellen

Wenn Ihre Tableau-Benutzer Datenverbindungen freigeben möchten, die sie definiert haben, können sie Datenquellen in Tableau Server veröffentlichen. Wenn eine Datenquelle auf dem Server veröffentlicht wird, können andere Benutzer von ihrer eigenen Arbeitsmappe aus eine Verbindung zu der veröffentlichten Datenquelle herstellen. Wenn die Daten in der Tableau-Datenquelle aktualisiert wird, werden die Änderungen von allen Arbeitsmappen übernommen, die mit ihr verbunden sind.

Suchen Sie nach Tableau Server für Windows? Informationen finden Sie unter [Tableau Server-Datenquellen](https://help.tableau.com/current/server/de-de/datasource.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.").

Eine Tableau Server\-Datenquelle besteht aus Metadaten, die Folgendes beschreiben:

- **Verbindungsinformationen**: legt fest, ob sich die Daten in einer Live-Datenbank oder einem Extrakt befinden und welche dieser Daten in Tableau geladen werden sollen.
- **Anpassung und Bereinigung**: beinhaltet Informationen, die eine effiziente Nutzung der Daten ermöglichen. Beispielsweise Berechnungen, Sätze, Gruppen, Partitionen, Parameter, Formatierung benutzerdefinierter Felder usw.
- **Datenzugriff und Aktualisierungsanweisungen**: beinhaltet den Speicherort des zugrunde liegenden Datenbankservers (vor Ort oder in der Cloud), Netzwerkpfade für dateibasierte Daten, Sicherheitsinformationen wie Anmeldeinformationen oder Zugriffstokens und andere zugehörige Informationen.

Neben der Möglichkeit, Ihren Benutzern zu helfen, die Konsistenz und Zuverlässigkeit ihrer Daten sicherzustellen, bietet die Nutzung von Tableau-Datenquellen auch Vorteile für Sie als Administrator. Da sich mehrere Arbeitsmappen mit einer Datenquelle verbinden können, können Sie die Ausbreitung von Datenquellen minimieren und so weniger Speichernutzung und kürzere Verarbeitungszeiten erzielen. Wenn eine Arbeitsmappe heruntergeladen wird, die eine Verbindung zu einer Tableau-Datenquelle mit einer Extraktverbindung herstellt, verbleibt der Extrakt auf dem Server, wodurch sich der Datenverkehr über das Netzwerk verringert. Sollte eine Verbindung einen Datenbanktreiber benötigen, müssen Sie den Treiber nur auf dem Server und nicht auf dem Computer von jedem Benutzer installieren und auf dem aktuellen Stand halten. Bei Verwendung von Tableau Cloud sind alle unterstützten Treiber für auf Ihrer Site veröffentlichte Datenquellen verfügbar.

## Verwalten von Datenquellen

Sie können einige oder alle Verwaltungsaufgaben für eine Datenquelle ausführen, sofern Sie über eine der folgenden Zugriffsstufen verfügen:

- Site oder Serveradministrator
- Projektleiter oder Inhaber des Projekts, in dem die Datenquelle veröffentlicht wurde
    
    Der vollständige Projektleiterzugriff ist nur bei einigen Site-spezifischen Rollen verfügbar. Informationen dazu finden Sie unter [Verwaltung auf Projektebene](https://help.tableau.com/current/server-linux/de-de/projects.htm#project-admin).
- Inhaber der Datenquelle

Sie können möglicherweise nicht auf alle Verwaltungsaufgaben zugreifen, es sei denn, Sie sind ein Site- oder Serveradministrator. Beispiel: Wenn das Menü „Berechtigungen“ nicht verfügbar ist, sind wahrscheinlich die Projektberechtigungen gesperrt, wodurch das Festlegen von Berechtigungen für einzelne Arbeitsmappen und Datenquellen verhindert wird.

**Tipp:** Als Best Practice hat sich bewährt, eine Person oder ein Team mit der Verwaltung aller Datenquellen zu betrauen, die für ein Projekt oder die ganze Site veröffentlicht wurden, sodass für die Wartung aller Datenquellen die gleichen Richtlinien Anwendung finden.

Gehen Sie wie folgt vor, um Verwaltungsaufgaben durchzuführen, auf die Sie zugreifen können:

1. Melden Sie sich bei der Site an, und wählen Sie auf der Registerkarte Inhalt Untersuchen > Datenquellen aus.
2. Wählen Sie für eine Datenquelle das Menü Aktionen (…) aus.
    
    ![](/tableau/current/de-de/server-linux/de-de/Img/data_source_actions_server.png)

- Neue Arbeitsmappe oder Download: Erstellen Sie in der Browser-Umgebung eine neue Arbeitsmappe, die eine Verbindung mit dieser Datenquelle herstellt. Alternativ können Sie die Datenquelle auch herunterladen, um sie lokal zu verwenden.
- **Tags:** Entfernen oder fügen Sie Keyword-Tags hinzu. Tags bestehen aus einem oder mehreren kommagetrennten Wörtern.
- Verschieben: Verschieben Sie eine Datenquelle von einem Projekt in ein anderes. Dies erfordert bestimmte Einstellungen für das jeweilige Projekt. Informationen dazu finden Sie unter [Anforderungen für das Verschieben von Assets](https://help.tableau.com/current/server-linux/de-de/projects_add.htm#move-perms).
- **Berechtigungen:** Zeigen Sie Berechtigungen an oder bearbeiten Sie diese. Berechtigungen legen fest, welche Benutzer oder Gruppen eine Verbindung mit der Datenquelle herstellen, sie ändern oder herunterladen können. Wenn diese Aktion nicht verfügbar ist, sind möglicherweise die Projektberechtigungen gesperrt, und Einstellungen können nur von dem Projektleiter oder Administrator geändert werden.
- **Ändern des Besitzers:** Eine Person, die Besitzer ist, verfügt über vollständige Zugriffsberechtigungen.
- **Aktualisieren von Extrakten:** Wenn eine Datenquelle ein Extrakt enthält, können Sie das Extrakt zu einem Aktualisierungszeitplan hinzufügen.
    
    Weitere Informationen finden Sie unter [Aktualisieren von Daten gemäß Zeitplan](https://help.tableau.com/current/server-linux/de-de/schedule_add.htm).
- **Anzeigen des Änderungsverlaufs der Datenquelle**
- **Löschen:** Das Löschen einer Datenquelle wirkt sich auf mit der Datenquelle verbundene Arbeitsmappen aus. Vergewissern Sie sich daher vor dem Löschen einer Datenquelle, dass keine mit der Datenquelle verbundenen Arbeitsmappen vorhanden sind, oder bearbeiten Sie die betreffenden Arbeitsmappen so, dass sie eine andere Datenquelle verwenden.

Bei Datenquellen, die Proxy-Verbindungen sind, können Administratoren darüber auf dem Laufenden bleiben, wie sich Benutzer bei der Datenbank authentifizieren und ob passende Treiber installiert sind. Informationen dazu finden Sie unter [Datenbanktreiber](https://help.tableau.com/current/server-linux/de-de/dbdriver.htm) und [Datensicherheit](https://help.tableau.com/current/server-linux/de-de/security_data.htm).

## Einschränkungen

Veröffentlichte Datenquellen fungieren häufig als kuratierte und vertrauenswürdige Datenquellen. Daher gibt es Einschränkungen dazu, wie diese geändert und verwendet werden können.

Aliase und Berechnungen können nicht bearbeitet werden.

- Auch können keine neuen Aliase erstellt werden. Felder können dupliziert und die Kopie mit einem Alias versehen werden.
- Es können neue Berechnungen erstellt werden. Vorhandene Berechnungen können ebenfalls kopiert und die Kopie bearbeitet werden.

Beziehungen und Verknüpfungen können nicht bearbeitet werden.

Veröffentlichte Datenquellen können nicht in Verknüpfungen oder Beziehungen verwendet werden.

- Verwenden Sie Verschmelzungen, um veröffentlichte Datenquellen zu kombinieren.