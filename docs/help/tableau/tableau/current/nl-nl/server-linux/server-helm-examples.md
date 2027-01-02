---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f3bbf8309d5686167ea201b899de890ca1a28027e313222846e0125ad274625
title: Voorbeelden van Helm-grafieken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 646c63d595001a7cf0bb7be8e9346ef3accd32358109fb591363d7774c95aa62
description: "Belangrijk: in deze documentatie wordt uitgegaan dat de gebruiker basiskennis heeft over Helm en Helm-grafieken"
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server: Helm-grafiek - Voorbeelden

**Belangrijk**: in deze documentatie wordt uitgegaan dat de gebruiker basiskennis heeft over Helm en Helm-grafieken. Er worden geen gedetailleerde, prescriptieve voorbeelden gegeven. De documentatie is ontworpen voor klanten die bekend zijn met zowel Tableau Server, Helm en Helm-grafieken.

## Inleiding

In dit document vindt u voorbeelden voor de implementatie van Tableau Server met behulp van een Helm-grafiek in verschillende configuraties en scenario's.

## Helm-grafiek downloaden en distribueren

De Helm-grafieken worden geleverd als onderdeel van de installatietool voor Tableau Server in een container (`tableau-server-container-setup-tool-<version>.tar.gz`) en kunnen worden gedownload van de [downloadpagina van Tableau Server](https://www.tableau.com/nl-nl/support/releases/server/latest) .

Na extractie bevinden de benodigde Helm-grafiekbestanden zich in de directory `helm/tableau`.

## Voorbeeld 1: Enkel knooppunt met NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Voorbeeld 2: Meerdere knooppunten met LoadBalancer (drie workers)

Voor implementaties met meerdere knooppunten gebruikt u `worker.replicaCount ≥ 1`, waarbij het getal het aantal workers aangeeft. In het onderstaande voorbeeld worden drie workers gebruikt.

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

### Voorbeeld 3: Productie met Ingress en TLS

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

## Aanvullende bronnen

- [Tableau Server: Helm-grafiek - Overzicht](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_helm-chart.htm)
- [Tableau Server: Helm-grafiek - Vereisten](https://help.tableau.com/current/server-linux/nl-nl/server-helm-prerequisites.htm)
- [Tableau Server: Helm-grafiek - Implementeren](https://help.tableau.com/current/server-linux/nl-nl/server-helm-deploy.htm)
- [Tableau Server: Helm-grafiek - Problemen oplossen](https://help.tableau.com/current/server-linux/nl-nl/server-helm-troubleshooting.htm)
- [Tableau Server: Helm-grafiek - Voorbeelden](#)
- [Tableau Server-documentatie](https://help.tableau.com/current/server-linux/nl-nl/)