---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8127d9cad90352a8b53c1b8b22a3d5674fd62d7892fba221d3a885d9d591dc77
title: Créer des filtres de dates relatives
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8be7eb387ce69aa00d19e0fdd4dfb5ecbde46f3cf3f0d7a562269dce39170fd5
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des filtres de dates relatives

Les filtres de dates relatives sont mis à jour de manière dynamique pour afficher une période par rapport au moment où vous ouvrez la vue, par exemple la semaine en cours, l’année à ce jour ou les 10 derniers jours. Les filtres de dates relatives facilitent la création de vues qui affichent toujours les données les plus récentes.

### Étape 1 : Déplacer un champ de date vers l’étagère Filtres

Déplacez un champ de date depuis le volet Données vers l’étagère Filtres. Dans la boîte de dialogue Filtrer le champ, sélectionnez Date relative, puis Suivant.

![Boîte de dialogue de champ de filtre avec des options de filtrage par dates relatives ou plage de dates.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/qs_relative_dates1.png)

### Étape 2 : Sélectionner une unité de temps

Dans la boîte de dialogue du filtre, cliquez sur Dates relatives, puis sélectionnez l’unité de temps pour le filtre. Par exemple, pour afficher les trois dernières semaines uniquement, sélectionnez Semaines.

![Une boîte de dialogue avec des options pour filtrer les dates. Vous pouvez filtrer par dates spécifiques ou dates relatives, telles que cette semaine, la semaine dernière ou la semaine prochaine.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/qs_relative_dates2.png)

### Étape 3 : Définir la période de dates

Utilisez les options dans la partie inférieure de la boîte de dialogue Filtrer pour spécifier la période à inclure la vue. Par exemple, pour afficher les trois dernières semaines, sélectionnez Dernier, puis entrez le chiffre 3.

![Un menu déroulant avec des options permettant de filtrer par dates relatives, notamment la semaine précédente, la semaine à venir ou la semaine actuelle.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/qs_relative_dates3.png)

La plage de temps spécifique que vous avez sélectionnée s’affiche dans la partie supérieure droite de la boîte de dialogue Filtrer.

![Une visualisation filtrée selon des dates relatives du 26 avril 2015 au 2 mai 2015.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/qs_relative_dates4.png)

**Remarque :** les périodes de dates « Dernier » incluent l’unité de temps actuelle complète, même si certaines dates n’ont pas encore eu lieu. Par exemple, si vous sélectionnez le mois dernier et que la date actuelle est le 7 janvier, Tableau affiche les dates allant du 1er janvier au 31 janvier.

### Étape 4 : Observer la mise à jour de la vue

La vue sera désormais mise à jour de manière à toujours afficher la plage de dates relatives que vous avez choisie.

![Un graphique en courbes affichant les tendances de profit à la date de la commande.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/qs_relative_dates5.png)

Une fois créés, vous pouvez afficher les filtres de dates relatives dans la vue sous forme de fiches. Consultez [Afficher les filtres interactifs dans la vue](https://help.tableau.com/current/public/desktop/fr-fr/filtering.htm#ShowFilter). Pour vérifier la plage de dates spécifique, les utilisateurs peuvent sélectionner le menu de la fiche Filtre :

![Une visualisation filtrée selon des dates relatives du 1 janvier 2018 au 31 décembre 2020.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/qs_relative_dates6.png)