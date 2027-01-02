---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6c015a22413a99c3194b324ddd3daf413f0dc2d0370d6ef8a3949e6a4ffa46c
title: Suspendre automatiquement les actualisations d’extraits pour les sources de données et les classeurs inactifs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/fr-fr/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c84b423bdb7a63d69c97a2db22db1ec6c17bc314c68acbdbb4dd1ec740af491
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Passer au contenu principal](#main-content)

# Suspendre automatiquement les actualisations d’extraits pour les sources de données et les classeurs inactifs

Pour économiser les ressources, Tableau peut suspendre automatiquement les tâches d’actualisation d’extrait pour les classeurs inactifs et les sources de données publiées.Cette fonctionnalité s’applique uniquement aux actualisations d’extraits complètes et ne concerne que les tâches d’actualisation s’exécutant à une fréquence plus qu’hebdomadaire.

Elle ne s’applique pas :

- aux actualisations d’extraits incrémentielles
- aux tâches d’actualisation hebdomadaires ou moins fréquentes qu’hebdomadaires
- aux sources de données publiées mises à jour par Bridge.

Les tâches d’actualisation d’extrait pour un classeur inactif sont suspendues après que le classeur a été inactif pendant 32 jours.

**Remarque :** la prise en charge de la suspension automatique des actualisations d’extraits pour les sources de données est disponible dans Tableau Cloud à compter de la version de juillet 2023.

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

## Notifications

Des notifications par e-mail sont envoyées au propriétaire du classeur ou de la source de données aux moments suivants :

- Trois jours avant la suspension de la programmation d’actualisation d’extrait
- Lorsque la programmation d’actualisation d’extrait est suspendue

## Redémarrer les actualisations d’extraits suspendues

Les actualisations d’extrait suspendues ne redémarrent pas automatiquement si quelqu’un utilise le classeur.Elles doivent être effectuées manuellement par un administrateur de site.

Pour afficher et redémarrer les actualisations d’extraits qui ont été suspendues :

1. Connectez-vous au site en tant qu’administrateur et cliquez sur **Tâches**.
2. Cliquez sur l’onglet **Actualisations d’extraits.**
3. Sélectionnez un ou plusieurs éléments.
4. Dans le menu **Actions**, sélectionnez **Reprendre**.