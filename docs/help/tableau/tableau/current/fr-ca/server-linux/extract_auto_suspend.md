---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6571cc2e16f1ac8c4886e579aae7c4bc526140b271d912142b8822a19f29500
title: Suspendre automatiquement les actualisations d’extraits pour les sources de données et les classeurs inactifs.
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8bff58334436fc63f283f939634c4daa5470315617ba8b9ed6253eb00ecc002
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Passer au contenu principal](#main-content)

# Suspendre automatiquement les actualisations d’extraits pour les sources de données et les classeurs inactifs.

Pour économiser des ressources, Tableau peut suspendre automatiquement les tâches d’actualisation d’extraits pour les classeurs inactifs et les sources de données publiées. Cette fonctionnalité s’applique uniquement aux actualisations d’extraits complètes, et ne s’applique qu’aux tâches d’actualisation qui s’exécutent plus d’une fois par semaine.

Elle ne s’applique pas aux :

- actualisations d’extraits incrémentielles;
- tâches d’actualisation hebdomadaires ou moins fréquentes;
- sources de données publiées en cours de mise à jour par Bridge.

Les administrateurs de serveur peuvent configurer le délai d’inactivité d’un classeur avant la suspension des tâches d’actualisation d’extrait. Pour plus d’informations, consultez [Configurer la fonctionnalité de suspension de l’actualisation d’extrait](#Config_auto-suspend) ci-dessous.

**Remarque :** la prise en charge de la suspension automatique des actualisations d’extraits pour les sources de données est disponible à partir de Tableau Server version 2023.3.

Pour un classeur, si l’un des événements suivants se produit, le compte à rebours d’inactivité du classeur est réinitialisé :

- Affichage des feuilles de classeur
- Avoir une alerte basée sur les données ou une configuration d’abonnement sur le classeur
- Téléchargement du classeur
- Déplacement de l’emplacement du classeur ou modification du propriétaire

Pour une source de données publiée, tout événement qui extrait les données de la source de données entraînera la réinitialisation de son compte à rebours d’inactivité. Ceux-ci inclus :

- Chargement d’une vue de classeur connectée à la source de données
- Visiter la page Demander des données de la source de données
- Tableau Desktop se connecte à la source de données
- Dans la création Web, l’ouverture d’un classeur qui utilise une source de données publiée, même sans publier le classeur
- Exécutions de flux Tableau Prep (y compris les exécutions programmées de Prep Conductor) qui utilisent une source de données comme entrée de flux.
- Synthèse de métriques Tableau Pulse ou vue utilisateur utilisant une source de données publiée
- Actualisations « Exécuter maintenant » déclenchées par l’utilisateur d’une source de données

## Configurer la fonctionnalité de suspension de l’actualisation d’extrait

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Allez à l’onglet Général de la page des paramètres du site :
    
    - Si vous avez un seul site, en haut de la fenêtre du navigateur, cliquez sur Paramètres et Général.
    - Si vous avez plusieurs sites, sélectionnez le site que vous voulez configurer et cliquez sur Paramètres et Général.
3. Sur la page Général, procédez comme suit :
    
    - Sous Suspendre automatiquement les tâches d’actualisation d’extraits, cochez la case Suspendre automatiquement les tâches d’actualisations d’extraits pour les classeurs et les sources de données inactifs.
    - Spécifiez le nombre de jours d’inactivité (entre 7 et 100) d’un classeur avant la suspension des tâches d’actualisations d’extraits. Le paramètre par défaut est de 32 jours.
    - Cliquez sur **Enregistrer**.

## Notifications

Des notifications par courriel sont envoyées au propriétaire du classeur ou de la source de données aux moments suivants :

- Trois jours avant la suspension de la programmation d’actualisations d’extraits
- Lors de la suspension de la programmation d’actualisation d’extrait

## Redémarrer les actualisations d’extraits suspendues

Les actualisations d’extrait suspendues ne redémarrent pas automatiquement si quelqu’un utilise le classeur. Elles doivent être redémarrées manuellement par un administrateur de serveur ou de site.

Pour afficher et redémarrer les actualisations d’extraits qui ont été suspendues :

1. Connectez-vous à un site en tant qu’administrateur puis cliquez sur **Tâches**.
2. Cliquez sur l’onglet **Actualisations d’extraits.**
3. Sélectionnez un ou plusieurs éléments.
4. Dans le menu **Actions**, sélectionnez **Reprendre**.