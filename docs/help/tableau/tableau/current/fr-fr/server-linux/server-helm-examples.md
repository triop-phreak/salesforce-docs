---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2d501b957b5e1c62a8389c0a96f7e9338e4aba23e8246d0140612d5c533bcf8
title: Exemples de graphiques Helm
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a91dd77963e973fe194e79aa2f7f02cb0119172ae162bad175a09f943f3284a
description: "Important : cette documentation présuppose une connaissance de Helm et des graphiques de Helm et ne prétend pas fournir des exemples détaillés et prescriptifs"
---
[Passer au contenu principal](#main-content)

# Graphique Helm de Tableau Server - Exemples

**Important** : cette documentation présuppose une connaissance de Helm et des graphiques de Helm et ne prétend pas fournir des exemples détaillés et prescriptifs. Elle s’adresse aux clients qui connaissent à la fois Tableau Server, Helm et les graphiques Helm.

## Introduction

Ce document fournit des exemples de déploiement de Tableau Server à l’aide d’un graphique Helm dans des configurations et scénarios divers.

## Téléchargement et distribution de graphique Helm

Les graphiques Helm sont fournis avec Tableau Server dans un outil d’installation de conteneur (`tableau-server-container-setup-tool-<version>.tar.gz`) et peuvent être téléchargés depuis la page de [téléchargement de Tableau Server](http://tableau.com/fr-fr/support/releases/server/latest).

Une fois extraits, les fichiers de graphiques Helm requis se trouvent dans le répertoire `helm/tableau`.

## Exemple 1 : nœud unique avec NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Exemple 2 : multi-nœud avec LoadBalancer (trois workers)

Pour les déploiements multi-nœud, utilisez `worker.replicaCount ≥ 1` où le nombre correspond au nombre de workers. L’exemple ci-dessous utilise trois workers.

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

### Exemple 3 : Production avec Ingress et TLS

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

## Ressources supplémentaires

- [Graphique Helm de Tableau Server - Présentation](https://help.tableau.com/current/server-linux/fr-fr/server-in-container_helm-chart.htm)
- [Graphique Helm de Tableau Server - Conditions préalables](https://help.tableau.com/current/server-linux/fr-fr/server-helm-prerequisites.htm)
- [Graphique Helm de Tableau Server - Déploiement](https://help.tableau.com/current/server-linux/fr-fr/server-helm-deploy.htm)
- [Graphique Helm de Tableau Server - Résolution des problèmes](https://help.tableau.com/current/server-linux/fr-fr/server-helm-troubleshooting.htm)
- [Graphique Helm de Tableau Server - Exemples](#)
- [Documentation de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/)