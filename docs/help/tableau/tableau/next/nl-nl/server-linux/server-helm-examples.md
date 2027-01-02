---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61c61b1892679dd64b0d665ba1414c2691e3d84d49906031c8d0100d382f398f
title: Voorbeelden van Helm-grafieken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76274b7d3c22078b8a889ea1c0104b7c4183942fbc34dc057290b4f84d3876b3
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

- [Tableau Server: Helm-grafiek - Overzicht](https://help.tableau.com/v0.0/server-linux/nl-nl/server-in-container_helm-chart.htm)
- [Tableau Server: Helm-grafiek - Vereisten](https://help.tableau.com/v0.0/server-linux/nl-nl/server-helm-prerequisites.htm)
- [Tableau Server: Helm-grafiek - Implementeren](https://help.tableau.com/v0.0/server-linux/nl-nl/server-helm-deploy.htm)
- [Tableau Server: Helm-grafiek - Problemen oplossen](https://help.tableau.com/v0.0/server-linux/nl-nl/server-helm-troubleshooting.htm)
- [Tableau Server: Helm-grafiek - Voorbeelden](#)
- [Tableau Server-documentatie](https://help.tableau.com/current/server-linux/nl-nl/)