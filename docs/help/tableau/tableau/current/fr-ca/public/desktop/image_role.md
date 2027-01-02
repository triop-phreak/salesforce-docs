---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 626d328baff752a8a3272cc09b226ee1c4a862b4d105fd19001e223bd7ad2269
title: Ajouter dynamiquement des images Web aux feuilles de calcul
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/image_role.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/image_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a3728e03d9dcd2742285f60e394a601a0ca0609583af2cab46b6c067bc7a3d7
description: Assign an image role to URL fields to add web images dynamically to worksheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Ajouter dynamiquement des images Web aux feuilles de calcul

Chez Tableau, nous savons que les images sont un outil puissant lors de l’analyse des données. Imaginez que vous regardiez une visualisation des ventes mensuelles de chaussures. Les données vous indiquent que vous avez vendu plus de talons hauts que de compensés, mais vous ne pouvez pas imaginer la différence entre les deux types de chaussures. C’est là qu’intervient le rôle d’image. Vous pouvez ajouter dynamiquement des images Web à vos feuilles de calcul et les utiliser dans vos en-têtes pour ajouter des détails visuels.  
  
![Visualisation avec des images de chaussures ainsi que le type de chaussures et les ventes](/tableau/current/fr-ca/public/desktop/fr-ca/Img/imagerole_1.png)  

## Préparer votre source de données

Le rôle d’image peut être attribué à des champs de dimension discrets contenant des URL pointant vers des images Web. Pour préparer vos données, assurez-vous que vos champs d’image répondent aux exigences définies par Tableau pour se voir attribuer un rôle d’image :

- Assurez-vous que vos URL accèdent aux fichiers image .png, .jpeg, .jpg, .svg, .webp, .jfif, .ico ou .gif.
- Vérifiez que chaque URL commence par http ou https. Si aucun protocole de transport n’est inclus, Tableau suppose https.
- Optimisez le nombre d’images utilisées dans votre jeu de données. Habituellement, vous pouvez charger jusqu’à 500 images par champ.
- Assurez-vous que la taille de chaque fichier image est inférieure à 200 Ko.

**Remarque :** si vous utilisez Tableau 23.1 ou une version antérieure, vos URL doivent accéder aux fichiers image avec les extensions de fichier .jpg, .jpeg ou .png.  
  
Dans Tableau 23.2 et versions ultérieures, les fichiers .gif sont pris en charge, mais les **animations** .gif s’affichera uniquement sur Tableau Cloud et Tableau Server avec un rendu côté client. Dans Tableau Desktop et Tableau Server avec un rendu côté serveur, le fichier .gif s’affichera sous forme d’image statique.  
  
Selon la complexité de votre visualisation, Tableau peut utiliser par défaut un rendu côté serveur, ce qui limite le nombre d’images à 100 par champ. Pour en savoir plus sur les paramètres de complexité et le rendu côté serveur, consultez [Configurer le rendu côté client](https://help.tableau.com/current/server/fr-ca/browser_rendering.htm).

### Exemple de jeu de données :

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: -1788px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nom du produit</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">URL de l’image du produit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ventes de produits</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Appartements</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/flats.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12&nbsp;118</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Talons hauts</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/highheels.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15&nbsp;865</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chaussures de course</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/runningshoes.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14&nbsp;200</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Compensés</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">https://img.example.com/wedges.png</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">8&nbsp;665</td></tr></tbody></table>

## Attribuez un rôle d’image à vos URL

Une fois connecté à votre source de données, vous pouvez attribuer un rôle d’image à vos URL à partir de la page Source de données ou du volet Données d’une feuille de calcul.

### À partir de la page Source de données :

1. Localisez la colonne contenant des URL d’image.
2. Faites un clic droit (contrôle+clic sur Mac) sur l’icône en haut à gauche de la colonne et sélectionnez Rôle d’image > URL .  
    L’icône se transforme en icône d’image et vos images sont prêtes à être utilisées.  
      
    ![Option de source de données pour attribuer un rôle d’image aux URL](/tableau/current/fr-ca/public/desktop/fr-ca/Img/imagerole_3.png)

### À partir d’une feuille de calcul :

1. Ouvrez une nouvelle feuille de calcul.
2. Localisez un champ de dimension discrète contenant des URL d’image.
3. Faites un clic droit (contrôle+clic sur Mac) sur le champ de dimension et sélectionnez Rôle d’image > URL.  
    L’icône se transforme en icône d’image et vos images sont prêtes à être utilisées.  
      
    ![Option de volet de données pour attribuer un rôle d’image aux données](/tableau/current/fr-ca/public/desktop/fr-ca/Img/imagerole_2.png)

## Ajoutez des images à vos visualisations

Depuis votre feuille de calcul, faites glisser le champ Rôle d’image sur l’étagère Lignes ou Colonnes. Vous pouvez maintenant voir des images avec leurs données associées sur votre visualisation.  
  
![Créer un rôle d’image dans le volet de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/imagerole_addtoviz2.gif)

## Partagez vos visualisations

Vous pouvez exporter vos classeurs avec des images et les partager. Assurez-vous que les images utilisées dans vos visualisations peuvent être consultées par toutes les personnes avec lesquelles vous partagez vos visualisations. Par exemple, si vous utilisez des images hébergées sur un serveur interne derrière un pare-feu, assurez-vous que toutes les personnes avec lesquelles vous partagez la visualisation disposent des autorisations suffisantes pour accéder aux images. Dans cet exemple, les utilisateurs qui visualisent la visualisation alors qu’ils sont connectés au même serveur ne devraient pas rencontrer de problèmes pour voir les images. Mais les utilisateurs qui exportent la visualisation au format pdf sur un serveur Tableau Cloud peuvent ne pas voir les images.

Si vous exportez votre classeur et que votre visualiseur tente de l’ouvrir dans Tableau 2022.3 ou une version antérieure, votre visualiseur ne pourra pas voir les images.

**Remarque :** il est recommandé de toujours aligner un champ Rôle d’image avec une description textuelle pour rendre le contenu accessible aux lecteurs d’écran et autres logiciels d’accessibilité.

## Résolution des problèmes liés aux connexions

Parfois, les images ne s’affichent pas si vous dépassez le nombre d’images autorisé par champ, si vous avez des fichiers image volumineux sur une visualisation complexe ou si vous visualisez la visualisation sur un appareil mobile. Cette section vous aide à résoudre ces erreurs.

### Aucune des images ne s’affiche dans ma visualisation

Il y a trop d’images dans la visualisation

Selon la complexité de votre visualisation, vous pouvez généralement charger 500 images par champ. Si vous avez une visualisation complexe, il se peut qu’elle utilise par défaut le rendu côté serveur. Avec le rendu côté serveur, vous pouvez charger 100 images par champ.

Si vous obtenez un message d’erreur indiquant qu’il y a trop d’images dans la visualisation, filtrez les images et réessayez.

Tableau n’a pas pu accéder aux images

Si vous recevez des icônes d’image cassées au lieu de vos images, vérifiez d’abord que vous disposez des autorisations suffisantes pour afficher les images (ou si, par exemple, elles se trouvent derrière un pare-feu). Tableau doit pouvoir accéder aux images, et les images ne peuvent pas nécessiter une authentification distincte pour les afficher.

Si vous êtes sûr d’être autorisé à afficher les images et qu’elles respectent les exigences de taille, vérifiez que les images Web sont activées sur votre page de paramètres.

Dans Tableau Desktop :

1. Dans votre classeur, cliquez sur Aide dans la barre d’outils.
2. Sélectionnez Paramètres et performances > Définir la sécurité de l’affichage Web du tableau de bord.
3. Assurez-vous que l’option Activer les objets de page Web et les images Web est cochée.

Dans Tableau Cloud :

1. Dans la page d’accueil, cliquez sur Paramètres.
2. Sous général, faites défiler vers le bas et localisez Objets de page Web et images Web.
3. Assurez-vous que l’option Activer les objets de page Web et les images Web est cochée.

### Certaines images ne s’affichent pas dans ma visualisation

Le fichier image est trop volumineux

Chaque fichier image doit être inférieur à 200 Ko pour être rendu. Vérifiez la taille de votre fichier image et réessayez.

Vous utilisez une version antérieure de Tableau

Si vous utilisez Tableau 23.1 ou une version antérieure, seuls les fichiers .png, .jpeg et .jpg sont pris en charge. Mettez à niveau votre version de Tableau ou utilisez un type de fichier pris en charge pour la version de Tableau que vous utilisez.

L’URL de l’image doit commencer par http ou https

Chaque URL d’image doit commencer par http ou https. Tableau ne prend actuellement pas en charge les appels FTP/SMTP. Vérifiez le format de votre URL et réessayez.

Le fichier image doit être une URL

Un rôle d’image peut être attribué uniquement aux URL qui naviguent vers des fichiers .png, .jpeg ou .jpg, .svg, .webp, .jfif, .ico, .bmp ou .gif. Vérifiez le format de votre URL et réessayez.

Le type de fichier image n’est pas pris en charge

Un rôle d’image peut être attribué uniquement aux URL qui naviguent vers des fichiers .png, .jpeg ou .jpg, .svg, .webp, .jfif, .ico, .bmp ou .gif. Vérifiez le format de votre URL et réessayez.

Si vous utilisez Tableau 23.1 ou une version antérieure, seuls les fichiers .png, .jpeg et .jpg sont pris en charge. Mettez à niveau votre version de Tableau ou utilisez un type de fichier pris en charge pour la version de Tableau que vous utilisez.  
Dans Tableau 23.2 et versions ultérieures, les fichiers .gif sont pris en charge, mais les **animations** .gif s’affichera uniquement sur Tableau Cloud et Tableau Server avec un rendu côté client. Dans Tableau Desktop et Tableau Server avec un rendu côté serveur, le fichier .gif s’affichera sous forme d’image statique.  

Le fichier image contient des caractères incorrects

Un rôle d’image ne peut pas être attribué aux URL contenant les caractères suivants :

< > & \\ ^ '

ou les séquences de caractères suivantes :

.. \\\\. \\r \\n \\t

Vérifiez que votre URL ne contient aucun de ces caractères ou séquences de caractères et réessayez.

### Les images ne s’affichent pas en dehors de ma feuille de calcul

Les images ne s’affichent pas dans la visualisation dans l’infobulle

La visualisation dans l’infobulle est traitée avec un rendu côté serveur, ce qui vous permet de charger jusqu’à 100 images par champ. Vérifiez que vous avez moins de 100 images par champ et réessayez.

Pour plus d informations sur le rendu côté serveur et côté client, consultez [Configurer le rendu côté client](https://help.tableau.com/current/server/fr-ca/browser_rendering.htm).

Pour plus d’informations sur une visualisation dans une infobulle, consultez [Créer des vues dans des infobulles (visualisation dans une infobulle)](https://help.tableau.com/current/pro/desktop/fr-ca/viz_in_tooltip.htm).

Les images ne s’affichent pas dans la vue en miniature

La vue en miniature est traitée avec un rendu côté serveur, ce qui vous permet de charger jusqu’à 100 images par champ. Vérifiez que vous avez moins de 100 images par champ et réessayez.

Pour plus d informations sur le rendu côté serveur et côté client, consultez [Configurer le rendu côté client](https://help.tableau.com/current/server/fr-ca/browser_rendering.htm).

Les images ne s’affichent pas lorsque j’exporte mon classeur

Toutes les exportations et fonctionnalités liées à l’exportation sont traitées avec un rendu côté serveur, ce qui vous permet de charger jusqu’à 100 images par champ. Vérifiez que vous avez moins de 100 images par champ et réessayez.

Les images ne s’affichent pas sur un appareil mobile

Les appareils mobiles ont un seuil de complexité inférieur à celui des ordinateurs, de sorte que le traitement est effectué via un rendu côté serveur, ce qui vous permet de charger jusqu’à 100 images par champ. Vérifiez que vous avez moins de 100 images par champ et réessayez.

Vous pouvez modifier les paramètres de complexité sur votre appareil mobile. Pour plus d’informations sur les seuils de complexité, consultez [Configurer le seuil de complexité pour les ordinateurs et les appareils mobiles](https://help.tableau.com/current/server/fr-ca/browser_rendering.htm#configure-the-complexity-threshold-for-computers-and-mobile-devices).