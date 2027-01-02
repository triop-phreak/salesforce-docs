---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 339424c5b026c5a936e25ddca0ca65398e72fdc87575d91dfe5fdfa48af31e99
title: Data Connect für private Netzwerkdaten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/data_connect_intro.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3610495e1009f16e5fcaf9bbe9e5994773453dae75cc327603e112ec59cc2c81
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Data Connect für private Netzwerkdaten

Ab September 2025 ist Tableau Data Connect nicht mehr für neue Bereitstellungen verfügbar. Wir empfehlen Bestandskunden, ihre Data Connect-Bereitstellung zu [Private Connect](https://help.tableau.com/current/online/de-de/private_connect_migrate_from_bridge.htm) oder [Tableau Bridge](https://help.tableau.com/current/online/de-de/data_fresh_sync_section.htm) zu migrieren. Data Connect wird in Zukunft eingestellt.

Data Connect ist ein kostenpflichtiger Subscription-Dienst, der Tableau Cloud Enterprise- und Tableau+-Kunden zur Verfügung steht. Nachdem Sie Data Connect erworben haben, wird der Site-Administrator in der Lage sein, den Dienst auf der Einstellungsseite von Tableau Cloud zu konfigurieren.

Tableau Bridge bietet eine Möglichkeit, auf private Netzwerkdaten zuzugreifen, die sich hinter einer Unternehmensfirewall befinden oder in einer virtuellen privaten Cloud gesperrt sind. Nachdem eine Verbindung zu Tableau Cloud hergestellt wurde, fragt Bridge Ihre lokalen Daten ab, wenn Anfragen eingehen, und sendet die privaten Ergebnisse zurück an Tableau Cloud.

Ähnlich wie Tableau Bridge bietet Data Connect Zugriff auf private Netzwerkdaten, stellt dabei jedoch eine remote verwaltete, überwachte und optimierte Lösung bereit, mit der Sie eine Verbindung zu Ihren lokalen Daten herstellen können.

![Verschiedene Komponenten der Data Connect-Umgebung und die Verantwortung für die Verwaltung dieser Komponenten.](/tableau/next/de-de/online/de-de/Img/data_connect-security_656x447.png)

Data Connect funktioniert nach dem Modell der geteilten Verantwortung. Bei diesem Modell stellen Sie die Rechenressourcen bereit, die aus einem Data Connect Kubernetes-Cluster bestehen, der in Ihrer Umgebung gehostet wird, und Tableau ist für die Verwaltung des Clusters verantwortlich. Tableau reduziert den Verwaltungsaufwand durch die Remoteverwaltung, -überwachung und -wartung des Kubernetes-Clusters. Durch die Möglichkeit, Abhilfemaßnahmen durchzuführen, um eine kontinuierliche Verfügbarkeit zu gewährleisten, macht Tableau die Überwachung des Datenverkehrs und des Verbindungsstatus überflüssig. Um außerdem Latenzen zu reduzieren und Netzwerküberlastungen zu verringern, können Sie mit Data Connect das Rechenzentrum sowie die Edge-Standorte und -Umgebungen bestimmen, die Ihren Leistungsanforderungen am besten entsprechen.

## Andere Artikel in diesem Abschnitt