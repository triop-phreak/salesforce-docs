---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca16e3965c9b45bc044066cb916245806b22c9f74ba705731a18adb9396c1f48
title: Suspendre automatiquement les actualisations d’extraits pour les sources de données et les classeurs inactifs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86fd9878a5ea057fc126cac394415a8e74d2861eac0eae75e1033b1fd3d30366
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Passer au contenu principal](#main-content)

# Suspendre automatiquement les actualisations d’extraits pour les sources de données et les classeurs inactifs

Pour économiser les ressources, Tableau peut suspendre automatiquement les tâches d’actualisation d’extrait pour les classeurs inactifs et les sources de données publiées.Cette fonctionnalité s’applique uniquement aux actualisations d’extraits complètes et ne concerne que les tâches d’actualisation s’exécutant à une fréquence plus qu’hebdomadaire.

Elle ne s’applique pas :

- aux actualisations d’extraits incrémentielles
- aux tâches d’actualisation hebdomadaires ou moins fréquentes qu’hebdomadaires
- aux sources de données publiées mises à jour par Bridge.

Les administrateurs de serveur peuvent configurer la durée pendant laquelle un classeur est inactif avant que les tâches d’actualisation d’extrait soient suspendues.Pour plus d’informations, consultez [Configurer la fonctionnalité de suspension de l’actualisation d’extrait](#Config_auto-suspend) ci-dessous.

**Remarque :** la prise en charge de la suspension automatique des actualisations d’extraits pour les sources de données est disponible dans Tableau Server depuis la version 2023.3.

Pour un classeur, si l’un des événements suivants se produit, le compte à rebours d’inactivité du classeur est réinitialisé :

- Affichage des feuilles de classeur
- Configuration d’une alerte ou d’un abonnement basé sur les données dans le classeur
- Téléchargement du classeur
- Déplacement de l’emplacement du classeur ou modification du propriétaire

Pour une source de données publiée, tout événement qui récupère les données de la source de données entraînera la réinitialisation de son compte à rebours d’inactivité.Il peut s’agir des événements suivants :

- Chargement d’une vue de classeur connectée à la source de données
- Consultation de la page Parlez aux données dans la source de données
- Connexion Tableau Desktop à la source de données
- Dans la création Web, ouverture d’un classeur utilisant une source de données publiée, même sans publication du classeur
- Exécutions de flux Tableau Prep (y compris les exécutions planifiées Prep Conductor) qui utilisent une source de données comme entrée de flux
- Synthèse de métrique Tableau Pulse ou vue utilisateur utilisant une source de données publiée
- Actualisations « Exécuter maintenant » d’une source de données déclenchées par l’utilisateur

## Configurer la fonctionnalité de suspension de l’actualisation d’extrait

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Allez à l’onglet Général de la page des paramètres du site :
    
    - Si vous avez un seul site, en haut de la fenêtre du navigateur, cliquez sur Paramètres et Général.
    - Si vous avez plusieurs sites, sélectionnez le site que vous voulez configurer et cliquez sur Paramètres et Général.
3. Sur la page Général, procédez comme suit :
    
    - Sous Suspendre automatiquement les tâches d’actualisation d’extrait, cochez la case Suspendre automatiquement les tâches d’actualisation d’extrait pour les sources de données et les classeurs inactifs.
    - Spécifiez le nombre de jours d’inactivité (entre 7 et 100) d’un classeur avant la suspension des tâches d’actualisations d’extraits.Le paramètre par défaut est de 32 jours.
    - Cliquez sur **Enregistrer**.

## Notifications

Des notifications par e-mail sont envoyées au propriétaire du classeur ou de la source de données aux moments suivants :

- Trois jours avant la suspension de la programmation d’actualisation d’extrait
- Lorsque la programmation d’actualisation d’extrait est suspendue

## Redémarrer les actualisations d’extraits suspendues

Les actualisations d’extrait suspendues ne redémarrent pas automatiquement si quelqu’un utilise le classeur.Elles doivent être effectuées manuellement par un administrateur de serveur ou de site.

Pour afficher et redémarrer les actualisations d’extraits qui ont été suspendues :

1. Connectez-vous au site en tant qu’administrateur et cliquez sur **Tâches**.
2. Cliquez sur l’onglet **Actualisations d’extraits.**
3. Sélectionnez un ou plusieurs éléments.
4. Dans le menu **Actions**, sélectionnez **Reprendre**.