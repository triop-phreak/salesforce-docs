---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd1d8e6cdde320e52f3e2d40b9f9f05876fe1a1f50ade29d9d8b60cb11aae723
title: Création d’une histoire
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/story_create.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/story_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38e251eacdbef04313d54494330521cc16bc08ee5dd0f7f25f370475d9149d4a
description: Create a story and add story points in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer une histoire

Utilisez les histoires pour construire un cas convaincant qui montre comment les faits sont connectés et comment les décisions sont associées aux résultats.Vous pouvez ensuite publier votre histoire sur le Web ou le présenter à un public.

Chaque plan de reportage peut être basé sur une vue ou un tableau de bord différent, ou l’histoire entière peut être basée sur la même visualisation à différents stades, avec différents filtres et annotations.

## Créer un plan de reportage

1. Cliquez sur l’onglet Nouvelle histoire.
    
    ![Icône Nouvelle histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_new_story.png)
    
    Tableau ouvre une nouvelle histoire en tant que point de départ :
    
    ![Écran Nouvelle histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_new_screen.png)
2. Dans l’angle inférieur gauche de l’écran, choisissez la taille de votre histoire.Choisissez l’une des tailles prédéfinies ou définissez une taille personnalisée, en pixels :
    
    ![Définir une taille d’histoire fixe.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_size.png)
    
    **Remarque :** choisissez la taille à laquelle votre histoire sera visualisée, et non pas celle à laquelle vous la créez.
3. Par défaut, votre histoire récupère son titre du nom de sa feuille.Pour le modifier, faites un clic droit sur l’onglet de la feuille et choisissez Renommer la feuille.
    
    Si vous utilisez Tableau Desktop, vous pouvez également renommer une histoire en double-cliquant sur le titre.
4. Pour démarrer la création de votre histoire, double-cliquez sur une feuille à gauche pour l’ajouter à un plan de reportage.
    
    Dans Tableau Desktop, vous pouvez également faire glisser des feuilles dans votre plan de reportage.
    
    ![Une chronologie de zone est glissée sur l’espace de travail de l’histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_first_point.png)
    
    Lorsque vous ajoutez une feuille à un plan de reportage, elle reste associée à la feuille d’origine.Si vous modifiez la feuille d’origine, vos modifications seront automatiquement appliquées aux plans de reportage qui utilisent cette feuille.
    
    Si vous utilisez Tableau Cloud pour créer sur le Web et que Interrompre les mises à jour auto est activé dans la feuille d’origine, la feuille de l’histoire sera vide jusqu’à ce que les mises à jour automatiques redémarrent.
5. Cliquez sur Ajouter un sous-titre pour résumer le plan du reportage.
    
    Dans Tableau Desktop, vous pouvez mettre en évidence une conclusion clé à l’attention de vos observateurs en faisant glisser un objet texte vers la feuille de calcul de l’histoire et en entrant un commentaire.
6. Pour mettre en exergue l’idée principale de ce plan de reportage, vous pouvez modifier un filtre ou un tri dans un champ de la vue.Ensuite, enregistrez vos modifications en cliquant sur Mettre à jour dans la barre d’outils de l’histoire au-dessus de la zone du navigateur :
    
    ![Icône Mettre à jour l’histoire](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_update_or_revert.png)
7. Ajoutez un autre plan de reportage en effectuant l’une des opérations suivantes :
    - Cliquez sur Vide pour utiliser une nouvelle feuille pour le plan de reportage suivant.
        
        ![Processus de création d’un nouveau plan de reportage.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_new_blank_point.png)
    - Commencez par personnaliser un plan de reportage et cliquez sur **Enregistrer en tant que nouveau** dans la barre d’outils au-dessus de la zone du navigateur.
        
        ![Icône d’enregistrement en tant que nouvelle histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_update_saveasnew.png)
    - Cliquez sur Dupliquer si vous souhaitez utiliser le plan de reportage actuel comme base d’un nouveau plan de reportage.

## Explorer les options de mise en page

Vous pouvez améliorer la présentation de votre histoire en utilisant les options de l’onglet Mise en page.

1. Cliquez sur l’onglet Mise en page.
2. Choisissez le style de navigateur le mieux adapté à votre histoire, et affichez ou masquez les flèches Suivant et Précédent.
    
    ![Onglet de disposition d’une histoire Tableau.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_layout_navigation.png)

## Mettre en forme une histoire

### Redimensionner les sous-titres (Tableau Desktop uniquement)

Parfois le texte d’un ou plusieurs de vos sous-titres est trop long pour tenir dans la hauteur du navigateur.Dans ce cas, vous pouvez redimensionner les sous-titres verticalement et horizontalement.

1. Dans le navigateur, sélectionnez un sous-titre.
2. Faites glisser la bordure vers la gauche ou vers la droite pour redimensionner horizontalement le sous-titre ou bien sélectionnez un angle et faites glisser en diagonale pour le redimensionner verticalement et horizontalement.
    
    La nouvelle taille est appliquée à tous les sous-titres dans le navigateur.

![Redimensionner un sous-titre de plan de reportage.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_format4.png)

Lorsque vous redimensionnez un sous-titre, vous ne pouvez sélectionner que la bordure de gauche, de droite ou du bas.

### Adapter un tableau de bord à une histoire

Vous pouvez ajuster un tableau de bord à la taille exacte d’une histoire.Par exemple, si le format exact de votre histoire est de 800 par 600 pixels, vous pouvez réduire ou agrandir un tableau de bord de sorte qu’il tienne dans cet espace.

Cliquez sur le menu déroulant **Taille** depuis le tableau de bord et sélectionnez l’histoire dans laquelle vous voulez le faire tenir.

![Adapter un tableau de bord à une histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_format9.png)

### Mettre en forme la trame de fond, le titre et les objets texte d’une histoire (Tableau Desktop uniquement)

Pour ouvrir le volet **Mettre en forme l’histoire**, sélectionnez Format \> Histoire.

![Volet Formater l’histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_quick5.png)

### Supprimer toute la mise en forme (Tableau Desktop uniquement)

- Pour rétablir les paramètres de format par défaut de l’histoire, cliquez sur le bouton Supprimer en bas du volet **Mise en forme de l’histoire**.
- Pour supprimer un seul paramètre de mise en forme, cliquez avec le bouton droit (Windows) ou faites un Ctrl+clic (macOS) sur le paramètre de mise en forme à annuler dans le volet **Formater l’histoire**.Ensuite, sélectionnez Supprimer.
    
    Par exemple, si vous voulez supprimer l’alignement du titre de l’histoire, cliquez avec le bouton droit (Ctrl+clic sur Mac) sur **Alignement** dans la section **Titre**, puis sélectionnez Supprimer.
    
    ![Suppression de toute la mise en forme d’une histoire.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_format5.png)

## Supprimer un plan du reportage

Cliquez sur le signe X dans la barre d’outils au-dessus du sous-titre du point :

![Option de suppression d’un plan du reportage.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_delete_storypoint.png)

## Présenter votre histoire

1. Dans Tableau Desktop, cliquez sur le bouton Mode Présentation![Icône de présentation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/story_present_icon.png) dans la barre d’outils.Sinon, vous pouvez [publier l’histoire](https://help.tableau.com/current/pro/desktop/fr-fr/publish_workbooks_share.htm) sur Tableau Cloud ou Tableau Server, et cliquer sur le bouton Plein écran en haut à droite du navigateur.
2. Pour naviguer dans votre histoire, cliquez sur la flèche à droite du plan de reportage.Ou bien, dans Tableau Desktop, utilisez les touches fléchées sur votre clavier.
3. Pour quitter les modes Présentation ou Plein écran, appuyez sur **Echap**.