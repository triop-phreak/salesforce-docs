---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d33f3faaefa17fd5e2267e4ba8c0c8653c897138c3c16b5c173513d930a2eac
title: Installer l’Agent à l’aide de l’interface Web
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7d732846702861018983a87abd114984376debe0acb1e67bbbd27d5d1e71e73
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer l’Agent à l’aide de l’interface Web

L’Agent est un processus léger qui consomme un minimum de ressources serveur et envoie les données au Serveur Resource Monitoring Tool (Serveur RMT). Installez l’Agent Resource Monitoring Tool sur chacun de vos nœuds Tableau Server. Pour installer et enregistrer un Agent, téléchargez le fichier de configuration bootstrap de l’Agent et enregistrez-le à un emplacement accessible depuis les nœuds de l’Agent Resource Monitoring Tool.

L’installation via l’interface Web n’est actuellement prise en charge que pour les installations Windows. Si vous souhaitez installer sur Linux, consultez [Installer l’Agent à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install-cli.htm).

**Remarque** : Depuis la version 2026.3.4, une mise à jour du programme d’installation de Windows a légèrement modifié le flux de travail d’installation.

## Avant l’installation

- Téléchargez le fichier bootstrap. **Les fichiers bootstrap ne sont valables que 24 heures après le téléchargement. Vous devrez régénérer le fichier bootstrap si celui que vous utilisez remonte à plus de 24 heures.**
- L’enregistrement de l’agent devra communiquer par un point de terminaison https et par RabbitMQ pour fonctionner. Assurez-vous que les deux ports 443 et 5672 sont ouverts pour ces communications.

## Étapes de téléchargement du fichier bootstrap de l’Agent

Utilisez les étapes suivantes si vous n’avez pas encore téléchargé le fichier bootstrap depuis le Serveur RMT.

1. En utilisant l’interface Web (_https://<hostname>_) sur le Serveur RMT, dans le menu Admin, sélectionnez Environments.
2. Le fichier bootstrap peut être téléchargé directement à partir de l’onglet Présentation de l’environnement sur la page d’accueil.
    
    **Remarque :** si vous n’avez pas créé d’environnement dans le cadre de la configuration du Serveur RMT, suivez les étapes 12-15 décrites dans la rubrique [Installer le Serveur RMT à l’aide de l’interface Web](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-master-install.htm).
3. Sauvegardez le fichier de configuration bootstrap sur un emplacement accessible depuis les nœuds Tableau Server où vous allez installer l’Agent Resource Monitoring Tool.

## Étapes d’installation de l’Agent

L’installation via l’interface Web n’est actuellement prise en charge que pour les [installations Windows](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install.htm#steps-to-install-agent). Si vous souhaitez installer sur Linux, consultez [Installer l’Agent à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install-cli.htm).

## Qui peut le faire?

Pour installer Resource Monitoring Tool, vous devez remplir tous les critères suivants :

- Autorisations d’administrateur sur la machine où vous installez Resource Monitoring Tool.
- Rôle sur le site d’administrateur Tableau Server.

## Étapes suivantes

[Configuration du serveur Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-ca/rmt-config-configGui.htm#post-install-config)