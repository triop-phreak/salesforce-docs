---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 785823eca2dc7ef63208eaaeb5c323418becdce2a0361f7f58a058f83402c27f
title: Esempi di carte Helm
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 076a4ffe3e2d3cefa2b24ffaa879ba8b805541825059aecd31a7339120a21cf8
description: "Importante: questa documentazione presuppone la conoscenza di Helm e delle carte Helm e non intende fornire esempi dettagliati e prescrittivi"
---
[Passa al contenuto principale](#main-content)

# Carta Helm di Tableau Server - Esempi

**Importante**: questa documentazione presuppone la conoscenza di Helm e delle carte Helm e non intende fornire esempi dettagliati e prescrittivi. È destinata ai clienti che hanno familiarità sia con Tableau Server che con Helm e le carte Helm.

## Introduzione

Questo documento offre esempi per la distribuzione di Tableau Server utilizzando una carta Helm in configurazioni e scenari svariati.

## Download e distribuzione delle carte Helm

Le carte Helm vengono fornite come parte dello strumento di configurazione di Tableau Server in un contenitore (`tableau-server-container-setup-tool-<version>.tar.gz`) e possono essere scaricate dalla pagina di [download di Tableau Server](http://tableau.com/it-it/support/releases/server/latest).

Dopo l’estrazione, i file delle carte Helm necessarie si trovano nella directory `helm/tableau`.

## Esempio 1. Nodo singolo con NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Esempio 2. Multi-nodo con LoadBalancer (tre worker)

Per le distribuzioni multi-nodo, utilizza `worker.replicaCount ≥ 1` dove il numero corrisponde al conteggio dei worker. L’esempio seguente utilizza tre worker.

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

### Esempio 3. Produzione con Ingress e TLS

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

## Risorse aggiuntive

- [Carta Helm di Tableau Server - Panoramica](https://help.tableau.com/current/server-linux/it-it/server-in-container_helm-chart.htm)
- [Carta Helm di Tableau Server - Prerequisiti](https://help.tableau.com/current/server-linux/it-it/server-helm-prerequisites.htm)
- [Carta Helm di Tableau Server - Distribuzione](https://help.tableau.com/current/server-linux/it-it/server-helm-deploy.htm)
- [Carta Helm di Tableau Server - Risoluzione dei problemi](https://help.tableau.com/current/server-linux/it-it/server-helm-troubleshooting.htm)
- [Carta Helm di Tableau Server - Esempi](#)
- [Documentazione di Tableau Server](https://help.tableau.com/current/server-linux/it-it/)