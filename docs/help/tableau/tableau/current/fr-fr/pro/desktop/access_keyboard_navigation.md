---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d3b735092745f6cc72ff59fb796e035e05a9bd7a6cce1de7f24f032be972d75
title: Accessibilité au clavier pour Tableau sur le Web
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e121ec8826519d2f2db43c2ae8f387557f0025b0e3a7d52d084f594506aba89
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Accessibilité au clavier pour Tableau sur le Web

## Création de vues et de tableaux de bord

Les utilisateurs peuvent créer des visualisations et des tableaux de bord et interagir avec eux dans Tableau Cloud ou Tableau Server en utilisant les normes WAI-ARIA communément prises en charge pour la navigation au clavier.

### Séquences de touches pour la création de visualisations

Utilisez ces commandes clavier pour créer des visualisations sans vous servir de la souris.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Action</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Séquences de touches</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer le focus vers l’avant dans les éléments de la visualisation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabulation</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer le focus vers l’arrière dans les éléments de la visualisation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Maj+Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Sélectionner et ouvrir un menu contextuel</p><p>Développer ou réduire une fiche</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Entrée </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ouvrir le menu contextuel</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Entrée </span>ou <span class="uicontrol">Maj+F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sélectionner ou désélectionner un élément dans le schéma</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Barre d’espacement</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer la pile vers la gauche</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flèche gauche</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer le champ vers la droite</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flèche droite</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Annuler l’action et revenir au dernier emplacement</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Échap</span></td></tr></tbody></table>

### Combinaisons de touches par glisser-déposer

Utilisez ces commandes clavier pour glisser-déposer des éléments sans vous servir de la souris.

| Action | Séquences de touches |
| --- | --- |
| Passer en mode glisser-déposer | Appuyez sur Entrée au niveau d’une destination (par exemple, Colonnes) via le menu contextuel |
| Avancer | Flèche droite ou flèche bas |
| Reculer | Flèche gauche ou flèche haut |
| Déposer l’élément | Barre d’espacement |
| Annuler | Échap |

### Combinaisons de touches pour la création de tableaux de bord

Utilisez ces commandes au clavier pour ajouter et supprimer des feuilles de calcul dans le tableau de bord, naviguer dans le tableau de bord et accéder aux menus contextuels d’un tableau de bord.

| Action | Séquences de touches |
| --- | --- |
| Déplacement entre les sections, les zones, la poignée de déplacement et le menu de zone | Tab ou Maj+Tab |
| Sélectionner ou désélectionner une zone ; activer le bouton de focus | Barre d’espacement |
| Accéder au contenu de la zone ; activer le bouton de focus | Entrée |
| Quitter le contenu de la zone, puis désélectionner la zone | Échap |
| Se déplacer dans le contenu de la zone ou entre les boutons du menu de zone | Touches fléchées |
| Ouvrir le menu contextuel de la zone | Ctrl+Entrée |

## Interagir avec des vues

Les utilisateurs qui ont reçu un lien vers une visualisation conforme à WCAG dans Tableau Cloud ou Tableau Server peuvent interagir avec elle en utilisant les normes WAI-ARIA communément prises en charge pour la navigation au clavier. La navigation au clavier suivante s’applique également aux vues intégrées.

### Tous les composants

| Action | Séquences de touches |
| --- | --- |
| Déplacer le focus sur le composant de navigation suivant | Tab |
| Déplacer le focus sur le composant de navigation précédent | Maj+Tab |
| Activation de bouton | Barre d’espacement ou Entrée |

### Panneau de navigation et barre d’outils

Pour ignorer le panneau de navigation et la barre d’outils, sélectionnez Passer au contenu.

| Action | Séquences de touches |
| --- | --- |
| Déplacer le focus sur le composant suivant dans le volet de navigation | Tab |
| Déplacer le focus sur l’élément suivant dans la barre d’outils | Droite |
| Déplacer le focus sur l’élément précédant dans la barre d’outils | Gauche |
| Activer le bouton de la barre d’outils sélectionné | Entrée |
| Quitter la fenêtre du bouton de la barre d’outils | Échap |
| Dans la fenêtre du bouton de la barre d’outils, déplacer le focus entre les composants | Tab |
| Dans la fenêtre du bouton de la barre d’outils, déplacer le focus des menus déroulants | Touches fléchées |
| Sélectionner un nouvel élément de menu dans les menus déroulants | Entrée |
| Déplacez le focus entre les personnes ou les groupes dans une boîte de sélection utilisateur | Haut/bas |
| Supprimer ou retirer des ajouts dans une fenêtre de la barre d’outils sélectionnée | Supprimer |

### Fenêtre de la barre d’outils Vues personnalisées

| Action | Séquences de touches |
| --- | --- |
| Renommer la vue personnalisée | Ctrl+R |
| Définir la vue personnalisée par défaut | Ctrl+D |
| Activer/désactiver l’option Rendre visible pour les autres | Ctrl+P |
| Supprimer la vue personnalisée sélectionnée | Windows : Supprimer  
Mac OS : Fn+Supprimer |

### Volet Commentaires

| Action | Séquences de touches |
| --- | --- |
| Appliquer un instantané de commentaire à la vue | Entrée ou barre d’espacement |
| Supprimer un commentaire | Supprimer ou Retour arrière |

### Onglets Feuilles

| Action | Séquences de touches |
| --- | --- |
| Déplacer le focus sur l’élément précédent | Gauche/Haut |
| Déplacer le focus sur l’élément suivant | Droit/Bas |
| Accéder à l’onglet ciblé | Entrée |

### Légendes

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td>Déplacer le focus sur l’élément précédent</td><td>Haut</td></tr><tr><td>Déplacer le focus sur l’élément suivant</td><td>Bas</td></tr><tr><td>(Une seule colonne) Déplacer le focus sur l’élément précédent, (Plusieurs colonnes) Déplacer le focus sur la gauche</td><td>Gauche</td></tr><tr><td>(Une seule colonne) Déplacer le focus sur l’élément suivant, (Plusieurs colonnes) Déplacer le focus sur la droite</td><td>Droite</td></tr><tr><td>Déplacer le focus sur le premier élément</td><td>Début</td></tr><tr><td>Déplacer le focus sur le dernier élément</td><td>Fin</td></tr><tr><td>Activer/désactiver la sélection d’éléments</td><td>Barre d’espacement</td></tr><tr><td><p>Activer/désactiver le surlignage</p><p class="note"><b>Remarque </b>: ceci est l’équivalent clavier de <span class="uicontrol">Surligner les éléments sélectionnés</span>.</p></td><td>Entrée</td></tr><tr><td><p>Effacer toutes les sélections d’éléments</p><p class="note"><b>Remarque</b>&nbsp;: pour accentuer le contraste du texte dans les éléments de légende, sélectionnez des éléments de légende individuels, puis activez/désactivez le surlignage.</p></td><td>Échap</td></tr></tbody></table>

### Filtres

| Action | Séquences de touches |
| --- | --- |
| Déplacer le focus sur l’élément précédant | Gauche/Haut |
| Déplacer le focus sur l’élément suivant | Droit/Bas |
| Déplacer le focus sur le premier élément | Début |
| Déplacer le focus sur le dernier élément | Fin |
| Activer/désactiver la sélection (sélectionner/désélectionner les cases à cocher, sélectionner/désélectionner les cases d’option) | Barre d’espacement |
| Appliquer les modifications, si les boutons Annuler ou Appliquer sont disponibles | Entrée |
| Restaurer les paramètres par défaut | Échap |

### Contrôles de filtre et recherche

| Action | Séquences de touches |
| --- | --- |
| Déplacer le focus de l’élément de filtre vers les boutons de contrôle de filtre (recherche, Valeur unique (liste)/Valeurs multiples (liste), Valeur unique (liste déroulante), Valeurs multiples (liste déroulante), Inclure/exclure des valeurs). Appuyez sur Barre d’espacement pour sélectionner un bouton. | Maj+Tab |
| Déplacer le focus dans le menu déroulant | Touches fléchées |
| Choisir un élément de menu | Entrée |
| Appuyer sur le bouton Recherche et entrer un terme à rechercher | Barre d’espacement |
| Appuyer pour effacer la saisie dans la recherche. Appuyez à nouveau sur Échap pour ignorer la recherche. | Échap |

### Commandes de paramètres

#### Valeur unique (liste)

| Action | Séquences de touches |
| --- | --- |
| Déplacer le focus sur l’élément précédant | Gauche/Haut |
| Déplacer le focus sur l’élément suivant | Droit/Bas |
| Valider la sélection et mettre à jour la valeur du paramètre | Barre d’espacement |

#### Valeur unique (liste déroulante)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td><p>Liste déroulante réduite&nbsp;: déplacer le focus sur l’élément précédent et valider la valeur,</p><p>Liste déroulante ouverte&nbsp;: déplacer le focus sur l’élément précédent et valider la valeur; ne valide pas la valeur</p></td><td>Haut</td></tr><tr><td><p>Liste déroulante réduite : déplacer le focus sur l’élément suivant et valider la valeur,</p><p>Liste déroulante ouverte&nbsp;: déplacer le focus sur l’élément suivant et valider la valeur; ne valide pas la valeur</p></td><td>Bas</td></tr><tr><td><p>Liste déroulante réduite : liste de domaine ouverte ou fermée,</p><p>Liste déroulante ouverte&nbsp;: valider la sélection de l’élément de focus</p></td><td>Barre d’espacement</td></tr><tr><td>Liste déroulante ouverte&nbsp;: liste de domaine réduire sans sélection</td><td>Échap</td></tr></tbody></table>

#### Curseur

| Action | Séquences de touches |
| --- | --- |
| Voir l’élément précédent dans le domaine et valider | Gauche/Haut |
| Voir l’élément suivant dans le domaine et valider | Droit/Bas |

### Fenêtre Afficher les données

**Remarque :** les raccourcis au clavier pour Afficher les données sont disponibles dans Tableau Cloud, Tableau Server et Tableau Desktop.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td>Déplacer le focus vers une visualisation</td><td>Dans un tableau de bord ou un classeur, appuyez sur Entrée</td></tr><tr><td><p>Avec une visualisation dans le focus, ouvrez la fenêtre <span class="uicontrol">Afficher les données</span></p><p class="note"><b>Remarque&nbsp;:</b> le lecteur d’écran que vous utilisez peut nécessiter la combinaison de touches de modification (Maj, Ctrl, Alt, Cmd) en conjonction avec Entrée. Consultez la documentation de votre lecteur d’écran.</p></td><td>Maj+Entrée</td></tr><tr><td>Déplacer le focus vers n’importe quelle cellule de la grille de données</td><td>Touches fléchées</td></tr><tr><td>Interagir avec les cellules d’une grille</td><td>Utilisez les touches fléchées pour naviguer jusqu’à la cellule. Appuyez sur Entrée pour vous concentrer sur un élément d’une cellule. Interagissez ensuite avec l’élément à l’aide de la navigation au clavier, comme la touche Entrée ou la barre d’espacement. Pour revenir au mode navigation, appuyez sur Échap.</td></tr><tr><td>Déplacer une colonne</td><td>Dans la grille de données, utilisez les touches fléchées pour déplacer le focus sur une cellule de la colonne souhaitée. Appuyez sur Entrée, utilisez la touche fléchée vers le bas pour sélectionner <span class="uicontrol">Déplacer vers la gauche</span> ou <span class="uicontrol">Déplacer vers la droite</span>, puis appuyez sur Entrée.</td></tr><tr><td>Trier par colonne</td><td>Dans la grille de données, utilisez les touches fléchées pour déplacer le focus sur une cellule de la colonne souhaitée. Appuyez sur Entrée, utilisez la touche fléchée vers le bas pour sélectionner <span class="uicontrol">Trier dans l’ordre croissant</span> ou <span class="uicontrol">Trier dans l’ordre décroissant</span>, puis appuyez sur Entrée.</td></tr><tr><td>Supprimer une colonne</td><td>Dans la grille de données, utilisez les touches fléchées pour déplacer le focus sur une cellule de la colonne souhaitée. Appuyez sur Entrée, utilisez la touche fléchée vers le bas pour sélectionner <span class="uicontrol">Supprimer</span>, puis appuyez sur Entrée.</td></tr><tr><td>Déplacer le focus vers une autre table de données</td><td>Appuyez sur Tab pour déplacer le focus vers l’onglet <span class="uicontrol">Résumé</span>. Utilisez la touche fléchée vers le bas pour déplacer le focus sur la table de données souhaitée dans le volet <span class="uicontrol">Onglets</span>.</td></tr><tr><td>Modifier le nombre de lignes</td><td>Appuyez sur Tab pour déplacer le focus sur le champ de nombre de lignes. Tapez le numéro de ligne souhaité, puis appuyez sur Entrée.</td></tr><tr><td>Afficher ou masquer les alias</td><td>Appuyez sur Tab pour déplacer le focus vers l’onglet <span class="uicontrol">Paramètres</span>. Appuyez sur Entrée pour afficher les alias, puis appuyez à nouveau sur Entrée pour les masquer.</td></tr><tr><td>Ajouter ou supprimer des champs</td><td>Appuyez sur Tab pour déplacer le focus sur le bouton <span class="uicontrol">Afficher les champs</span>. Appuyez sur Entrée pour afficher une liste de champs dans la source de données. Utilisez les touches fléchées pour déplacer le focus sur chaque nom de champ. Appuyez sur Entrée pour supprimer tous les champs indésirables de la grille de données. Pour rajouter des champs à la grille de données, appuyez sur Entrée dans le champ souhaité pour le resélectionner.</td></tr><tr><td>Télécharger les données telles qu’elles s’affichent dans la fenêtre <span class="uicontrol">Afficher les données</span></td><td>Appuyez sur Tab pour déplacer le focus sur le bouton <span class="uicontrol">Télécharger</span>, puis appuyez sur Entrée. Un fichier CSV contenant votre vue personnalisée des téléchargements de données dans votre navigateur.</td></tr><tr><td>Fermer la fenêtre <span class="uicontrol">Afficher les données</span></td><td>Windows : Alt+F4<br>Mac OS&nbsp;: Cmd+W</td></tr></tbody></table>

Dans la fenêtre Afficher les données, il existe plusieurs taquets de tabulation qui vous permettent de personnaliser les données qui s’affichent.

![Exemple de tableau affiché dans la fenêtre Afficher les données avec des légendes indiquant la séquence des taquets de tabulation](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_viewdata_tabstops.png)

- **A** - Cellule sélectionnée dans la grille de données
- **B** - Volet Onglets, développer/réduire
- **C** - Volet Onglets, sélection actuelle
- **D** - Champ Nombre de lignes
- **E** - Bouton Paramètres
- **F** - Bouton Afficher les champs
- **G** - Bouton Télécharger

### En-têtes de visualisation

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td>Déplacer le focus vers une visualisation</td><td>Dans un tableau de bord ou un classeur, appuyez sur Entrée</td></tr><tr><td>Avec une visualisation dans le focus, déplacer vers les en-têtes gauche, haut, droit ou bas</td><td>Touches fléchées</td></tr><tr><td>Naviguer dans un en-tête</td><td>Entrée</td></tr><tr><td><p>Naviguer dans un en-tête ou un en-tête imbriqué</p></td><td>Touches fléchées</td></tr><tr><td>Activer/désactiver la surbrillance de l’en-tête</td><td>Barre d’espacement</td></tr><tr><td>Sortir d’un en-tête</td><td>Échap</td></tr></tbody></table>

### Exemple : parcourir une vue dans Tableau Cloud ou Tableau Server

Cet exemple montre comment vous pouvez accéder à une vue à l’aide de la navigation au clavier et interagir avec elle.

1. Appuyez sur Tab pour déplacer le focus vers la visualisation.
    
    **Remarque :** Le bouton Passer au contenu vous permet d’ignorer le panneau de navigation et la barre d’outils. Pour accéder directement à la page Vues, appuyez sur Entrée pour sélectionner Passer au contenu.
    
    ![Bouton Passer au contenu](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/Skip_to_content.png)
    
    **Remarque :** dans un classeur comportant plusieurs onglets de feuille, appuyez sur Tab pour déplacer le focus vers le volet Onglets et utilisez les touches fléchées pour déplacer le focus entre les onglets. Appuyez ensuite sur Entrée ou sur la barre d’espacement pour ouvrir une feuille spécifique.
    
    ![Bordure bleue autour d’une visualisation indiquant que le focus est sur la visualisation](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_vizfocus.png)
    
    Cette image présente la zone de visualisation dans une feuille. Une bordure bleue indique le focus.
2. Accédez aux filtres et aux légendes de la vue en appuyant sur Tab.
    
    Pour modifier un paramètre de filtre, appuyez sur Tab pour déplacer le focus vers le filtre, puis appuyez sur les touches fléchées pour passer d’un élément à l’autre.
    
    - Appuyez sur la barre d’espacement pour activer/désactiver les sélections d’éléments.
    - Pour les filtres déroulants - Appuyez sur Entrée pour appliquer les modifications de filtre. Appuyez sur Échap pour rétablir les modifications aux paramètres par défaut.
    
    Pour surligner les éléments de légende, appuyez sur Tab pour déplacer le focus vers la légende, puis appuyez sur les touches fléchées pour passer d’un élément à l’autre.
    
    - Appuyez sur la barre d’espacement pour activer/désactiver les sélections d’éléments.
        
        **Remarque** : pour accentuer le contraste du texte dans les éléments de légende, sélectionnez des éléments de légende individuels, puis activez/désactivez le surlignage.
    - Appuyez sur Entrée pour surligner les éléments de légende sélectionnés dans la vue. Appuyez à nouveau sur Entrée pour désactiver le surlignage.
    - Appuyez sur Échap pour effacer toutes les sélections d’éléments.
    
    Consultez le tableau de séquences de touches au début de cet article pour une liste des options de séquences de touches applicables aux légendes et aux filtres.
3. Pour accéder aux données sous-jacentes pouvant être lues par votre lecteur d’écran, mettez le focus sur la zone de visualisation puis appuyez sur Entrée.
    
    **Remarque** : votre lecteur d’écran peut nécessiter la combinaison de touches de modification (Maj, Ctrl, Alt, Cmd) en conjonction avec Entrée. Consultez la documentation de votre lecteur d’écran pour plus d’informations.
    
    ![Bordure bleue autour d’une visualisation indiquant que le focus est sur la visualisation](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_viewfocus.png)
    
    La fenêtre **Afficher les données** s’ouvre dans une nouvelle fenêtre de navigateur.
    
    ![Un exemple de table est affiché dans l’onglet Résumé de la fenêtre Afficher les données.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_viewdata_summary.png)
    
    Dans la fenêtre Afficher les données, la première cellule de la grille de données est dans le focus. Utilisez les touches fléchées pour déplacer le focus sur n’importe quelle cellule de la grille de données.
    
    Avec une cellule dans le focus, appuyez sur Entrée pour ouvrir le menu contextuel et déplacer, trier ou supprimer une colonne.
    
    ![Exemple de table affichée dans l’onglet Résumé de la fenêtre Afficher les données avec affichage du menu contextuel](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_viewdata_columncontext.png)
    
    Pour déplacer le focus vers le volet Onglets, appuyez sur Tab. Appuyez sur Entrée pour développer ou réduire le volet.
    
    Pour modifier les données affichées dans la table, appuyez sur Tab pour déplacer le focus dans le volet Onglets . Utilisez les touches fléchées pour déplacer le focus sur une table de données spécifique, puis appuyez sur Entrée.
    
    Appuyez sur Tab pour déplacer le focus sur le champ de nombre de lignes. Pour modifier le nombre de lignes, tapez sur le numéro de ligne souhaité et appuyez sur Entrée.
    
    Appuyez sur Tab pour déplacer le focus vers l’onglet Paramètres. Appuyez sur Entrée pour afficher les alias, puis appuyez à nouveau sur Entrée pour les masquer.
    
    Appuyez sur Tab pour déplacer le focus sur le bouton Afficher les champs. Appuyez sur Entrée pour afficher une liste de champs dans la source de données. Utilisez les touches fléchées pour déplacer le focus sur chaque nom de champ. Appuyez sur Entrée pour basculer la sélection des champs dans la grille de données.
    
    ![Exemple de tableau affiché dans l’onglet Résumé de la fenêtre Afficher les données avec affichage du menu Afficher les champs](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_viewdata_showfields.png)
    
    Appuyez sur Tab pour déplacer le focus vers l’onglet Télécharger. Appuyez sur Entrée. Un fichier CSV contenant vos données personnalisées est téléchargé dans votre navigateur.
    
    **Remarque :** le navigateur Web que vous utilisez peut nécessiter une combinaison de touches différente pour ouvrir les fichiers téléchargés. Consultez la documentation de votre navigateur Web.
    
    Appuyez sur ALT+F4 (Windows) ou Cmd+W (Mac OS) pour fermer la fenêtre Afficher les données.
4. Pour accéder aux boutons de la barre d’outils, déplacez le focus sur la zone de la barre d’outils, puis utilisez la flèche droite pour passer au bouton suivant de la barre d’outils.
    
    Appuyez sur Entrée pour activer le bouton Commentaires de la barre d’outils.
    
    Tapez votre commentaire dans le champ Ajouter un commentaire. Pour ajouter un instantané à votre commentaire, appuyez sur Tab pour déplacer le focus sur le bouton d’instantané. Appuyez sur Entrée pour ajouter un instantané. Appuyez sur Tab pour déplacer le focus vers l’onglet Publier. Appuyez sur Entrée pour ajouter le commentaire.
    
    Appuyez sur Tab pour passer d’une option à l’autre dans la fenêtre du bouton, y compris pour quitter la fenêtre.

## Gérer le contenu

Utilisez les interactions clavier suivantes pour gérer le contenu sur Tableau Server ou Tableau Cloud.

### Organiser vos favoris ou vos collections

Dans votre page Favoris ou Collections, vous pouvez déplacer des éléments lorsque le contenu est affiché dans une grille. L’ordre dans lequel vous organisez les éléments apparaît comme l’ordre personnalisé dans le menu Trier par. Pour plus d’informations, consultez [Marquer les favoris](https://help.tableau.com/current/pro/desktop/fr-fr/favorites.htm).

| Action | Séquences de touches |
| --- | --- |
| Choisir l’élément | Windows : Alt+Haut Mac OS : Option+Haut |
| Déplacer l’élément à gauche | Gauche |
| Déplacer l’élément à droite | Droite |
| Annuler le déplacement | Échap ou Tab |
| Déposer l’élément | Windows : Alt+Bas Mac OS : Option+Bas |

## Interagir avec Tableau Pulse

### Modifier les définitions Tableau Pulse

Lorsque vous créez ou modifiez une définition de métrique dans Tableau Pulse, vous pouvez utiliser le clavier pour parcourir les étapes et en ignorer certaines.

![Étapes de définition de Tableau Pulse](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/pulse_edit_definition_stepper.png)

| Action | Séquences de touches |
| --- | --- |
| Passer à l’étape suivante dans la liste des étapes | Droit/Bas |
| Passer à l’étape précédente dans la liste des étapes | Gauche/Haut |
| Ouvrir l’étape sélectionnée | Entrée |
| Retour à la liste des étapes | Échap |
| Passer au bouton Enregistrer ou Suivant | Windows : Ctrl+Maj+Entrée  
Mac OS : Cmd+Maj+Entrée |
| Passer au bouton Annuler | Windows : Ctrl+Maj+Retour arrière  
Mac OS : Cmd+Maj+Supprimer |