---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63bdf217e099f6961b6d61289554407b1377b17375aed6afca4a472a6f6131ea
title: Colorer une vue à l’aide de groupes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ad8f10048cf6fc61035fd2a16d7fb52293401a61a6fc4f49970d59e2f235080
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Colorer une vue à l’aide de groupes

En plus de corriger les erreurs de données et de regrouper des dimensions, vous pouvez aussi identifier visuellement des groupes de repères associés en sélectionnant directement des repères. Cette technique est particulièrement utile si vous travaillez avec un nuage de points ou une vue qui ne possède pas d’en-tête que vous pourriez sélectionner pour définir le groupe.

1. Maintenez la touche CTRL ou Maj de votre clavier enfoncée pour sélectionner un ou plusieurs repères dans la vue. Sur Mac, utilisez la touche Maj provisoire.
2. Pour créer un groupe, effectuez l’une des opérations suivantes :
    
    - Pour Tableau Desktop, cliquez sur le bouton Groupe ![Une icône de pièce jointe en forme de trombone et une icône de menu contextuel.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc1.png) dans la barre d’outils et sélectionnez Groupe.
    - Pour Tableau Server ou Tableau Cloud, cliquez sur l’icône Groupe dans l’infobulle.
    
    ![Un nuage de points avec deux groupes de points de données, un en bas à gauche et un en haut à droite, avec une icône de pièce jointe en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc14.png)

Les repères sélectionnés sont regroupés et tous les autres membres sont regroupés dans une catégorie "Autre". Le nouveau champ de groupe est ajouté automatiquement à Couleur. Pour plus d’informations sur le regroupement de champs à l’aide de l’option Autre, consultez [Inclure un autre groupe](https://help.tableau.com/current/public/desktop/fr-ca/sortgroup_groups_creating.htm#Include).

![Un nuage de points qui affiche la relation entre le profit et les ventes, segmenté par sous-catégorie.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc15.png)

**Remarque :** si Couleur contient déjà des champs, ceux-ci sont déplacés vers Détail et remplacés par le champ de groupe.

Lorsque vous créez des groupes en sélectionnant des repères, il est possible que ces repères représentent plusieurs dimensions. Par exemple, vous pouvez avoir un nuage de points qui montre les Ventes par rapport au Profit par région et par Sous-catégorie. Dans ce cas, une sélection de repères représentera des membres des deux dimensions Région et Sous-catégorie. Lorsque la sélection représente plusieurs dimensions, utilisez le menu Groupe pour spécifier si vous souhaitez grouper sur Toutes les dimensions ou sur une dimension particulière.

![Un nuage de points avec une infobulle indiquant les options de pièces jointes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc16.png)

Dans l’exemple ci-dessus, les 5 repères sélectionnés représentent les regroupements suivants d’une sous-catégorie :

- Ouest, photocopieurs
- Ouest, relieurs
- Ouest, accessoires
- Est, photocopieurs
- Centre, photocopieurs
- Sud, Art
- Sud, Enveloppes
- Sud, Étiquettes
- Ouest, Enveloppes
- Ouest, Étiquettes

Les vues ci-dessous montrent les résultats du regroupement de ces mesures sur Toutes les dimensions, Sous-catégorie et Région.

<table class="table--plain"><tbody><tr><th>Toutes les dimensions</th><th>Sous-catégorie</th><th>Région</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/ad-hoc17.png" alt="Un nuage de points qui affiche la relation entre le profit et les ventes, segmenté par sous-catégorie."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/ad-hoc18.png" alt="Un graphique en nuage de points avec deux groupements de points de données."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/ad-hoc19.png" alt="Un nuage de points représente visuellement la corrélation entre le profit et les ventes, avec des distinctions régionales codées par couleur."></td></tr><tr><td style="vertical-align: top;">Les 5 repères sont regroupés et le reste des repères est ajouté à une catégorie "Autre".</td><td style="vertical-align: top;">Tous les repères associés à l’une des trois sous-catégories sont regroupés et tout le reste est ajouté dans une catégorie "Autre".</td><td style="vertical-align: top;">Tous les repères associés à l’une des quatre catégories sont regroupés et tout le reste est ajouté dans une catégorie "Autre".</td></tr></tbody></table>