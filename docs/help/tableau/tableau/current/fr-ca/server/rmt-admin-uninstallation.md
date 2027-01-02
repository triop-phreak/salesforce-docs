---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41a442a5b0147c414dff1005fa0ed7b76616f700c70ad70c3e60c4c7d0527670
title: Désinstallation de Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d34492e61186df46c16ed66a077810188bb8ec39224c0965305c3b8b4232c33
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Désinstallation de Resource Monitoring Tool

Les programmes d’installation de Resource Monitoring Tool incluent les désinstallateurs. Si vous travaillez sous Windows, vous devriez pouvoir exécuter la désinstallation à partir de **Ajout/Suppression de programmes**.

**Remarque :** si vous rencontrez des problèmes lors de la tentative de désinstallation de Resource Monitoring Tool, consultez [Résoudre les erreurs de désinstallation RMT](https://help.tableau.com/current/server/fr-ca/rmt-troubleshoot-uninstall.htm).

Suivez les étapes ci-après pour désinstaller Resource Monitoring Tool.

1. Pour vous assurer d’avoir une désinstallation propre, supprimez tous les programmes suivants :
    
    Programmes installés sur le Serveur RMT :
    
    - Tableau Resource Monitoring Tool
    - Configuration Erlang pour Tableau Resource Monitoring Tool
    - Configuration PostgreSQL pour Tableau Resource Monitoring Tool
    - Conditions préalables pour Tableau Resource Monitoring Tool
    - Installation des prérequis Tableau Resource Monitoring Tool
    - Configuration RabbitMQ pour Tableau Resource Monitoring Tool
    
    Sur les ordinateurs Agent, désinstallez l’Agent Tableau Resource Monitoring Tool.
2. Après avoir désinstallé tous les programmes listés ci-dessus, supprimez le répertoire Tableau Resource Monitoring Tool sur le Serveur RMT et les ordinateurs Agent. L’emplacement par défaut du répertoire de données est `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Remarque :** si vous ne supprimez pas le répertoire Tableau Resource Monitoring Tool, certaines informations telles que le nom d’utilisateur et les mots de passe ou les paramètres de configuration sont conservées et réutilisées lors d’une réinstallation ultérieure de Resource Monitoring Tool.

## Qui peut le faire?

Pour désinstaller Resource Monitoring Tool, vous devez remplir toutes les conditions suivantes :

- Autorisations d’administrateur sur la machine où vous installez Resource Monitoring Tool.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.