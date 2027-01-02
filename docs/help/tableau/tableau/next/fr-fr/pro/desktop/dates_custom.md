---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9f8ceee83dd1c49aaafa22e64190a1717220f325eb7740beca6de276f255500
title: Dates personnalisées
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85444500bc8a1b528f22d16434a16a4b143ddd774bde37b1b68c1e39d4ada12b
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Dates personnalisées

Les dates personnalisées sont utiles si vous utilisez toujours une date à un niveau spécifique, ou si vous souhaitez créer des calculs basés sur une date compartimentée ou tronquée.

Vous pouvez créer une date personnalisée dans le volet Données ou écrire un calcul avec la fonction `DATEPART` ou `DATETRUNC`.

1. Cliquez avec le bouton droit de la souris (Ctrl+clic sur un Mac) sur un champ Date dans le volet Données et sélectionnez Créer > Créer une date personnalisée.
2. Dans la liste Détails, sélectionnez le niveau souhaité.
3. Spécifiez si vous souhaitez que la date personnalisée soit discrète (sélectionnez Composants de date) ou continue (sélectionnez Valeur de date).
    
    ![Interface de création d'un filtre de dates personnalisées avec des options de détail par trimestres.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/customdate1.png)
4. Facultatif : entrez votre propre nom pour le champ.
5. Une fois que vous avez terminé, cliquez sur OK.

Les dates personnalisées ainsi créées apparaissent comme de nouveaux champs dans le volet Données.

## Exemple - Mise en forme des en-têtes de colonne en tant que Mois, Jour, Année

Cet exemple est basé sur la source de données Exemple - Hypermarché.

1. Déposez \[Date de commande\] sur Colonnes.
2. Déposez Ventes sur Lignes.
3. Faites un clic droit sur \[Date de commande\] dans l’étagère Colonnes et choisissez Plus > Personnalisé.
4. Dans la boîte de dialogue Date personnalisée, choisissez Mois / Jour / Année dans la liste déroulante Détails.

La vue comporte maintenant les en-têtes de colonne au format correct :

![Un graphique en courbes des tendances des ventes du 4 janvier 2011 au 2 février 2011.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/month_day_year.png)