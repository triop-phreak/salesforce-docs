---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dec482d820a15b249ff6648b216db07198df8a228552d37e8598a1403552e797
title: Résolution des problèmes de prévision
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2566b92fbc342d5979de36379ef9499e105bbb80f5c47d3a796a160d321b79f
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Résolution des problèmes de prévision

Cette rubrique présente certains problèmes susceptibles de survenir lors de l’utilisation de la prévision dans Tableau.

## Prévisions nulles

Une prévision nulle se produit lorsque vous utilisez la prévision et modifiez la vue de manière incompatible avec la prévision. Le meilleur indicateur de l’existence d’une prévision nulle est qu’aucune donnée de prévision n’est affichée dans votre vue et que le texte Aucune prévision s’affiche. Pointez le curseur sur le message pour savoir pourquoi Tableau ne parvient pas à créer une prévision.

![Il est impossible de calculer une prévision, car l’option « Remplir les valeurs manquantes avec des zéros » n’a pas été sélectionnée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/forecast_null_indicator2.png)

Une autre indication est que le champ Indicateur de prévision sur la fiche Repères affiche des valeurs réelles, mais aucun valeur estimée :

![Un carré bleu représente les données réelles dans un indicateur de prévision.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/forecast_null_indicator.png)

Pour diagnostiquer une prévision nulle, ouvrez la boîte de dialogue Décrire la prévision dans le menu Analyse (**Analyse >** **Prévision >** Décrire la prévision) pour voir le message d’erreur. Consultez ensuite la section [Résolution des erreurs de prévision](https://help.tableau.com/current/pro/desktop/fr-ca/forecast_resolve_errors.htm) pour obtenir une solution.

Tableau affiche également le message d’erreur dans la boîte de dialogue Options de prévision (**Analyse >** **Prévision >** Options de prévision).

Une prévision étant impossible à calculer pour une série chronologique présentant des valeurs de dates nulles, les actions visant à filtrer les données de manière explicite ou implicite peuvent déclencher une prévision nulle. Les commandes Conserver uniquement et Exclure sur les infobulles constituent des exemples d’actions visant à filtrer implicitement les données (dans certains cas, ces commandes sont supprimées lors de l’affichage d’une prévision). Par exemple, si vous disposez d’une série chronologique de ventes pour chaque trimestre entre 2008 et 2012 et que vous excluez la valeur Sales du second trimestre 2010, vous obtenez une prévision nulle car la série chronologique présente une irrégularité. Par contre, si vous excluez le premier trimestre 2008, vous avez raccourci la série chronologique et celle-ci ne présente pas d’irrégularité. Dans ce cas, une prévision valide demeure possible.