---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32aebecacefd3d808bbfe977f1d10909fcafb2aed8590998e21a1ab95b038ec7
title: Dépannage des interruptions de service du serveur RMT
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b06df6ba21f00068dc7c17792be5216ac55b635ea547fa23700827d0397e392
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Dépannage des interruptions de service du serveur RMT

Vous pouvez rencontrer des interruptions de service en raison de l’arrêt régulier du serveur RMT. Cela est très probablement dû au fait que Resource Monitoring Tool a été configuré avec des comptes de service qui ne sont pas conformes à vos politiques informatiques internes. De nombreux services informatiques utilisent des outils d’automatisation qui révoquent les privilèges sur les comptes jugés non conformes à leurs normes et qui sont à l’origine des interruptions de service.

**Solution temporaire :** Redémarrez le serveur RMT en exécutant `rmtadmin start -master`.

**Solution à long terme :** Vous pouvez soit configurer Resource Monitoring Tool pour s’exécuter sous un compte conforme à vos politiques de gouvernance internes (recommandé), ou alternativement, travaillez avec votre service informatique pour obtenir une exception à la politique.

## Qui peut le faire?

Vous devez être un administrateur sur l’ordinateur et être un administrateur Resource Monitoring Tool pour effectuer des modifications de configuration et de base de données.