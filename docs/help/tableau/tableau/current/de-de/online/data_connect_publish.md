---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cba1154eb3ba92484183ad9b5b51950f8256d339e1f36067e2791f4916bc479d
title: Veröffentlichen mit Data Connect
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/de-de/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a016f588e91e00a0b156a932880d4c3f5436e63537d6a809e0eff3cedd751eb7
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Veröffentlichen mit Data Connect

Ab September 2025 ist Tableau Data Connect nicht mehr für neue Bereitstellungen verfügbar. Wir empfehlen Bestandskunden, ihre Data Connect-Bereitstellung zu [Private Connect](https://help.tableau.com/current/online/de-de/private_connect_migrate_from_bridge.htm) oder [Tableau Bridge](https://help.tableau.com/current/online/de-de/data_fresh_sync_section.htm) zu migrieren. Data Connect wird in Zukunft eingestellt.

Data Connect ist ein Produkt, das von Site-Administratoren verwaltet wird. Es kann jedoch Abfragen für alle Benutzer einer Tableau Cloud-Site bedienen. Creator-Benutzer, die Inhalte veröffentlichen, müssen beim Herstellen einer Verbindung zu privaten Netzwerkdaten über Data Connect einige Dinge beachten. Diese Punkte sind unten aufgeführt. Explorer- und Viewer-Benutzer werden Data Connect zwar nutzen, sich jedoch größtenteils nicht bewusst sein, ob es in Gebrauch ist oder nicht.

## Datenbankkonnektivität

Data Connect stellt den Bridge-Client bereit, der Datenbankabfragen bedient. Die in Data Connect verwendeten Bridge-Clients sind individuelle Bereitstellungen von Tableau Bridge unter Linux für Container. Daher unterstützt Data Connect alle Datenbank-Connectoren und Datenbank-Authentifizierungsmuster, die Tableau Bridge unter Linux für Container unterstützt. Weitere Informationen finden Sie unter [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).

Data Connect unterstützt sowohl Live- als auch Extraktdatenquellen.

Data Connect unterstützt nur Datenbanktreiber, die für Linux erstellt wurden. Die Treiber müssen in dem Basis-Image enthalten sein, das Site-Administratoren während der Data Connect-Einrichtung konfigurieren.

## Verwenden von Data Connect zum Abfragen privater Daten

Creator-Benutzer, die mit Data Connect eine Verbindung zu privaten Netzwerkdaten herstellen möchten, müssen dabei [auf die gleiche Weise vorgehen, wie beim Herstellen einer Verbindung zu Daten](https://help.tableau.com/current/pro/desktop/de-de/basicconnectoverview.htm) mit Tableau Desktop und deren Veröffentlichung in Tableau Cloud. Um diese Daten mit Data Connect auf dem aktuellen Stand zu halten, sind zwei zusätzliche Schritte erforderlich:

- Beim Einrichten von Data Connect erstellen Site-Administratoren Pools. Pools definieren die Datenbankdomänen, die Data Connect verwenden wird. Abfragen an diese Datenbankdomäne werden an den Data Connect-Bridge-Client gesendet.
- (Nur veröffentlichte Datenquellen) Datenquellenbesitzer müssen für jede Datenquelle nach deren Veröffentlichung in Tableau Cloud eine weitere Aktion ausführen, um Data Connect zu verwenden.

Nachdem eine Datenquelle veröffentlicht wurde, können Sie die Anmeldeinformationen dieser Datenquelle rotieren und andere Aspekte der Verbindungsinformationen aktualisieren. Siehe [Aktualisieren von Bridge-Verbindungsinformationen](https://help.tableau.com/current/online/de-de/to_sync_client_settings.htm).

- **Verwendung eingebetteter Datenquellen**: Data Connect unterstützt das Abfragen eingebetteter Datenquellen. Die Verwendung veröffentlichter Datenquellen zwecks Skalierung zentralisierter Datenquellen bietet zahlreiche Vorteile. Weitere Informationen finden Sie unter [Verwendung eingebetteter Datenquellen](https://help.tableau.com/current/online/de-de/to_bridge_eds.htm).
- **Einrichten von Aktualisierungszeitplänen**: Data Connect erlaubt es Ihnen, regelmäßige Aktualisierungen von Extraktdaten zu planen. Siehe [Einrichten eines Aktualisierungszeitplans in privaten Netzwerken](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm).
- **Verwalten von E-Mail-Benachrichtigungen**: Wenn von Ihrem Site-Administrator aktiviert, werden Sie E-Mail-Benachrichtigungen über Aktualisierungsfehler für alle Datenquellen, die Sie besitzen, erhalten. Wenn Aktualisierungen für Ihre Datenquellen von Data Connect verwaltet werden, gibt es Unterschiede zu Tableau Cloud dahingehend, was für einen Typ von Benachrichtigungen Sie erhalten werden und was für Benachrichtigungen Sie konfigurieren können. Siehe [Verwalten von E-Mail-Benachrichtigungen für Bridge](https://help.tableau.com/current/online/de-de/to_bridge_eds.htm).

## Beheben von Fehlern aus einzelnen Abfragen

Einzelne Aufträge werden von dem Data Connect-Bridge-Client verarbeitet. Um die zugrunde liegende Ursache zu ermitteln, richten sich die erforderlichen Schritte zur Fehlerbehebung nach dem Benutzerszenario.

Site-Administratoren haben Zugriff auf Daten zu allen Aktualisierungsaufträgen, die von Data Connect bedient werden. Weitere Informationen über den Zugriff auf diese Daten finden Sie unter [Überwachen der Integrität von Data Connect-Abfragen](https://help.tableau.com/current/online/de-de/data_connect_admin.htm#Monitori).

Die Datenquelle „Admin Insights Job Performance“ (Erkenntnisse für Admins – Auftragsleistung) ist besonders hilfreich, um festzustellen, ob Probleme häufig in derselben Datenbank oder bei demselben Data Connect-Agenten auftreten.

Sollte auf einem Knoten ein Problem auftreten, können die Bridge-Clients und die von ihnen ausgeführten Abfragen fehlschlagen. Informationen zur Behebung von Fehlern bei der Knotenintegrität finden Sie unter [Fehlerbehebung bei der Dienstinitialisierung und -integrität](https://help.tableau.com/current/online/de-de/data_connect_admin.htm#Troubles).

### Fehler bei Live-Abfragen

Live-Abfragefehler treten auf, wenn ein Benutzer ein Dashboard mit einer Live-Datenquelle öffnet, die für die Verwendung von Data Connect konfiguriert ist. Diese Fehler zeigen an, dass ein Problem mit der Verbindung zu der Datenbank vorliegt. Allgemeine Schritte zur Fehlerbehebung finden Sie unter [Identifizieren von Ursachen für Probleme bei Live-Abfragen](https://help.tableau.com/current/online/de-de/to_bridge_troubleshoot.htm#livequery).

### Fehler bei Extraktaktualisierungen

Besitzer von Datenquellen erhalten E-Mail-Benachrichtigungen, wenn die Aktualisierung eines Extrakts nicht erfolgreich ist. Diese E-Mail-Benachrichtigungen werden Fehlermeldungen enthalten, die beim Beheben des Problems hilfreich sein können. Weitere Informationen dazu, wie Datenquellenbesitzer Probleme bei ihren Aufträgen beheben können, finden Sie unter [Identifizieren von Ursachen für Probleme bei geplanten Aktualisierungen](https://help.tableau.com/current/online/de-de/to_bridge_troubleshoot.htm#refresh).