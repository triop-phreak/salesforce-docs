---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc52c098f7bf190d9e25a44cd0a91a039a6120f7b85f98293d9e285b1acaa711
title: Créer un tableau de bord
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dashboards_create.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dashboards_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be5d946685dab3aa706ecfa18db49148b84681ad2b8162f07b5487927d4bb69e
description: Create a dashboard by combining sheets, adding objects, and setting interactivity.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer un tableau de bord

Après avoir créé une ou plusieurs feuilles, vous pouvez les intégrer dans un tableau de bord, ajouter de l’interactivité et bien d’autres options. Pour une démonstration pas à pas de ce processus, visionnez la vidéo de formation [Création de tableaux de bord dans Tableau Desktop](https://www.tableau.com/fr-ca/node/106947?playlist=509089) (4 minutes).

**Conseil :** pour une mise en route rapide, consultez [Utiliser des accélérateurs pour visualiser rapidement des données](https://help.tableau.com/current/public/desktop/fr-ca/accelerators.htm).

Pour des ressources et vidéos connexes, consultez [Création de tableaux de bord dans Tableau Desktop](https://www.tableau.com/fr-ca/node/106947?playlist=509089).

## Créer un tableau de bord et ajouter ou remplacer des feuilles

Vous créez un tableau de bord en suivant une procédure presque identique à celle de la création d’une feuille de calcul.

1. Dans la partie inférieure du classeur, cliquez sur l’icône Nouveau tableau de bord :
    
    ![L’icône Nouveau tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/web_author_new_dashboard_icon.png)
2. Dans la liste Feuilles à gauche, faites glisser les vues vers votre tableau de bord à droite.
    
    ![Visualisation avec la feuille Prévision en surbrillance et une flèche indiquant qu’elle peut être glissée dans la vue.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_create.png)
3. Pour remplacer une feuille, sélectionnez-la dans le tableau de bord à droite. Dans la liste Feuilles à gauche, survolez la feuille de remplacement et cliquez sur le bouton Échanger les feuilles.
    
    ![Option permettant d’échanger des feuilles dans le tableau de bord Tableau.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_swap_sheets.png)
    
    **Remarque :** lorsque vous remplacez une feuille, Tableau conserve toute couleur de remplissage, de bordure ou d’arrière-plan. Toutefois, il se peut que vous deviez ajuster la taille de la feuille si le contenu diffère considérablement. Vous devrez peut-être aussi supprimer des éléments du tableau de bord spécifiques à la feuille précédente, tels que les filtres, qui deviennent vides.

## Ajout d’interactivité  

Vous pouvez ajouter de l’interactivité aux tableaux de bord pour améliorer la visibilité des données des utilisateurs. Essayez ces techniques :

- Dans le coin supérieur de la feuille, activez l’option Utiliser comme filtre pour utiliser les repères sélectionnés dans la feuille comme filtres pour les autres feuilles du tableau de bord.
    
    ![Une carte du nord-est des États-Unis dans Tableau Cloud sur laquelle s’affichent des régions codées en bleu et en orange et une option permettant de les utiliser comme filtre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/action_dashboards4_web.png)
- Lors de la création dans Tableau Desktop, ajoutez des actions pour utiliser plusieurs feuilles comme filtres, naviguer d’une feuille à l’autre, afficher des pages Web, etc. Pour plus d’informations, consultez [Actions et tableaux de bord](https://help.tableau.com/current/public/desktop/fr-ca/actions_dashboards.htm).

## Ajouter des objets de tableau de bord et définir leurs options  

Outre des feuilles, vous pouvez ajouter des objets de tableau de bord qui améliorent l’attrait visuel et l’interactivité. Voici des conseils pour chaque type d’objet :

- Les objets Horizontaux et Verticaux fournissent des [conteneurs de dispositions](https://help.tableau.com/current/public/desktop/fr-ca/dashboards_refine.htm#Use_a_layout_container) qui vous permettent de regrouper des objets associés et d’ajuster le redimensionnement de votre tableau de bord à mesure que les utilisateurs interagissent avec eux.
- Les objets Texte peuvent fournir des en-têtes, des explications et d’autres informations.
    
    **Remarque :** La mise en forme de texte enrichi compatible avec les liens hypertexte en direct dans une zone de texte n’est prise en charge que sur le Web.
- Les objets Image peuvent améliorer l’aspect visuel d’un tableau de bord, et vous pouvez les lier à des URL cibles spécifiques. (Bien que les objets Page Web puissent également être utilisés pour des images, ils conviennent mieux pour des pages Web complètes. L’objet Image fournit des options d’ajustement, de liaison et de texte alternatif spécifiques à l’image.)
- Les objets Pages Web affichent les pages cibles dans le contexte de votre tableau de bord. Veillez à vérifier [ces options de sécurité Web](#Be_security-savvy), et gardez à l’esprit que certaines pages Web (Google par exemple) ne s’autorisent pas à être intégrées.
    
    **Remarque :** pour des raisons de sécurité, votre administrateur Tableau peut empêcher les objets Page Web et les objets Image d’afficher les URL cibles.
- Les objets vides vous aident à ajuster l’espacement entre les éléments du tableau de bord.
- Les objets Navigation aident votre public à naviguer d’un tableau de bord à l’autre, ou vers d’autres feuilles ou histoires. Vous pouvez afficher du texte ou une image pour indiquer la destination du bouton à vos utilisateurs, spécifier des couleurs de bordure et de fond personnalisées et fournir des infobulles.
- Les objets de téléchargement permettent à votre public de créer rapidement un fichier PDF, une diaporama PowerPoint ou une image PNG d’un tableau de bord entier, ou un tableau croisé de feuilles sélectionnées. Les options de formatage sont similaires à celles des objets de navigation.
    
    **Remarque :** le téléchargement de tableau croisé n’est possible qu’après une publication sur Tableau Cloud ou Tableau Server.
- Les objets [Extension](https://help.tableau.com/current/public/desktop/fr-ca/dashboard_extensions.htm) vous permettent d’ajouter des fonctionnalités uniques aux tableaux de bord et de les intégrer avec des applications extérieures à Tableau.
- Les objets [Métrique Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#dashboard-object) vous permettent d’intégrer des fiches Métrique existantes dans votre tableau de bord. Les métriques que vous pouvez ajouter sont connectées aux mêmes sources de données publiées que celles utilisées par le classeur.

### Ajouter un objet

Dans la section Objets à gauche, faites glisser un élément vers le tableau de bord à droite :

![Flèche indiquant comment ajouter une page Web à un tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_object_drag1.png)

### Copier des objets

Vous pouvez copier et coller des objets soit dans le tableau de bord actuel, soit à partir de tableaux de bord dans d’autres feuilles et fichiers. Vous pouvez même copier des objets entre Tableau Desktop et Tableau dans votre navigateur Web.

Cependant, vous ne pouvez pas copier les éléments suivants :

- Feuilles dans un tableau de bord
- Éléments qui reposent sur une feuille spécifique, tels que des filtres, des paramètres et des légendes
- Conteneurs de disposition avec un élément que vous ne pouvez pas copier à l’intérieur, comme une feuille ou un filtre
- Objets dans une disposition pour les appareils
- Titres de tableau de bord

**Astuce :** en plus des commandes de menu décrites ci-dessous, vous pouvez également utiliser les raccourcis clavier standard pour copier et coller sur votre système d’exploitation.

1. Sélectionnez un objet de tableau de bord et dans le menu des objets, sélectionnez Copier l’élément de tableau de bord. Sinon, dans le menu principal, sélectionnez Tableau de bord > Copier l’élément de tableau de bord sélectionné.
    
    ![Menu contextuel de l’objet Tableau de bord développé, avec l’option Copier l’élément du tableau de bord sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_copy_object.png)
2. Accédez au tableau de bord où vous souhaitez coller l’objet. Ensuite, vous pouvez soit choisir de ne rien coller dans le coin supérieur gauche du tableau de bord, soit sélectionner un élément existant à coller à côté.
3. Dans Tableau Desktop, choisissez Fichier > Coller. Dans un navigateur, choisissez Édition > Coller ou utilisez le raccourci clavier pour coller.
4. L’objet est collé 10 pixels en dessous et à droite du coin supérieur gauche du tableau de bord ou de l’objet sélectionné. Pour déplacer l’objet collé, faites glisser la poignée en haut.
    
    ![Barre Copier ou Déplacer mise en surbrillance dans un tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_copy_move.png)

**Remarque :** les boutons Afficher/Masquer copiés peuvent cibler l’objet d’origine ou être désactivés. Pour savoir comment corriger le problème, consultez [Afficher et masquer les objets en cliquant sur un bouton](#Show).

### Définir les options pour les objets

Cliquez sur l’objet pour le sélectionner. Cliquez ensuite sur la flèche dans le coin supérieur pour ouvrir le menu de raccourci. (Les options de menu varient selon l’objet.)

![Menu contextuel Visualisation sur un tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ds-editobject.gif)

### Options détaillées pour les objets Image

Vous pouvez soit insérer des fichiers image dans des tableaux de bord, soit créer un lien vers des images publiées sur le Web. Dans les deux cas, vous pouvez spécifier une URL que l’image ouvre lorsque l’utilisateur clique dessus, ce qui ajoute de l’interactivité à votre tableau de bord.

**Remarques :** Les URL des images Web nécessitent le préfixe HTTPS pour une sécurité améliorée. Pour les URL d’image avec d’autres préfixes, utilisez l’objet Page Web.  
Pour des raisons de sécurité, Tableau bloque le chargement des fichiers SVG contenant des scripts. Si votre objet image contient un script, supprimez-le du fichier SVG ou enregistrez l’image dans un format différent, tel que .png ou .jpeg.

1. Depuis la section Objets à gauche, faites glisser un objet Image vers votre tableau de bord à droite. Ou, sur un objet Image existant dans un tableau de bord, cliquez sur le menu contextuel dans le coin supérieur et choisissez Modifier l’image.
2. Cliquez sur Insérer un fichier image pour intégrer un fichier image dans le classeur ou sur Lien vers l’image pour créer un lien vers une image Web.
    
    Envisagez de créer un lien vers une image Web dans les cas suivants :
    
    - L’image est très grande et le public de votre tableau de bord la visualisera dans un navigateur. (À la différence des images Web, les images insérées doivent être téléchargées chaque fois qu’une feuille s’ouvre, ce qui ralentit les performances.)
    - L’image est un fichier GIF animé. (Les images insérées ne prennent pas en charge les GIF animés.)

![Boîte de dialogue Modifier l’objet Image.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_web_image.png)

4. Si vous insérez une image, cliquez sur Choisir pour sélectionner le fichier. Si vous créez un lien vers une image, saisissez son URL Web.
5. Définissez les autres options d’ajustement d’image, de liaison URL et de texte alternatif. (Le texte alternatif décrit l’image dans les applications de lecture d’écran pour améliorer l’accessibilité.)

### Options détaillées pour les objets de navigation et de téléchargement

Les objets de navigation et de téléchargement proposent plusieurs options uniques qui vous aident à indiquer visuellement la destination de navigation ou le format de fichier.

![Exemple de bouton de texte d’un tableau de bord qui chevauche une carte des États-Unis avec le texte suivant : ouvrir la visualisation Retards de vol.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_button_text.png)

Bouton de navigation utilisant du texte pour le style du bouton

1. Dans le coin supérieur de l’objet, cliquez sur le menu d’objet et sélectionnez Modifier le bouton.
    
    ![Menu des boutons développé et option Bouton Modifier sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_button_edit.png)
2. Effectuez l’une des actions suivantes :
    - Dans le menu Naviguer vers, choisissez une feuille en dehors du tableau de bord actuel.
    - Dans le menu Exporter vers, choisissez un format de fichier.
3. Choisissez l’image ou le texte comme Style de bouton, spécifiez l’image ou le texte à afficher, puis définissez les options de formatage associées.
4. Pour le texte de l’infobulle, ajoutez le texte explicatif qui apparaît lorsque les utilisateurs survolent le bouton. Ce texte est facultatif et particulièrement adapté aux boutons Image. (Par exemple, vous pouvez entrer « Ouvrir la visualisation Ventes » pour clarifier la destination d’un bouton de navigation qui s’affiche sous forme de graphique de vente miniature.)

**Remarque :** lorsque vous visualisez un tableau de bord publié, il vous suffit de cliquer sur un bouton pour naviguer ou exporter. Lors de la création d’un tableau de bord, vous devez toutefois cliquer sur Alt-clic (Windows) ou Option-clic (macOS).

### Afficher et masquer les objets en cliquant sur un bouton

Les boutons Afficher/Masquer permettent aux observateurs d’un tableau de bord de rendre visibles ou invisibles les objets de tableau de bord, en les révélant uniquement lorsque nécessaire.

#### Comment les objets masqués affectent les dispositions

Lorsqu’un objet flottant est masqué, il révèle simplement tous les objets en dessous. Les boutons Afficher/Masquer peuvent être particulièrement utiles lorsque vous souhaitez masquer temporairement un groupe flottant de filtres pour révéler une visualisation plus complète.

![Un conteneur de tableau de bord flottant masqué pour agrandir l’affichage de la visualisation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_showhide.png)

Lorsqu’un objet en mosaïque est masqué, les résultats dépendent du niveau de l’objet dans la hiérarchie de disposition.

- Dans la plupart des cas, vous souhaiterez placer les objets que vous prévoyez de masquer dans un conteneur de disposition Horizontal ou Vertical, car d’autres objets dans le conteneur rempliront l’espace des objets masqués.
- En revanche, dans le conteneur de disposition en mosaïque tout en haut de la hiérarchie de disposition, un objet masqué laisse un espace vide.

#### Ajouter et configurer un bouton Afficher/Masquer

1. Sélectionnez un objet de tableau de bord.
2. Dans le menu contextuel situé dans le coin supérieur de l’objet, sélectionnez Ajouter un bouton Afficher/Masquer.
    
    ![Menu contextuel de conteneur de tableau de bord avec l’option pour ajouter/masquer un bouton.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_showhide_add.png)
3. Dans le menu Bouton, choisissez Modifier le bouton.
    
    ![Menu contextuel avec l’option Bouton Modifier.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_showhide_edit.png)
4. Définissez ces options :

- L’Élément de tableau de bord à afficher/masquer spécifie l’objet cible. (Un objet ne peut être la cible que d’un seul bouton Afficher/Masquer à la fois. Sélectionnez Aucun si vous voulez cibler l’objet avec un autre bouton Afficher/Masquer.)
- Style de bouton spécifie si une image ou du texte s’affiche pour le bouton.
- L’Aspect des boutons indique à quoi ressemble le bouton lorsque l’élément est à la fois affiché et masqué. Cliquez sur Élément affiché et Élément masqué pour choisir différentes images ou textes pour chaque État.
- Le Texte de l’infobulle fournit un texte explicatif qui s’affiche lorsque les utilisateurs survolent le bouton. (Par exemple, vous pouvez saisir « Afficher ou masquer les filtres » pour un conteneur avec menus de filtres.)

6. Si nécessaire, faites glisser le bouton vers un autre emplacement ou redimensionnez-le pour mieux l’adapter à votre disposition.

**Remarque :** lors de l’affichage d’un tableau de bord publié, il suffit de cliquer sur un bouton Afficher/Masquer pour rendre l’objet visible ou invisible. Lors de la création d’un tableau de bord, vous devez toutefois cliquer sur Alt-clic (Windows) ou Option-clic (macOS).

### Sécurité des objets Page Web

Si vous incluez des objets Page Web dans votre tableau de bord, vous pouvez optimiser la sécurité en procédant comme suit.

#### Utiliser le protocole HTTPS lorsque c’est possible

Il est recommandé d’utiliser HTTPS (https://) dans vos URL. La connexion de votre tableau de bord vers la page Web sera ainsi chiffrée. De plus, si Tableau Server exécute HTTPS et que vous utilisez HTTP dans l’URL, les navigateurs de vos utilisateurs ne seront pas en mesure d’afficher la page Web vers laquelle l’URL pointe. Si vous ne spécifiez pas de protocole, HTTP sera le protocole par défaut.

#### Options de sécurité pour les objets Page Web (Tableau Desktop uniquement)

Choisissez Aide > Paramètres et Performances > Définir la sécurité des vues Web du tableau de bord et définissez les options ci-dessous. (Dans certaines entreprises, ces options sont contrôlées sur toutes les machines par un administrateur Tableau.)

Remarque : toutes les modifications que vous apportez à ces options de sécurité s’appliquent aux objets Page Web existants et nouvellement créés.

- **Activer JavaScript :** autorise la prise en charge JavaScript dans la vue Web. Désélectionner cette option peut entraîner le dysfonctionnement dans le tableau de bord de certaines pages Web qui nécessitent JavaScript.
- **Activer les plug-ins :** active l’utilisation de n’importe quel plug-in sur la page Web, tel qu’un lecteur Adobe Flash ou QuickTime.
- **Bloquer les fenêtres contextuelles :** lorsque cette option est sélectionnée, les fenêtres contextuelles sont bloquées.
- **Activer les actions de survol d’URL :** autorise les actions de survol d’URL. Pour plus d’informations, consultez [Actions d’URL](https://help.tableau.com/current/public/desktop/fr-ca/actions_url.htm).
- **Activer les objets Page Web et les images Web** Permet d’afficher des URL cibles dans les objets Page Web et Image. Si vous désélectionnez cette option, les objets Page Web et les objets Image qui incluent des liens vers le Web restent dans le tableau de bord mais n’affichent aucun contenu.