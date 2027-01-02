---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 232fd486e7f11f03f16d13c241573e721cbceaed228805be470dd19bf0829291
title: Handbuch für die manuelle Migration nach Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 575d4c78c33551767c71c506cdcdb044dd4bab2b582d796901da45a20bda95d6
description: In diesem Handbuch wird erläutert, wie Sie Ihre Tableau Server-Bereitstellung manuell nach Tableau Cloud migrieren
---
[Zum Hauptinhalt springen](#main-content)

# Handbuch für die manuelle Migration nach Tableau Cloud

In diesem Handbuch wird erläutert, wie Sie Ihre Tableau Server-Bereitstellung manuell nach Tableau Cloud migrieren.Kurz gesagt, dieses Handbuch ist nützlich für Administratoren, die einen Tableau Server mit weniger als 100 Benutzern ausführen und mit einem vollständig manuellen Selfservice-Migrationsprozess vertraut sind.

Wenn Ihre Benutzeranzahl deutlich höher liegt und Ihre Datenanforderungen komplexer sind, wäre es vielleicht besser, die Migration nach Tableau Cloud in Zusammenarbeit mit [professionellen Dienstleistern oder erfahrenen Migrationspartnern](https://www.tableau.com/de-de/solutions/tableau-migration) durchzuführen.Weiter unten enthält dieses Thema Anleitungen zur Planung Ihrer Migration.

Aber lassen Sie uns zunächst sicherstellen, dass Sie verstehen, warum der Wechsel zu Tableau Cloud wahrscheinlich der richtige Zug für Ihr Unternehmen ist.

## Warum eine Migration sinnvoll sein kann

Wenn Sie einen einzelnen Tableau Server für eine kleine Gruppe von Benutzern ausführen, ist es fast unmöglich, dass ein Wechsel nach Tableau Cloud nichts bringt.Als Erstes wären da Zeiteinsparungen zu nennen, die für die meisten immer willkommen sein sollten.Und wenn Sie ein Datenwissenschaftler oder -analyst sind, der gar nicht damit gerechnet hat, eine Tableau Server-Installation auszuführen, migrieren Sie und kehren Sie zu Ihren Daten zurück!

Wie sieht es bei größeren Organisationen aus?Wenn Ihre Organisation mehr als 100 Benutzer hat, profitieren Sie zweifellos auch von Kosten- und Zeiteinsparungen im großen Maßstab.Tableau Cloud ist für den Einsatz in großen Organisationen konzipiert, dieses Handbuch jedoch nicht.Wenn Sie eine größere Organisation migrieren möchten, schauen Sie bei [Tableau Cloud-Migration](https://www.tableau.com/de-de/solutions/tableau-migration) vorbei. Hier erfahren Sie mehr über die Zusammenarbeit mit professionellen Dienstleistern oder einem erfahrenen Migrationspartner.

Für viele Organisationen wird Tableau Cloud schneller, zuverlässiger und weniger aufwändig als alles sein, was Sie bislang tun, um Ihren Tableau Server am Laufen zu halten.Sie müssen sich nie wieder einem Hauptversions-Upgrade oder auch einem Wartungsversions-Update stellen (was bekanntlich nur ein Upgrade ist, das Ihnen unter einem anderen Namen untergeschoben wird).Tableau Cloud wird immer in der aktuellen Version mit den neuesten Features ausgeführt.Zuverlässigkeit und Leistung sind quasi "eingebaut".Nach dem Migrationsprozess werden Sie Ihre Zeit mit Tableau Cloud damit verbringen, Benutzer und Daten zu verwalten.Das ist alles.Sie werden keine Dienstfehler beheben, keine Protokolle durchsuchen und ganz bestimmt nicht ständig irgendetwas neu starten müssen.

Wenden Sie sich an Ihren Account Manager, um festzustellen, wie hoch die Kosten für die Unterstützung Ihrer Benutzer sind.Denken Sie bei der Bewertung der Gesamtkosten daran, dass die einzelne Kennzahl der Lizenzkosten pro Benutzer keinen direkten Vergleich zwischen SAAS und dem Selbsthosting eines Servers ermöglicht.Dieser Vergleich fällt besonders dürftig aus, wenn Sie die für die Verwaltung von Tableau Server aufgewendete Zeit und die Kapitalkosten für die Aktualisierung oder Anmietung von Hardware nicht mit einbeziehen.Die jährlichen Kosten für den Betrieb eines einzelnen Servers in der Cloud können mehr als 10.000 US-Dollar pro Jahr betragen.Und natürlich muss jede Analyse auch Ihre Personalkosten für Wartung, regelmäßige Updates und Fehlerbehebung beinhalten.

### Tauchen Sie tiefer ein

- Eine schnelle und relevante Evaluierung eines Umstiegs nach Tableau Cloud finden Sie in dem Blogbeitrag [Should I Move My Analytics to Tableau Cloud?](https://www.tableau.com/de-de/blog/should-i-move-my-analytics-cloud) (Sollte ich meine Analysen in die Tableau Cloud verschieben?)
- Weitere Informationen zu den Vorteilen des Wechsels von lokal oder selbst gehostet zu Tableau Cloud finden Sie im Forschungsartikel von GigaOm: [CxO Decision Brief: SaaS Business Intelligence Platforms](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms).
- Eine Fallstudie zu Kosteneinsparungen und Leistungsverbesserungen in der Praxis finden Sie unter [Die Splunk-Migration zu Tableau Cloud eliminiert den Aufwand für die Serveradministration und sorgt für eine bessere Dashboard-Leistung](https://www.tableau.com/de-de/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead).

## Wann eine Migration nicht sinnvoll ist

Die folgende Liste beschreibt Szenarien, in denen es sinnvoll ist, dass Sie weiter Ihre eigene Instanz von Tableau Server verwalten, anstatt zu migrieren.Wir sind bestrebt, Tableau Cloud kontinuierlich zu verbessern, und werden diese Liste aktualisieren, sobald wir neue Features veröffentlichen, um diese Lücken zu schließen.Es ist jedoch wichtig, dass Sie überprüfen, ob Tableau Cloud Ihre Anforderungen erfüllt, bevor Sie sich für eine Migration entscheiden.Bitte stellen Sie sicher, dass Sie Ihre Anforderungen validieren, bevor Sie mit einer Migration fortfahren.

- **Vorschriften und Datenaufbewahrung:** Ihr Unternehmen ist in einem Bereich tätig, der regulatorische Anforderungen (z. B. FedRAMP, PCI usw.) oder Anforderungen bezüglich des Ortes der Datenaufbewahrung erfüllen muss, die Tableau Cloud noch nicht erfüllt.Bitte [sehen Sie sich unsere Liste der Punkte an, die wir derzeit erfüllen](https://compliance.salesforce.com/en/services/tableau-cloud) und schauen Sie regelmäßig vorbei, um zu erfahren, wann neue Zertifizierungen verfügbar sind.
- **Datenquellen:** Ihre Organisation nutzt eine Datenlösung, die mit Tableau Cloud nicht funktioniert, von Tableau Bridge nicht unterstützt wird oder bei der es Ihnen aus anderen Gründen nicht möglich ist, die Daten auf kompatible Weise zu extrahieren.Beispiele für solche Datenquellen sind unter anderem Cube-Datenquellen, benutzerdefinierte Connectoren, gepackte Tableau-Connector-Dateien (.taco).Das nächste Thema, [Planen Ihrer Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm), führt Sie durch die verschiedenen unterstützten Datenquellen und Optionen, die in Tableau Cloud verfügbar sind.Sie können auch kostenlos die [Bewertung der technischen Bereitschaft für die Tableau-Cloud-Migration](https://exchange.tableau.com/products/921) herunterladen, um zu sehen, welche Datenquellen Sie derzeit verwenden und ob sie in Tableau Cloud unterstützt werden.
- **Site-Kapazität:** Wenn Sie mehr als 1 Terabyte Daten haben, lesen Sie [Advanced Management for Tableau Cloud](https://help.tableau.com/current/online/de-de/itm_intro.htm).Ansonsten überprüfen Sie die [Tableau Cloud-Site-Kapazität](https://help.tableau.com/current/online/de-de/to_site_capacity.htm), um eine eventuell notwendige Konsolidierung zu optimieren.Der [Bewertung der technischen Bereitschaft für die Tableau-Cloud-Migration](https://exchange.tableau.com/products/921) kann Ihnen dabei helfen, Assets zu identifizieren, die einer Konsolidierung bedürfen.
- **Authentifizierung:** Wenn Sie LDAP für einen externen Identitätsspeicher, Kerberos-Authentifizierung oder delegierte Kerberos-Authentifizierung benötigen.
- **Datenmanagement:** Tableau Prep-Schemata werden von Tableau Bridge nicht unterstützt.Wenn Sie automatisierte Datenaktualisierungen mit Tableau Prep-Schemata für Daten benötigen, die sich hinter einem privaten Netzwerk befinden, lesen Sie [Ausführen von Tableau Prep Conductor-Schemata mit lokalen Daten in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=de-de).Tableau Prep-Schemata mit Python werden ebenfalls nicht von Tableau Bridge unterstützt.

## Zielgruppe

Dieses Handbuch wurde für Personen oder Teams geschrieben, die die Migration zu Tableau Cloud durchführen sollen.Das Handbuch ist für Tableau Server-Installationen mit 100 oder weniger Benutzern konzipiert.Dieses Handbuch beschreibt einen schrittweisen, manuellen Prozess, um Ihre Organisation innerhalb von ein bis zwei Wochen von Tableau Server auf eine voll funktionsfähige Site in Tableau Cloud zu verlegen.

Nachdem Sie die zentralen Verwaltungsfunktionen (Identität/Benutzer, Site-Konfiguration, Authentifizierung, Datenverbindung usw.) in Tableau Cloud migriert und erstellt haben, kann der Großteil der Inhaltsmigration gemeinsam mit den Creator-Benutzern in Ihrer Organisation durchgeführt werden.Ein "Creator" ist ein Benutzer, der über eine rollenbasierte Creator-Lizenz verfügt.Je nach Ihren Zielstellungen können entweder Sie (der Administrator) oder Ihre Creator-Benutzer Inhalte migrieren.Aus diesem Grund haben wir eine Vielzahl von Inhalten mit Bezug auf Migration erstellt, auf die Sie Ihre Creator-Benutzer verweisen können.Benutzer, die Inhalte migrieren, benötigen eine Creator-Lizenz und Zugriff auf [Tableau Desktop](https://www.tableau.com/de-de/products/desktop).Wenn die Ersteller Tableau Prep-Flows migrieren, muss auch Tableau Prep Builder installiert sein.

## Nach der Migration

In diesem Handbuch werden wir unser Bestes tun, um so viel wie möglich von der Tableau Cloud-Plattform zu behandeln, aber es gibt einige Features, die Administratoren nicht für ihre Endbenutzer einrichten können.So müssen Benutzer einige Aktualisierungen an ihren Inhalten vornehmen, nachdem eine Migration abgeschlossen ist.Es gibt auch einige Features, die besser in Tableau Cloud neu erstellt werden sollten, um die Cloud-native Funktionalität nutzen zu können.

### Funktionsunterschiede in Tableau Cloud

Wie bereits erwähnt, ist die Ausführung von Tableau Cloud im Vergleich zur Verwaltung Ihres eigenen Tableau-Servers aus administrativer Sicht viel weniger arbeitsintensiv.Eine zusammengefasste Liste der Funktionsunterschiede finden Sie im Tableau Server-Hilfethema _Technische Überlegungen für die Migration von Tableau Server zu Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/de-de/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/migrate_server_to_cloud_overview.htm)).Nachfolgend sind einige der häufigsten Artikel aufgeführt.

- In Tableau Cloud haben Sie als Administrator keinen direkten Zugriff darauf das _Tableau Server-Repository_ ([Windows](https://help.tableau.com/current/server/de-de/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/server_process_repository.htm)).Stattdessen können Sie die [Erkenntnisse für Admins](https://help.tableau.com/current/online/de-de/adminview_insights_manage.htm) verwenden, um zu verstehen, was in Ihrer Tableau-Umgebung vor sich geht (einschließlich des aktuellen Lizenzstatus und der aktuellen Leistung).
- Gastzugriff ist für Tableau Cloud nicht verfügbar.Verwenden Sie stattdessen [Verbundene Anwendungen](https://help.tableau.com/current/online/de-de/connected_apps.htm), um den Zugang zu erweitern.
- Obwohl die Möglichkeit zur Eingabe benutzerdefinierter Schriftarten nicht vollständig unterstützt wird, steht für die Verwendung mit veröffentlichten Inhalten eine Reihe von Google Fonts zur Verfügung.
- Tableau Cloud verwendet für die Verwaltung ein Mandanten- und Sitemodell.Mithilfe von [Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_intro.htm) können Sie auf Ihrem Mandanten mehrere Sites erstellen, ähnlich wie auf Tableau Server.Standardmäßig können Sie bis zu 3 Tableau Cloud-Sites erstellen.Diese Kapazität erhöht sich je nach der von Ihnen erworbenen Tableau-Edition – bis zu 10 Sites mit [Enterprise](https://help.tableau.com/current/online/de-de/to_tab_enterprise_features.htm) und maximal 50 Standorte mit [Tableau+](https://help.tableau.com/current/online/de-de/to_tab_plus_features.htm).

Führen Sie die [Bewertung der technischen Bereitschaft für die Tableau-Cloud-Migration](https://exchange.tableau.com/products/921) aus, um zu sehen, ob es Anwendungsfälle gibt, die vor der Migration zu Tableau Cloud möglicherweise angepasst werden müssen.

### Aufgaben, die von Endbenutzern durchgeführt werden müssen

Es gibt einige Features, die Administratoren nicht für ihre Endbenutzer einrichten können oder für die eine manuelle Neukonfiguration erforderlich ist.Wir haben eine vollständige Liste separat als [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm) verfügbar gemacht, die Sie direkt an Ihre Benutzer weitergeben können. Diese Aufgaben beinhalten Folgendes:

- Webhooks
- Aktualisierungen von Einbettungslösungen
- Aktualisieren von REST API-Skripten
- Konfigurieren von Analyse-Erweiterung

## Versionskompatibilität

 Im Allgemeinen basiert unsere Dokumentation auf einem Vergleich der letzten Version mit der aktuellen Version von Tableau Server. Aber da es sich bei dem in diesem Handbuch behandelten Prozess nicht um eine programmgesteuerte oder automatisierte Migration handelt, sehen wir keine Probleme bei der Migration von älteren Versionen von Tableau Server zu Tableau Cloud.Genau genommen handelt es sich bei dem in diesem Handbuch beschriebenen Prozess eher um eine Portierung als um eine Migration, wenn es um administrative Konfigurationen geht.

## Lizenzierung

Tableau Cloud verwendet rollenbasierte Abonnementlizenzierung.Tableau Server unterstützt rollenbasierte Abonnementlizenzierung und ältere Preismodelle.Wenn Sie ein anderes (früheres) Lizenzmodell verwenden, wenden Sie sich bitte an Ihr Tableau-Account-Team, um Ihre Lizenzierung in ein rollenbasiertes Abonnement umzuwandeln.

## Zusätzliche Unterstützung

Nachdem Sie sich diese Unterlagen durchgelesen haben, entscheiden Sie sich vielleicht dafür, die manuelle Migration nicht selbst vorzunehmen und sie lieber einem Experten zu überlassen.Wenden Sie sich in diesem Fall bitte an einen unserer [erfahrenen Migrationspartner](https://www.tableau.com/de-de/solutions/tableau-migration#partner), um zu erfahren, wie diese Ihnen bei der Migration zu Tableau Cloud helfen können.

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm)
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2.htm)
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part3.htm)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part4.htm)
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm)
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part6.htm)
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm)