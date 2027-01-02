---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b04f746006c1b8fe5bd3e4d1236263792d236e8ffcd09e4484478f69798985e
title: Actualiser les données ou suspendre les mises à jour automatiques
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 816b3a5ff67efd03becb63193255929d4126c51fd4ecff92d043891091b39c9b
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Actualiser les données ou suspendre les mises à jour automatiques

Tableau Server et Tableau Cloud vous permettent de contrôler la manière dont les vues interagissent avec les sources de données afin que vous puissiez garder les données à jour et améliorer les performances.

## Actualiser les données

Si la source de données est modifiée (par exemple, avec de nouveaux champs, noms de champs ou valeurs de données), la vue répercutera ces modifications au prochain chargement de la page. Pour mettre à jour manuellement les données pendant que vous interagissez avec une vue, comme effectuer plusieurs actions à la fois sans effectuer de mise à jour entre chacune, cliquez sur l’icône d’actualisation dans la barre d’outils.

![Icône d’actualisation des extraits.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/refreshdata1_92.png)

Lorsque vous actualisez les données, Tableau Server et Tableau Cloud effacent tout cache existant et récupèrent les informations les plus récentes de la source de données. Si vous travaillez sur une vue complexe ou une source de données volumineuse, l’actualisation des données peut prendre un certain temps.

## Suspendre les mises à jour automatiques

Lorsque vous interagissez avec une vue, le serveur doit parfois interroger la source de données pour pouvoir mettre à jour la vue. Pour arrêter temporairement les mises à jour afin de pouvoir interagir plus rapidement avec une vue, cliquez sur l’icône de pause dans la barre d’outils.

![Icône d’actualisation de la source de données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pause1_92.png)

Cliquez sur l’icône de reprise pour interroger à nouveau automatiquement la source de données si nécessaire.

![Icône de lecture de la source de données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pause2_92.png)

## Arrêter les actions de longue durée

Lorsqu’une interaction prend beaucoup de temps à se charger, une boîte de dialogue s’affiche pour vous permettre d’arrêter l’action. Si vous vous arrêtez, la visualisation passe dans un état suspendu similaire à la suspension des mises à jour automatiques.

Après avoir arrêté une action, vous pouvez choisir de :

- Annuler l’action et revenir à l’état précédent. Pour ce faire, utilisez le bouton **Annuler** de la barre d’outils.
- Laisser l’action se terminer. Pour ce faire, utilisez le bouton **Reprendre les mises à jour automatiques** dans la barre d’outils.
- Continuer à travailler mais sans la mise à jour de la visualisation. Le comportement est le même que pour la suspension des mises à jour automatiques. Lorsque vous êtes prêt à mettre à jour la visualisation, utilisez le bouton **Reprendre les mises à jour automatiques** dans la barre d’outils.

Lorsque vous reprenez les mises à jour automatiques, sachez que l’action peut prendre un certain temps.