---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7440fa2025bdccb92bb57c9422082a4eabb55caef0b38305bed528a10718e296
title: Désactiver les mises à jour automatiques pour améliorer les performances
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f16aa4dd53bf2abe390e91f8ed065c9e650feb63c9b5d7145a27d892035aaf59
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Désactiver les mises à jour automatiques pour améliorer les performances

Lorsque vous placez un champ sur une étagère, Tableau génère la vue résultant interrogeant la source de données. Si vous créez une vue de données complexe impliquant de nombreux champs, ces requêtes peuvent prendre un certain temps. Pour améliorer les performances, vous pouvez désactiver les mises à jour automatiques lors de la composition d’une vue, puis interroger la source de données lorsque vous avez terminé.

## Mises à jour automatiques des feuilles de calcul

Pour désactiver les mises à jour des feuilles de travail, cliquez sur le bouton ![Icône de requêtes automatiques sélectionnée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/autoqueries_selected.png) Interrompre les mises à jour auto dans la barre d’outils. Vous pouvez également activer ou désactiver les mises à jour automatiques en appuyant sur la touche F10 (Option-Cmd-0 sur Mac) de votre clavier.

Lorsque les mises à jour automatiques sont désactivées, vous pouvez mettre à jour la vue à tout moment en cliquant sur le bouton ![Icône d’actualisation.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/runquery.png) Exécuter la mise à jour dans la barre d’outils, ou en appuyant sur F9 (Maj-Cmd-0 sur un Mac).

### Identification des états non valides lorsque les mises à jour automatiques sont désactivées

Il est possible d’entrer un état non valide lorsque les mises à jour automatiques sont désactivées. Lorsque cela arrive, la vue est désaturée et les commandes invalides sont désactivées. La vue et les commandes sont à nouveau disponibles lorsque vous cliquez sur Exécuter la mise à jour dans la barre d’outils.

Par exemple, les mises à jour automatiques de la vue ci-dessous sont désactivées. Lorsque nous avons changé l’agrégation pour Profit d’une somme à une moyenne, la vue est devenue désaturée pour indiquer que la vue courante n’est pas valide.

![Comparaison d’une vue dont les mises à jour automatiques sont désactivées avec la même vue après avoir changé l’agrégation pour Profit d’une somme à une moyenne.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/manage_queries1.png)

## Mises à jour automatiques des filtres

Lorsque vous changez de filtre, même si vous avez désactivé les mises à jour automatiques des feuilles de calcul, Tableau continue à interroger la source de données pour actualiser la vue. Lorsque vous travaillez avec un ensemble de données volumineux, ce processus d’interrogation continu peut dégrader les performances. Tableau permet donc de suspendre les mises à jour automatiques des filtres. Si vous suspendez les mises à jour automatiques des filtres, vous pouvez apporter tous les changements nécessaires sans attendre que Tableau actualise le filtre à chaque fois.

Pour suspendre les mises à jour automatiques des filtres, cliquez sur la flèche déroulante du bouton Suspendre les mises à jour auto dans la barre d’outils et sélectionnez Mise à jour auto. des filtres pour décocher la case.

Pour reprendre les mises à jour automatiques des filtres, cliquez sur la flèche déroulante du bouton Suspendre les mises à jour auto dans la barre d’outils et sélectionnez à nouveau Mise à jour auto. des filtres. Vous pouvez aussi cliquer sur le bouton Exécuter la mise à jour ![Icône d’actualisation.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/runquery.png) de la barre d’outils pour effectuer une mise à jour manuelle de la vue à tout moment.

## Comment les mises à jour automatiques affectent les tableaux de bord et les histoires

Vous pouvez configurer les mises à jour automatiques pour chaque vue. Cela signifie que certaines vues d’un tableau de bord seront mises à jour automatiquement et que d’autres ne le seront pas. De la même manière, dans une histoire, certains plans de reportage seront mis à jour automatiquement et d’autres non. En revanche, lorsque vous publiez un tableau de bord ou une histoire sur Tableau Server, les mises à jour automatiques affectent toutes les vues du tableau de bord ou de l’histoire ou n’en affectent aucune.