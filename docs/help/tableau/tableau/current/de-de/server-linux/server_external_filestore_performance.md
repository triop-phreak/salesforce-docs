---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd80202bab5622dbe9ee3c742a5fd66715fd63315b986a7ab5103dfd640e1265
title: Leistungsüberlegungen für den externen Dateispeicher
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ba923e50653548a74517d5029b1300b291a209f49387196f7a9086ea3bfc1c6
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Leistungsüberlegungen für den externen Dateispeicher

In diesem Thema werden die zu berücksichtigenden Faktoren aufgeführt, wenn Sie einen externen Dateispeicher verwenden. Dadurch wird sichergestellt, dass Sie die optimale Leistung erzielen.

In diesem Szenario, in dem der Dateispeicher außerhalb von Tableau Server konfiguriert ist, speichern Sie die Extrakte auf einer Netzwerkfreigabe. Dies bedeutet, dass Tableau Server über das Netzwerk auf diese Daten zugreift. Um eine optimale Leistung zu gewährleisten, wird Folgendes empfohlen:

- Verwenden Sie ein Speichersystem der Enterprise-Klasse, um Zuverlässigkeit und hohe Datenzugriffsleistung zu gewährleisten.
- Das Speichersystem unterstützt ausreichend Lese-IOPS:
    - Verwenden Sie Solid-State-Laufwerke. Wenn die Verwendung von Spinning-Laufwerken die einzige Option ist, verwenden Sie das schnellste Laufwerk und möglichst viele.
- Die Netzwerkinfrastruktur unterstützt Folgendes:
    
    - Mindestens 10 GB Ethernet zur Unterstützung von Hochgeschwindigkeits-Datenübertragungen zwischen Tableau Server und dem Speichersystem.
    - Nicht mehr als 10 Millisekunden Speicherlatenz zwischen Tableau Server und dem Speichersystem.
    
    Die oben genannten Empfehlungen basieren auf Tests, die vom Tableau-Team durchgeführt wurden. Ihre Anforderungen und Leistung können variieren. Es wird dringend empfohlen, eigene Benchmarks zu erstellen, um die Leistung zu bewerten und den Ressourcenbedarf zu ermitteln.
    
    Berücksichtigen Sie beim Erstellen von Benchmarks die Gesamtleistung von Tableau Server mit Arbeitsmappenladezeiten als eine der wichtigsten Metriken. Dies ist von besonderer Relevanz für diese Konfiguration, da der externe Dateispeicher hauptsächlich extraktbasierte Arbeitsmappen beeinflusst.
    
    Für die Erstellung Ihrer Benchmarks können Sie [Tabjolt](https://github.com/tableau/tabjolt) verwenden.

## Wer kann dies tun?

Tableau Server-Administratoren überwachen die Leistung von Tableau Server. Es gibt jedoch Netzwerk-, Hardware- und Speicherelemente, die möglicherweise Zugriff benötigen, um Konfigurationsänderungen an diesen Ressourcen vorzunehmen. Sie können auch mit Ihrem Netzwerkadministrator zusammenarbeiten, um Änderungen vorzunehmen, wenn Sie keinen Zugriff auf diese Ressourcen haben.