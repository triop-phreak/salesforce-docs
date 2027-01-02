---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 571edc0f1ca692ca3f100f52ede2b48a016f3579146d93d037d88b7bda2f0f7a
title: Détecter les coordonnées d’image d’arrière-plan
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/bkimages_coordinates.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/bkimages_coordinates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 708797d6deaa208a67df34deef84e3eb170e5e7bf60bedc4837bee4d8cf3f06c
description: Plot data points on a background image by creating an X/Y coordinate table and joining it to your data.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Détecter les coordonnées d’image d’arrière-plan

Dans de nombreux scénarios, vous souhaiterez peut-être mapper vos données sur une image d’arrière-plan et non sur une carte Tableau. Cet article explique comment tracer des points de données sur une image d’arrière-plan.

Il y a plusieurs étapes à ce processus :

1. Créez une table dans votre source de données pour les coordonnées X et Y.
2. Connectez-vous à votre source de données dans Tableau Desktop et liez la table de coordonnées avec le reste de vos données.
3. Importez votre image d’arrière-plan et créez la vue.
4. Annotez les points sur l’image d’arrière-plan.
5. Ajoutez les coordonnées à la table de coordonnées dans votre source de données.
6. Actualisez votre source de données dans Tableau.

## Étape 1 : Créer la table de coordonnées

Créez une table dans votre source de données qui contient des colonnes pour identifier une marque unique. Dans cet exemple, il y a trois colonnes :

- La première colonne contient l’identifiant unique pour chaque repère.
- Les deux autres colonnes sont pour les coordonnées X et Y.

Après la création de vos colonnes, joignez la nouvelle table de coordonnées à la source de données d’origine. La liaison est basée sur l’identifiant unique utilisé à la fois dans la source de données d’origine et la table de coordonnées (l’identifiant qui représente un repère unique).

1. Sélectionnez une échelle appropriée pour votre image d’arrière-plan. Si l’image est plus large que haute, utilisez X : 0-100 et Y : 0-50.
2. Pour cet exemple, ouvrez le fichier Excel Sample - Superstore de votre référentiel Tableau dans Excel et sélectionnez un nouvel onglet de feuille.
3. Sur le nouvel onglet, placez une seule ligne dans une table qui contient un des identifiants uniques et les points finaux X et Y sélectionnés pour vos deux échelles.
    
    Dans ce cas, la **Sous-catégorie de produits** correspond à une colonne dans Sample - Superstore et un de ses membres est **Tables**. Le point final **X** est **100** et le point final **Y** est **50** parce qu’il s’agit de l’échelle pour l’image d’arrière-plan.
    
    ![Une table affiche des informations sur les sous-catégories de produits.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage1_1.png)
4. Changez le nom de l’onglet pour **Coords** et enregistrez le fichier.

## Étape 2 : Se connecter à la table de coordonnées

1. Dans un nouveau classeur Tableau, sélectionnez **Se connecter aux données**.
2. Dans la boîte de dialogue **Se connecter aux données**, sélectionnez **Microsoft Excel**, puis cliquez sur **Suivant**.
3. Sur la page Source de données, procédez comme suit :

- Faites glisser la feuille Commandes vers la zone Jointure.
- Faites glisser la feuille Coordonnées vers la zone Jointure.
- Cliquez sur l’icône de jointure pour modifier la jointure existante.
- Dans la boîte de dialogue Jointure qui s’ouvre, sélectionnez **Gauche**, puis sélectionnez **Sous-catégorie de produits** pour la colonne **Source de données** et **Nom de produit (Coordonnées)** pour la colonne **Coordonnées**.
    
    ![Une table de jointure avec une jointure gauche sous Sous-catégorie de produit et Nom du produit (coordonnées).](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage13_1.png)

5. Fermez la boîte de dialogue Jointure, puis sélectionnez l’onglet Feuille pour atteindre la feuille de calcul.

## Étape 3 : Importer l’image d’arrière-plan

1. Dans la nouvelle feuille de calcul, sélectionnez **Cartes** > **Images d’arrière-plan**, **Exemple - Hypermarché**. Ceci ouvre la boîte de dialogue Images d’arrière-plan.
2. Dans la boîte de dialogue **Images d’arrière-plan**, cliquez sur **Ajouter une image**.
3. Dans la boîte de dialogue **Ajouter l’image d’arrière-plan**, naviguez et sélectionnez le fichier.
4. Pour **Champ X**, sélectionnez **X** dans la liste.
    
    **Remarque :** Si vous ne voyez pas le champ X dans la liste, cela signifie que vous devez modifier le champ X pour être un chiffre continu.  
      
    Pour modifier le champ pour qu’il soit un chiffre, faites un clic droit sur le champ **X** dans le volet Données, puis sélectionnez **Modifier le type de données** > **Chiffre (Entier)**. Pour modifier le champ pour qu’il soit continu, faites un clic droit sur le champ **X** dans le volet Données, puis sélectionnez **Convertir en continu**.  
      
    Répétez ces étapes pour le champ **Y**.
5. Dans la zone de texte **Droite**, saisissez **100** (100 correspond au nombre utilisé dans la table de coordonnées).
6. Pour **Champ Y**, sélectionnez **Y** dans la liste.
7. Dans la zone de texte **Haut**, saisissez **50** (50 correspond au nombre utilisé dans la table de coordonnées). Assurez-vous de taper dans la zone de texte correcte.
    
    ![La boîte de dialogue Ajouter une image d’arrière-plan.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage3_1.png)
8. Cliquez sur **OK**, puis cliquez sur **OK** dans la boîte de dialogue **Images d’arrière-plan**. (Ignorez le paramètre **Valide** de **Non** dans la boîte de dialogue **Images d’arrière-plan**.)

## Étape 4 : Rechercher les coordonnées

1. Dans le volet Données, faites glisser **X** sur l’étagère **Colonnes** et **Y** sur l’étagère **Lignes**.
2. Sur l’étagère **Colonnes**, faites un clic droit sur **X** et sélectionnez **Dimension**.
3. Sur l’étagère **Lignes**, faites un clic droit sur **Y** et sélectionnez **Dimension**.
    
    **Remarque :** Cette étape est uniquement nécessaire si les champs X et Y ont été apportés dans Tableau en tant que Mesures.
    
    L’image d’arrière-plan apparaît dans la vue.
    
    ![Un tableau de bord avec une image d’arrière-plan.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage4_1.png)
4. Faites un clic droit sur l’axe des x et sélectionnez **Modifier l’axe**.
    
    ![L’option Modifier un axe dans un menu déroulant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage5_0_0.png)
5. Dans la boîte de dialogue **Modifier l’axe**, sélectionnez **Fixe**, puis dans la zone de texte **Début**, saisissez **0** et dans la zone de texte **Fin**, saisissez **100**.
6. Cliquez sur **OK**.
7. Faites un clic droit sur l’axe des x et sélectionnez **Modifier l’axe**.
8. Dans la boîte de dialogue **Modifier l’axe**, sélectionnez **Fixe**, puis dans la zone de texte **Début**, saisissez **0** et dans la zone de texte **Fin**, saisissez **50**.
9. Cliquez sur **OK**.
    
    Désormais, les axes démarrent à zéro.
    
    ![Une image d’arrière-plan d’un plan d’étage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage7_1.png)
10. Faites un clic droit n’importe où dans l’image où vous souhaitez rechercher des coordonnées, puis sélectionnez **Annoter** > **Point**.
    
    Pour plus d’informations sur les repères ou points d’annotation dans la vue, consultez la rubrique [Ajout d’annotations](https://help.tableau.com/current/public/desktop/fr-ca/annotations_annotations_add.htm) dans l’aide de Tableau.
    
    ![Un menu déroulant avec des options pour annoter un point ou une zone.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage8_1.png)
11. Dans la boîte de dialogue **Modifier l’annotation**, cliquez sur **OK**.
12. Répétez les étapes 10 et 11 pour chaque point que vous souhaitez annoter.
    
    Les coordonnées apparaissent sur l’image d’arrière-plan en tant qu’appel. Vous pouvez déplacer une légende à un endroit où vous la verrez mieux. Pour cela, il suffit de cliquer dessus et de la faire glisser. Vous pouvez également redimensionner la légende en déplaçant l’une des poignées de taille. Vous pouvez déplacer un point de coordonnées vers un nouvel emplacement en cliquant et déplaçant la pointe de flèche; les coordonnées dans la légende changent pour refléter le nouvel emplacement.
    
    ![Un rectangle rouge met en surbrillance les coordonnées sur un plan d’étage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage10_1.png)
13. Ajoutez ces coordonnées à la feuille Coordonnées dans le fichier Excel Exemple - Hypermarché et enregistrez les modifications.
    
    ![La table affiche les sous-catégories de produits et leurs valeurs X et Y respectives.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage11_1.png)
14. Dans Tableau, sélectionnez **Données** > **Exemple - Hypermarché** > **Actualiser**.
    
    La vue actualisée affiche les repères aux emplacements des coordonnées.
    
    Si vous ne souhaitez pas continuer à afficher les appels, vous pouvez les sélectionner et les supprimer sur l’image d’arrière-plan.
    
    ![Un plan d’étage avec quatre points bleus marqués de coordonnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/BackgroundImage12_1.png)

## Autres idées

Essayez de placer une autre mesure sur l’étagère Taille et placez une Dimension ou une Mesure sur Couleur sur la fiche Repères. Ajoutez vos propres formes personnalisées. Développez des analyses puissantes et uniques en créant des actions entre cette vue et vos autres analyses.

Si vous souhaitez masquer les échelles X et Y, faites un clic droit dans le champ respectif sur l’étagère Colonnes ou Lignes et décochez **Afficher l’en-tête**.

## Voir également

- [Utiliser des images d’arrière-plan dans vos vues](https://help.tableau.com/current/public/desktop/fr-ca/bkimages.htm)
- [Cartes et analyse des données géographiques dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps.htm)