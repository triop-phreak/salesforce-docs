---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96ac7ea72844024d5c4149618c63bf5e371ab0e6ff7aeee4c2d86c7e4ce038fa
title: Résolution des problèmes d’interruption de service du Serveur RMT
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 739786bf0223bb9cd7d93844e562691231932518261884b4d3c0441a4ab1c932
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résolution des problèmes d’interruption de service du Serveur RMT

Vous pouvez rencontrer des interruptions de service en raison de l’arrêt régulier du Serveur RMT. La raison est très probablement que Resource Monitoring Tool a été configuré avec des comptes de service non conformes à vos politiques informatiques internes. De nombreux services informatiques utilisent des outils d’automatisation qui révoquent les privilèges sur les comptes jugés non conformes à leurs normes et qui sont à l’origine d’interruptions de service.

**Solution temporaire :** Redémarrez le Serveur RMT en exécutant `rmtadmin start -master`.

**Solution à long terme :** Vous pouvez configurer le Resource Monitoring Tool pour s’exécuter sous un compte conforme à vos politiques de gouvernance internes (recommandé), ou alternativement, demander à votre service informatique une exception à la politique.

## Qui dispose des autorisations nécessaires ?

Vous devez être un administrateur sur l’ordinateur et être un administrateur Resource Monitoring Tool pour effectuer des modifications de configuration et de base de données.