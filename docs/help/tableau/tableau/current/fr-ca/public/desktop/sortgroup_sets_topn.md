---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a21389ce2b59777df52acd35643e67385ce128da14f2c1ad73a2e75aa4d8b8a
title: Ensembles pour N premiers et autres
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/sortgroup_sets_topn.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/sortgroup_sets_topn.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e6f2e832f6e962caa3419b2dc39bfb18b943886c923fb20bedd6f167ff19bf4
description: Use sets and a parameter to create a Top N and Others view.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ensembles pour N premiers et autres

Si vous collectez des ensembles volumineux de données que vous souhaitez visualiser, vous trouverez peut-être que la limitation de la quantité d’informations affichées à un sous-ensemble important d’enregistrements vous aide à travailler avec les données et à répondre à des questions relatives aux données de manière plus efficace.

Cet article décrit comment créer une vue interactive qui sépare vos clients en deux groupes dynamiques :

- Les 10 principaux clients
- Tous les autres clients

La vue inclut une commande que vos utilisateurs peuvent ajuster pour modifier le nombre de clients inclus dans le groupe des principaux clients. Lorsque vous modifiez le nombre, la vue est actualisée en conséquence.

### Ensembles et sources de données prises en charge

La méthode décrite dans cet article pour la création d’une vue des principaux clients utilisent la fonctionnalité d’entrée/de sortie des ensembles.

Les ensembles ont été introduits dans Tableau Desktop, version 8.0.

Pour les connexions en direct, la fonctionnalité Inclus/Exclus requiert une source de données relationnelles ou multidimensionnelles.

Si vous utilisez une source de données basée sur un fichier, par exemple un classeur Microsoft Excel ou un fichier texte, vous pouvez prendre un extrait avec lequel vous pouvez créer des ensembles.

### Étape 1 : Créer le paramètre

1. Dans Tableau Desktop, ouvrez un nouveau classeur et connectez-vous à la source de données Sample-Superstore.
2. Ouvrez une nouvelle feuille de calcul.
3. Dans le volet Données, cliquez sur la flèche déroulante en haut à droite et sélectionnez Créer un paramètre.
4. Dans la boîte de dialogue Créer un paramètre, suivez la procédure ci-dessous :

- Dans la zone de texte Nom, saisissez Top Customers 2.
- Comme Type de données, sélectionnez Entier.
- Comme Valeur actuelle, entrez 5.
- Pour Valeurs autorisées, sélectionnez Plage.
- Sous Plage de valeurs, procédez comme suit :
    
    - Cliquez sur Minimum et entrez 5.
    - Cliquez sur Maximum et entrez 20.
    - Cliquez sur Taille d’incrément et entrez 5.

Ce paramètre sera utilisé en combinaison avec l’ensemble Top N Customers by Sales, que vous allez créer lors de l’étape suivante, pour ajuster la valeur des N premiers dans la vue.

### Étape 2 : Créer l’ensemble des N premiers clients

1. Dans le volet Données, cliquez sur la dimension **Customer Name** et sélectionnez **Créer** > **Ensemble**.
2. Dans la boîte de dialogue Créer un ensemble qui s’affiche, effectuez la procédure suivante :

- Dans la zone de texte **Nom**, saisissez **Top N Customers by Sales**.
- Cliquez sur l’onglet **Top**.
- Sélectionnez **Par champ**.
- Dans la liste déroulante (Catégorie) du champ, sélectionnez **Sales**.
- Dans la liste déroulante des agrégations, sélectionnez **Sum**.

- Lorsque vous avez terminé, cliquez sur **OK**.

### Étape 3 : Configurer la vue

1. Dans le volet Données, sous **Ensembles**, faites glisser **Top N Customers by Sales** vers l’étagère **Lignes**.
2. Faites glisser **Customer Name** vers l’étagère **Lignes**, en le positionnant à droite de l’ensemble.
3. Faites glisser la mesure **Sales** sur l’étagère **Colonnes**.
4. Sur la barre d’outils, cliquez sur le bouton Trier dans l’ordre décroissant ![Icône de tri décroissant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/sort_descend.png) pour vous assurer que l’ensemble fonctionne.
    
    ![Un graphique à barres horizontales des ventes par ordre décroissant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/top-n-others2.1.png)
5. Dans le volet Données, cliquez sur l’ensemble **Top N Customers by Sales**, puis cliquez sur **Créer un champ calculé**.
6. Dans la boîte de dialogue Champ calculé qui s’affiche, effectuez la procédure suivante :

- Dans la zone de texte **Nom**, saisissez **Étiquettes des sous-ensembles**.
- Dans la zone de texte **Formule**, saisissez la formule suivante pour créer des étiquettes dynamiques pour les clients dans l’ensemble :
    
    `IF [Top N Customers by Sales]   THEN "Top " + str([Top Customers 2]) + " Customers"   ELSE "Others"   END`
- Lorsque vous avez terminé, cliquez sur **OK**.

8. Dans le volet Données, faites glisser **Étiquettes des sous-ensembles** vers l’étagère **Lignes**, en le plaçant entre l’ensemble N premiers et la dimension **Customer Name**.
9. Sur l’étagère **Lignes**, cliquez avec le bouton droit sur l’ensemble **IN/OUT(Top N Customers by Sales)** , puis décochez **Afficher l’en-tête**.

Ceci masque les étiquettes Entrée/sortie tout en conservant l’ordre de tri si bien que votre sous-ensemble n maximum apparaît toujours en haut de la vue.

11. Dans le volet Données, faites glisser l’ensemble **Top N Customers by Sales** vers **Couleur** dans la fiche **Repères**.
    
    ![Un graphique à barres horizontales qui affiche les ventes par client.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/top-n-others9.png)

### Étape 4 : Combiner l’ensemble N premiers avec un paramètre dynamique

1. Dans le volet **Données**, cliquez avec le bouton droit sur **Top N Customers by Sales**, puis sélectionnez **Modifier l’ensemble**.
2. Dans la boîte de dialogue Modification, procédez comme suit :
    
    - Sélectionnez l’onglet **Top**.
    - Cliquez sur le menu déroulant Valeur et sélectionnez le paramètre **Top Customers 2**.
    - Cliquez sur **OK**.

![N plus grands clients par ventes défini sur le paramètre dynamique Plus grands clients 2.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/top-n-others3.png)

Cela lie l’ensemble **Top N Customers by Sales** au paramètre dynamique **Top Customers 2**, au lieu de le lier à une liste statique de 10.

Ce paramètre sera utilisé en combinaison avec l’ensemble Top N Customers by Sales pour ajuster la valeur des N premiers dans la vue.

6. Dans le volet Données, sous Paramètres, faites un clic droit sur le paramètre **Top Customers 2** et sélectionnez **Afficher le paramètre**.
    
    Vous pouvez contrôler la valeur des N premiers grâce à la commande de paramètre **Top Customers 2** qui apparaît dans la vue.
    
    ![Créez un ensemble de plus grands clients.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/settopn2.gif)

## Conseils supplémentaires pour améliorer les fonctionnalités de la vue

Voici quelques étapes supplémentaires que vous pouvez réaliser pour donner à vos observateurs davantage de flexibilité lors de l’affichage des sous-ensembles clients.

1. Dans le menu déroulant du volet **Données**, sélectionnez **Créer un paramètre**.
2. Dans la boîte de dialogue Créer un paramètre qui s’affiche, effectuez la procédure suivante :

- Pour **Nom**, saisissez **Développer ou réduire**.
- Pour **Type de données**, sélectionnez **Chaîne**.
- Pour **Valeurs autorisées**, sélectionnez **Liste**.
- Dans la **Liste de valeurs**, saisissez les valeurs **Développer** et **Réduire**.
    
    ![Liste de valeurs pour le paramètre Développer ou Réduire.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/top-n-param-dialog.png)
- Lorsque vous avez terminé, cliquez sur **OK**.

4. Sélectionnez **Analyse** > **Créer un champ calculé**.
5. Dans la boîte de dialogue Créer un champ calculé qui s’affiche, effectuez l’opération suivante pour créer un calcul utilisant le paramètre que vous venez de créer. Ce calcul permet au public de spécifier comment afficher les clients dans le sous-ensemble Autres :

- Pour **Name**, entrez **Customer Names Calc**.
- Dans la zone Formule, entrez la formule suivante et cliquez sur **OK :**
    
    `IF [Expand or Collapse]="Collapse" THEN   IF [Top N Customers by Sales]   THEN [Customer Name]   ELSE "Others" END   ELSE [Customer Name] END`

7. Dans le volet Données, sous Paramètres, faites un clic droit sur le paramètre **Développer ou Réduire** et sélectionnez **Afficher le paramètre**.
8. À partir de l’étagère **Colonnes**, faites glisser la mesure **SUM(Sales)** sur **Étiquette** dans la fiche **Repères**.
9. Dans le volet Données, faites glisser **Customer Names Calc** directement au-dessus du champ **Customer Name** sur l’étagère **Lignes** pour le remplacer.
    
    ![Faites glisser un dossier et déposez-le sur l’étagère Ligne.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/OMsetTopN1.gif)

Vous pouvez maintenant utiliser la commande de paramètre **Développer ou réduire** pour afficher la liste des noms dans les principaux clients et les clients restants regroupés dans une seule entrée **Autres**.

![Paramètre Développer ou réduire.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/OMsetTopN2.gif)