---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d87f58969bd43f64d792db91f5445dd5cc1f201f508cfc9b8be2afe591b3487
title: Beispiele für Helm-Diagramme
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86026826ad8a3151e5ce750d93c2ed918a7b5560bdcdf86428f5a88223faee66
description: "Wichtig: In dieser Dokumentation wird davon ausgegangen, dass Sie sich mit Helm und Helm-Diagrammen auskennen, und es wird nicht versucht, detaillierte, präskriptive Beispiele zu liefern"
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Helm-Diagramm – Beispiele

**Wichtig**: In dieser Dokumentation wird davon ausgegangen, dass Sie sich mit Helm und Helm-Diagrammen auskennen, und es wird nicht versucht, detaillierte, präskriptive Beispiele zu liefern. Die Dokumentation ist für Kunden gedacht, die sowohl mit Tableau Server als auch mit Helm und Helm-Diagrammen vertraut sind.

## Einführung

Dieses Dokument enthält Beispiele für das Bereitstellen von Tableau Server mithilfe eines Helm-Diagramms in verschiedenen Konfigurationen und Szenarien.

## Helm-Diagramm – Download und Vertrieb

Die Helm-Diagramme werden als Teil des Einrichtungstools für Tableau Server in einem Container (`tableau-server-container-setup-tool-<version>.tar.gz`) ausgeliefert und können von der [Tableau Server-Downloadseite](http://tableau.com/de-de/support/releases/server/latest) heruntergeladen werden.

Nach dem Extrahieren befinden sich die erforderlichen Helm-Diagramm-Dateien im Verzeichnis `helm/tableau`.

## Beispiel 1: Einzelner Knoten mit NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Beispiel 2: Mehrere Knoten mit LoadBalancer (drei Worker)

Verwenden Sie für Bereitstellungen mit mehreren Knoten `worker.replicaCount ≥ 1`, wobei die Zahl die Anzahl der Workers angibt. Im folgenden Beispiel werden drei Worker verwendet.

deploymentMode: "multinode"  
primary:  
  replicaCount: 1  
worker:  
  replicaCount: 3  
service:  
  primary:  
    type: LoadBalancer  
persistence:  
  bootstrap:  
    enabled: true  
    accessMode: ReadWriteMany  
secrets:  
  licenseKey: "YOUR-LICENSE-KEY"

### Beispiel 3: Produktionsumgebung mit Ingress und TLS

deploymentMode: "single"  
ingress:  
  enabled: true  
  className: "nginx"  
  hosts:  
    - host: tableau.company.com  
      paths:  
        - path: /  
          pathType: Prefix  
  tls:  
    - secretName: tableau-tls  
      hosts:  
        - tableau.company.com  
service:  
  primary:  
    type: ClusterIP  
persistence:  
  storageClass: "fast-ssd"  
  size: 500Gi  
primary:  
  resources:  
    limits:  
      cpu: "8"  
      memory: "16Gi"  
    requests:  
      cpu: "4"  
      memory: "8Gi"

## Zusätzliche Ressourcen

- [Tableau Server-Helm-Diagramm – Übersicht](https://help.tableau.com/current/server-linux/de-de/server-in-container_helm-chart.htm)
- [Tableau Server-Helm-Diagramm – Voraussetzungen](https://help.tableau.com/current/server-linux/de-de/server-helm-prerequisites.htm)
- [Tableau Server-Helm-Diagramm – Bereitstellen](https://help.tableau.com/current/server-linux/de-de/server-helm-deploy.htm)
- [Tableau Server-Helm-Diagramm – Fehlerbehebung](https://help.tableau.com/current/server-linux/de-de/server-helm-troubleshooting.htm)
- [Tableau Server-Helm-Diagramm – Beispiele](#)
- [Tableau Server-Dokumentation](https://help.tableau.com/current/server-linux/de-de/)