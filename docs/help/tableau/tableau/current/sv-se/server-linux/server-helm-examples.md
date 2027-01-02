---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bdff664cff34fe5928fb465edefffd5270c7c79c0dd7f2936ed9c2464c53d00
title: Exempel på Helm-diagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dae18f69a279817c55ef668d28808483bb31a96f6fdede2afc6fc981c30d168d
description: "Viktigt: Den här dokumentationen förutsätter kunskap om Helm och Helm-diagram och tillhandahåller inte detaljerade, normativa exempel"
---
[Hoppa till huvudinnehåll](#main-content)

# Helm-diagram för Tableau Server – exempel

**Viktigt**: Den här dokumentationen förutsätter kunskap om Helm och Helm-diagram och tillhandahåller inte detaljerade, normativa exempel. Den är utformad för kunder som är bekanta med både Tableau Server, Helm och Helm-diagram.

## Introduktion

Det här dokumentet innehåller exempel på hur du driftsätter Tableau Server med hjälp av ett Helm-diagram i olika konfigurationer och scenarier.

## Nedladdning och driftsättning av Helm-diagram

Helm-diagrammen levereras som en del av Tableau Server i ett konfigurationsverktyg för behållare (`tableau-server-container-setup-tool-<version>.tar.gz`) och kan laddas ner från [nedladdningssidan för Tableau Server](http://tableau.com/sv-se/support/releases/server/latest).

Efter extraheringen finns de nödvändiga Helm-diagramfilerna i katalogen `helm/tableau`.

## Exempel 1: En nod med NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Exempel 2: Flera noder med LoadBalancer (tre system)

För driftsättningar med flera noder ska du använda `worker.replicaCount ≥ 1`, där numret är antalet system. I exemplet nedan används tre system.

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

### Exempel 3: Produktion med Ingress och TLS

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

## Ytterligare resurser

- [Helm-diagram för Tableau Server – översikt](https://help.tableau.com/current/server-linux/sv-se/server-in-container_helm-chart.htm)
- [Helm-diagram för Tableau Server – förutsättningar](https://help.tableau.com/current/server-linux/sv-se/server-helm-prerequisites.htm)
- [Helm-diagram för Tableau Server – driftsättning](https://help.tableau.com/current/server-linux/sv-se/server-helm-deploy.htm)
- [Helm-diagram för Tableau Server – felsökning](https://help.tableau.com/current/server-linux/sv-se/server-helm-troubleshooting.htm)
- [Helm-diagram för Tableau Server – exempel](#)
- [Tableau Server-dokumentation](https://help.tableau.com/current/server-linux/sv-se/)