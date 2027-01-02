---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e225ac38152d2789d4faac8ad10da6d4775f86799d8a304a7b5a534cd997e2c
title: Calculs de table rapides
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3268c5b5e34a61e30217f813074e656dffd7f5df3bec3ce6117ea70d9271feb0
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Calculs de table rapides

Les calculs de table rapides vous permettent d’appliquer rapidement un calcul de table courant à votre visualisation en utilisant les paramètres standard pour ce type de calcul. Cet article montre comment appliquer un calcul de table rapide à une visualisation en se basant sur un exemple.

Les calculs de table rapides suivants sont disponibles dans Tableau :

- Total cumulé
- Différence
- Différence de pourcentage
- Pourcentage du total
- Classement
- Centile
- Moyenne mobile
- Total annuel à ce jour
- Taux de croissance composé
- Croissance d’une année sur l’autre
- Croissance annuelle à ce jour

Pour plus d’informations sur certains de ces calculs, consultez [Types de calculs de table](https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_tablecalculations_definebasic_runningtotal.htm).

## En quoi un calcul de table rapide diffère-t-il d’un calcul de table?

Les calculs de table rapides sont des calculs de table que vous pouvez appliquer rapidement à votre visualisation dans Tableau. Ils sont appliqués à la visualisation avec les paramètres les plus standard pour le type de calcul que vous choisissez de manière à ce que vous puissiez poursuivre votre analyse. Avec les calculs de table traditionnels, vous pouvez appliquer les mêmes paramètres, mais vous devez les appliquer manuellement.

## Appliquer un calcul de table rapide à la visualisation

Suivez les étapes ci-dessous pour savoir comment appliquer un calcul de table rapide à une visualisation.

### Paramétrer la visualisation

1. Ouvrez Tableau Desktop et connectez-vous à la source de données **Sample - Superstore** qui est fournie avec Tableau et naviguez jusqu’à la nouvelle feuille de calcul.
2. Dans le volet **Données**, faites glisser Date de commande vers l’étagère Colonnes.
3. Faites glisser Région vers l’étagère Lignes.
4. Faites glisser Ventes vers Texte sur la fiche Repères.
5. Faites glisser Profit vers Couleur sur la fiche Repères.
6. Sur la fiche Repères, cliquez sur la liste déroulante Type de repère, et sélectionnez Carré.
    
    ![Menu déroulant Fiche Repères.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/quicktablecalc1.png)

La visualisation se met à jour comme suit :

![Une carte de densité avec des données de vente par région et par année.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/quicktablecalc2.png)

### Appliquer le calcul de table rapide

1. Sur la fiche Repères, faites un clic droit sur SUM(Profit) et sélectionnez Calcul de table rapide > Moyenne mobile.
    
    **Remarque :** vous ne pouvez effectuer des calculs de table rapides que sur des mesures dans la vue.
    
    Un symbole delta apparaît dans le champ pour indiquer qu’un calcul de table rapide est en train d’être appliqué au champ. Les couleurs de la visualisation sont mises à jour pour afficher la moyenne mobile de profits au fil des ans.

![Calcul de table rapide.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/quicktablecalc3.gif)

### (Facultatif) Personnaliser le calcul de table rapide

1. Sur la fiche Repères, faites un clic droit sur Somme (Profit) et sélectionnez Modifier le calcul de table.
2. Dans la boîte de dialogue qui s’ouvre, vous pouvez configurer les options suivantes :

- Type de calcul
- Comment agréger les valeurs
- Comment traiter le calcul (adressage et partitionnement du calcul)

Pour plus d’informations sur ces options, consultez [Types de calculs de table](https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_tablecalculations_definebasic_runningtotal.htm) et [Notions de base : Adressage et partitionnement](https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_tablecalculations.htm#Basics).

La visualisation se met à jour à mesure que vous apportez des modifications au calcul. La mise en surbrillance et la numérotation sont utilisées pour montrer comment le calcul est effectué. Par exemple, dans l’image suivante, le calcul est effectué dans toute la table, pour chaque Région.

![Boîte de dialogue de calcul de table.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/quicktablecalc4.png)

Si ce paramètre est modifié, la visualisation et la mise en surbrillance se mettent à jour pour indiquer la modification.

![Boîte de dialogue de calcul de table.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/quicktablecalc5.png)

## Voir également

[Comprendre les calculs : Calculs de table](https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_calculatedfields_understand_types.htm#Table)

[Transformer des valeurs avec des calculs de table](https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_tablecalculations.htm)

[Personnaliser les calculs de table](https://help.tableau.com/v0.0/public/desktop/fr-ca/calculations_tablecalculations_custom.htm)