---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 474839beda294a40dd815951eaf6a662d83743704a32a0bc58bdaffe6f2fa4e4
title: Dates personnalisées
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c59518911fbfb01908a10f44154c5860088c8df98fe010680c8db1b267e74688
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Dates personnalisées

Les dates personnalisées sont utiles si vous utilisez toujours une date à un niveau spécifique, ou si vous souhaitez créer des calculs qui reposent sur une date tronquée ou tronquée.

Vous pouvez créer une date personnalisée dans le volet Données ou écrire un calcul avec les fonctions `DATEPART` ou `DATETRUNC`.

1. Cliquez avec le bouton droit de la souris (Ctrl+clic sur un Mac) sur un champ Date dans le volet Données et sélectionnez Créer > Créer une date personnalisée.
2. Dans la liste Détails, sélectionnez le niveau souhaité.
3. Spécifiez si vous souhaitez que la date personnalisée soit discrète (Parties de dates) ou continue (Valeur de dates).
    
    ![Interface de création d’un filtre de date personnalisé avec des options pour la description détaillée par trimestres.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/customdate1.png)
4. Facultatif : entrez votre propre nom pour le champ.
5. Une fois que vous avez terminé, cliquez sur OK.

Les dates personnalisées ainsi créées apparaissent comme de nouveaux champs dans le volet Données.

## Exemple - Mise en forme des en-têtes de colonne en tant que Mois, Jour, Année

Cet exemple est basé sur la source de données Exemple - Hypermarché.

1. Déposez \[Date de commande\] sur Colonnes.
2. Déposez Sales sur Lignes.
3. Cliquez avec le bouton droit de la souris sur \[Date de commande\] dans l’étagère Colonnes et choisissez Plus > Personnalisé.
4. Dans la boîte de dialogue Date personnalisée, choisissez Mois / Jour / Année dans la liste déroulante Détails.

La vue comporte maintenant les en-têtes de colonne au format correct :

![Un graphique en courbes des tendances des ventes du 4 janvier 2011 au 2 février 2011.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/month_day_year.png)