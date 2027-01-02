---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fdc450e5a69f23f9544b4908b9613925aa94200a7fc6042693e0060789d767e
title: Désinstallation de Resource Monitoring Tool
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ec42f3e6f79ed5305ca421721737d05ceee401d612834ead28eafffcc1e6dd2
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Désinstallation de Resource Monitoring Tool

Les programmes d’installation de Resource Monitoring Tool incluent les désinstallateurs. Si vous travaillez sous Windows, vous devriez pouvoir exécuter la désinstallation à partir de **Ajout/Suppression de programmes**.

**Remarque :** si vous rencontrez des problèmes lors de la tentative de désinstallation du Resource Monitoring Tool, consultez [Résoudre les problèmes de désinstallation de RMT](https://help.tableau.com/current/server/fr-fr/rmt-troubleshoot-uninstall.htm).

Suivez les étapes ci-après pour désinstaller Resource Monitoring Tool.

1. Pour réussir une désinstallation propre, supprimez tous les programmes suivants :
    
    Programmes installés sur le Serveur RMT :
    
    - Tableau Resource Monitoring Tool
    - Configuration Erlang pour Tableau Resource Monitoring Tool
    - Configuration PostgreSQL pour Tableau Resource Monitoring Tool
    - Prérequis pour Tableau Resource Monitoring Tool
    - Installation des prérequis Tableau Resource Monitoring Tool
    - Configuration RabbitMQ pour Tableau Resource Monitoring Tool
    
    Sur les machines de l’Agent, désinstallez l’Agent Tableau Resource Monitoring Tool.
2. Après avoir désinstallé tous les programmes répertoriés ci-dessus, supprimez le répertoire Tableau Resource Monitoring Tool sur les ordinateurs du Serveur RMT et des Agents. L’emplacement par défaut du répertoire de données est `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Remarque :** si vous ne supprimez pas le répertoire Tableau Resource Monitoring Tool, certaines informations telles que les noms d’utilisateur, mots de passe et paramètres de configuration sont conservées et réutilisées en cas de réinstallation ultérieure de Resource Monitoring Tool.

## Qui peut le faire ?

Pour désinstaller Resource Monitoring Tool, vous devez remplir toutes les conditions suivantes :

- Autorisations d’administrateur sur la machine où vous installez Resource Monitoring Tool.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.