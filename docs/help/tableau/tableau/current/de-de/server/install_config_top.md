---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a76307e82073c02844ec561df0b8868e6e39d30414cbf8b26d9dfe48ea3140ed
title: Installieren und Konfigurieren von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/de-de/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4832bd07b9f7a439e4ae701ae48b7760011372f78ab77a2c8c8ca0b3b6ef297f
description: Install and configure Tableau Server, including the initial node setup.
---
[Zum Hauptinhalt springen](#main-content)

# Installieren und Konfigurieren von Tableau Server

Die unten auf dieser Seite referenzierten Themen enthalten eine Beschreibung zum Installieren und Konfigurieren von Tableau Server. Wenn Sie eine verteilte Bereitstellung (Cluster) installieren, führen Sie die Schritte in diesem Thema zum Installieren des ersten Knotens aus. Informationen zur Installation weiterer Knoten finden Sie unter [Verteilte Tableau Server-Installationen mit Hochverfügbarkeit](https://help.tableau.com/current/server/de-de/distrib_ha.htm).

Nach dem Ausführen der Installation müssen Sie das Setup fortsetzen, indem Sie eine Lizenz aktivieren, Tableau Server registrieren und verschiedene Einstellungen, einschließlich der Authentifizierung, konfigurieren.

## Welche Version installieren Sie bzw. auf welche aktualisieren Sie?

Ab Tableau Server unter Windows Version 2019.4.0 wird ein neues Setup-Programm zur Installation und zum Upgrade von Tableau Server verwendet. Wenn Sie eine Installation oder ein Upgrade **auf** Version 2019.3.x oder niedriger durchführen, finden Sie entsprechende Anweisungen in der Hilfe für Server 2019.3.

## Weitere Installationsmethoden

Zum Installieren von Tableau Server können Sie einige alternative Methoden anwenden.

- Informationen zu einem schnellen Startverfahren zum Installieren von Tableau Server in einer anderen Umgebung als einer Produktionsumgebung finden Sie unter [Schnellstartinstallation](https://help.tableau.com/current/server/de-de/jumpstart.htm).
- Die in diesem Installationsabschnitt enthaltenen Themen beschreiben die Installation von Tableau Server unter Windows mithilfe des interaktiven Installationsprogramms. Wenn Sie Tableau Server mithilfe einer Befehlszeile installieren möchten, schlagen Sie unter [Automatisierte Installation von Tableau Server](https://help.tableau.com/current/server/de-de/automated_install_windows.htm) nach.
- Wenn Sie Tableau Server in einer Umgebung ohne Internetverbindung installieren, schlagen Sie unter [Installieren von Tableau Server in einer nicht vernetzten Umgebung (Air-Gapped)](https://help.tableau.com/current/server/de-de/install_air_gapped.htm) nach.
- Sie können Tableau Server auch in verschiedenen Cloud-Plattformen installieren. Siehe [Selfhosting von Tableau Server in einem Public-Cloud-Dienst](https://help.tableau.com/current/server/de-de/ts_tableau_server_cloud_overview.htm).

## Validierung Ihres Serverbereitstellungsplans

Bevor Sie die Installation einer neuen Tableau Server-Bereitstellung in Ihrem Unternehmen angehen, müssen Sie sorgfältig abwägen, welche Optionen Sie haben. Für die meisten Unternehmen wird Tableau Cloud als Analytiklösung zuverlässiger, leistungsfähiger und kostengünstiger als eine lokal betriebene Bereitstellung von Tableau Server sein. Informationen über die Brauchbarkeit von Tableau Cloud für Ihr Unternehmen finden Sie in dem Blogbeitrag [Should I move my analytics to the cloud?](https://www.tableau.com/de-de/blog/should-i-move-my-analytics-cloud) (Sollten wir unsere Analytik in die Cloud verlegen?).

Sie nutzen bereits Tableau Server und möchten zu Tableau Cloud migrieren? Dann lesen Sie das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm).

## Voraussetzungen

Für die Installation von Tableau Server benötigen Sie einen Computer, der den Hardware-Anforderungen entspricht. Sie erhalten eine Informationsmeldung, wenn Ihr Computer die Mindestanforderungen, jedoch nicht die empfohlenen Mindestanforderungen erfüllt. In diesem Fall ist Ihre Computer-Hardware für eine Testinstallation von Tableau ausreichend, jedoch nicht für eine Produktionsumgebung geeignet. Weitere Informationen finden Sie unter [Vor der Installation ...](https://help.tableau.com/current/server/de-de/requ.htm).

## Installationsschritte

Die folgenden Schritte beschreiben, wie Sie Tableau Server auf einem einzelnen Computer installieren. Führen Sie die Schritte aus, um Tableau Server in einer Bereitstellung mit einem einzelnen Computer zu installieren. Führen Sie die Schritte aus, um den ersten Knoten in einer Tableau Server-Bereitstellung mit mehreren Knoten zu installieren. Führen Sie die Schritte der Reihenfolge nach aus.

1. [TSM installieren](https://help.tableau.com/current/server/de-de/setup.htm)
2. [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate.htm)
3. [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server/de-de/config_general.htm)
4. [Hinzufügen eines Administratorkontos](https://help.tableau.com/current/server/de-de/startup.htm)

## Andere Artikel in diesem Abschnitt