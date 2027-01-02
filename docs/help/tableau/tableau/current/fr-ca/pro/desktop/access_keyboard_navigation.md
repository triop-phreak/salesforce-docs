---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a2760de71d0f38df5669041cbdbc857c563cb6251fbffcb0f13d6fdaae1752b
title: Accessibilité au clavier pour Tableau sur le Web
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 815d3a505e652477329e54b7a87d81fa4666836d6fb78802345d8b7a190a4563
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Accessibilité au clavier pour Tableau sur le Web

## Créer des vues et des tableaux de bord

Les utilisateurs peuvent créer des visualisations et des tableaux de bord et interagir avec ceux-ci dans Tableau Cloud ou Tableau Server conformément aux normes WAI-ARIA communément prises en charge pour la navigation au clavier.

### Touches pour la création de visualisations

Utilisez les raccourcis clavier référencés ci-dessous pour créer des visualisations sans vous servir de la souris.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Action</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Touches</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer la cible de saisie vers l’avant, dans la séquence des éléments de visualisation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabulation</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer la cible de saisie vers l’arrière, dans la séquence des éléments de visualisation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Maj+Tabulation</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Sélectionner et ouvrir un menu contextuel</p><p>Développer ou réduire une fiche</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Entrée </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ouvrir un menu contextuel</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Entrée</span> ou <span class="uicontrol">Maj+F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sélectionner ou désélectionner un élément du schéma</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Barre d’espace</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer un champ vers la gauche</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flèche vers la gauche</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Déplacer un champ vers la droite</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flèche vers la droite</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Annuler l’action et revenir à l’emplacement précédent</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Échap</span></td></tr></tbody></table>

### Touches pour glisser-déposer

Utilisez les raccourcis clavier référencés ci-dessous pour glisser-déposer des éléments sans vous servir de la souris.

| Action | Touches |
| --- | --- |
| Activer le mode glisser-déposer | Dans le menu contextuel, appuyez sur Entrée pour sélectionner une destination (par exemple, Colonnes) |
| Se déplacer vers l’avant | Flèche vers la droite ou vers le bas |
| Se déplacer vers l’arrière | Flèche vers la gaucheou vers le haut |
| Déposer l’élément | Barre d’espace |
| Annuler | Échap |

### Touches pour la création de tableaux de bord

Utilisez ces commandes au clavier pour ajouter et supprimer des feuilles de calcul dans le tableau de bord, y naviguer, et accéder à ses menus contextuels.

| Action | Touches |
| --- | --- |
| Se déplacer entre les régions, les zones, la poignée de déplacement et le menu de la zone | Tab ou Maj+Tab |
| Sélectionner ou désélectionner une zone; activer le bouton ciblé | Barre d’espace |
| Passer au contenu de la zone; activer le bouton ciblé | Entrée |
| Laisser le contenu de la zone, puis désélectionner la zone | Échap |
| Se déplacer dans le contenu de la zone ou entre les boutons de menu de la zone | Touches fléchées |
| Ouvrir le menu contextuel de la zone | Ctrl+Entrée |

## Interagir avec des vues

Les utilisateurs qui ont reçu un lien vers une vue conforme à la norme WCAG dans Tableau Cloud ou Tableau Server peuvent interagir avec celle-ci conformément aux normes WAI-ARIA communément prises en charge pour la navigation au clavier. La navigation au clavier suivante s’applique également aux vues intégrées.

### Tous les composants

| Action | Séquences de touches |
| --- | --- |
| Déplacer la cible de saisie sur le composant de navigation suivant | Tab |
| Déplacer la cible de saisie sur le composant de navigation précédent | Maj+Tab |
| Activation de bouton | Barre d’espace ou Entrée |

### Panneau de navigation et barre d’outils

Pour ignorer le volet de navigation et la barre d’outils, sélectionnez Passer au contenu.

| Action | Séquences de touches |
| --- | --- |
| Déplacer la cible de saisie sur le composant suivant dans le volet de navigation | Tab |
| Déplacer la cible de saisie sur l’élément suivant dans la barre d’outils | Droite |
| Déplacer la cible de saisie sur l’élément précédent dans la barre d’outils | Gauche |
| Activer le bouton de la barre d’outils sélectionné | Entrée |
| Quitter le volet du bouton de la barre d’outils | Échap |
| Dans le volet du bouton de la barre d’outils, déplacer la cible de saisie entre composants | Tab |
| Dans le volet du bouton de la barre d’outils, déplacer la cible de saisie des menus déroulants | Touches fléchées |
| Sélectionner un nouvel élément de menu dans les menus déroulants | Entrée |
| Déplacer la cible de saisie entre les personnes ou les groupes dans une boîte de sélection utilisateur | Haut/bas |
| Supprimer ou retirer des ajouts dans un volet de la barre d’outils sélectionnée | Supprimer |

### Volet de la barre d’outils Vues personnalisées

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
| Appliquer un instantané de commentaire à la vue | Entrée ou barre d’espace |
| Supprimer un commentaire | **Supprimer** ou **Effacement arrière** |

### Onglets Feuilles

| Action | Séquences de touches |
| --- | --- |
| Déplacer la cible de saisie sur l’élément précédent | Gauche/Haut |
| Déplacer la cible de saisie sur l’élément suivant | Droit/Bas |
| Accéder à l’onglet ciblé | Entrée |

### Légendes

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td>Déplacer la cible de saisie sur l’élément précédent</td><td>Haut</td></tr><tr><td>Déplacer la cible de saisie sur l’élément suivant</td><td>Bas</td></tr><tr><td>(Une seule colonne) Déplacer la cible de saisie sur l’élément précédent, (Plusieurs colonnes) Déplacer la cible de saisie sur la gauche</td><td>Gauche</td></tr><tr><td>(Une seule colonne) Déplacer la cible de saisie sur l’élément suivant, (Plusieurs colonnes) Déplacer la cible de saisie sur la droite</td><td>Droite</td></tr><tr><td>Déplacer la cible de saisie sur le premier élément</td><td>Début</td></tr><tr><td>Déplacer la cible de saisie sur le dernier élément</td><td>Fin</td></tr><tr><td>Activer/désactiver la sélection d’éléments</td><td>Barre d’espace</td></tr><tr><td><p>Activer/désactiver la mise en surbrillance</p><p class="note"><b>Remarque&nbsp;:</b> ceci est l’équivalent clavier de <span class="uicontrol">Mettre en surbrillance les éléments sélectionnés</span>.</p></td><td>Entrée</td></tr><tr><td><p>Effacer toutes les sélections d’éléments</p><p class="note"><b>Remarque&nbsp;:</b> pour afficher le texte des éléments de légende avec davantage de contraste, sélectionnez des éléments de légende individuels, puis activez/désactivez la mise en surbrillance.</p></td><td>Échap</td></tr></tbody></table>

### Filtres

| Action | Séquences de touches |
| --- | --- |
| Déplacer la cible de saisie sur l’élément précédent | Gauche/Haut |
| Déplacer la cible de saisie sur l’élément suivant | Droit/Bas |
| Déplacer la cible de saisie sur le premier élément | Début |
| Déplacer la cible de saisie sur le dernier élément | Fin |
| Changer la sélection (sélectionner/désélectionner les cases à cocher, sélectionner/désélectionner les cases d’option) | Barre d’espace |
| Appliquer les modifications, si les boutons Annuler ou Appliquer sont disponibles | Entrée |
| Restaurer les paramètres par défaut | Échap |

### Contrôles de filtre et recherche

| Action | Séquences de touches |
| --- | --- |
| Déplacer la cible de saisie de l’élément de filtre vers les boutons de contrôle de filtre (recherche, Valeur unique (liste)/Valeurs multiples (liste), Valeur unique (liste déroulante), Valeurs multiples (liste déroulante), Inclure/exclure des valeurs). Appuyez sur la barre d’espace pour sélectionner un bouton. | Maj+Tab |
| Déplacer la cible de saisie dans le menu déroulant | Touches fléchées |
| Choisir un élément de menu | Entrée |
| Appuyez sur le bouton Rechercher et entrer un terme de recherche | Barre d’espace |
| Appuyer pour effacer la saisie dans la recherche. Appuyez à nouveau sur Échap pour ignorer la recherche. | Échap |

### Commandes de paramètres

#### Valeur unique (liste)

| Action | Séquences de touches |
| --- | --- |
| Déplacer la cible de saisie sur l’élément précédent | Gauche/Haut |
| Déplacer la cible de saisie sur l’élément suivant | Droit/Bas |
| Valider la sélection et mettre à jour la valeur du paramètre | Barre d’espace |

#### Valeur unique (liste déroulante)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td><p>Liste déroulante réduite&nbsp;: déplacer la cible de saisie sur l’élément précédent et valider la valeur,</p><p>Liste déroulante ouverte&nbsp;: déplacer la cible de saisie sur l’élément précédent et valider la valeur; ne valide pas la valeur</p></td><td>Haut</td></tr><tr><td><p>Liste déroulante réduite&nbsp;: déplacer la cible de saisie sur l’élément suivant et valider la valeur,</p><p>Liste déroulante ouverte&nbsp;: déplacer la cible de saisie sur l’élément suivant et valider la valeur; ne valide pas la valeur</p></td><td>Bas</td></tr><tr><td><p>Liste déroulante réduite&nbsp;: liste de domaine ouverte ou fermée,</p><p>Liste déroulante ouverte&nbsp;: valider la sélection de l’élément de cible de saisie</p></td><td>Barre d’espace</td></tr><tr><td>Liste déroulante ouverte&nbsp;: liste de domaine réduire sans sélection</td><td>Échap</td></tr></tbody></table>

#### Curseur

| Action | Séquences de touches |
| --- | --- |
| Voir l’élément précédent dans le domaine et valider | Gauche/Haut |
| Voir l’élément suivant dans le domaine et valider | Droit/Bas |

### Fenêtre Afficher les données

**Remarque :** les raccourcis clavier Afficher les données sont disponibles dans Tableau Cloud, Tableau Server et Tableau Desktop.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td>Déplacer la cible de saisie sur une visualisation</td><td>Dans un tableau de bord ou un classeur, appuyer sur Entrée</td></tr><tr><td><p>La cible étant une visualisation, ouvrez la fenêtre <span class="uicontrol">Afficher les données</span></p><p class="note"><b>Remarque&nbsp;:</b> le lecteur d’écran que vous utilisez peut nécessiter la combinaison de touches de modification (Maj, Ctrl, Alt, Cmd) en conjonction avec Entrée. Consultez la documentation de votre lecteur d’écran.</p></td><td>Maj+Entrée</td></tr><tr><td>Déplacer la cible de saisie sur n’importe quelle cellule de la grille de données</td><td>Touches fléchées</td></tr><tr><td>Interagir avec les cellules d’une grille</td><td>Utilisez les touches fléchées pour naviguer jusqu’à la cellule. Appuyez sur Entrée pour vous concentrer sur un élément dans une cellule. Interagissez ensuite avec l’élément à l’aide de la navigation au clavier, comme les touches Entrée ou Espace. Pour revenir au mode navigation, appuyez sur Échap.</td></tr><tr><td>Déplacer une colonne</td><td>Dans la grille de données, utilisez les touches fléchées pour déplacer la cible de saisie sur une cellule de la colonne souhaitée. Appuyez sur Entrée, utilisez la touche fléchée vers le bas pour sélectionner <span class="uicontrol">Déplacer vers la gauche</span> ou <span class="uicontrol">Déplacer vers la droite</span>, puis appuyez sur Entrée.</td></tr><tr><td>Trier par colonne</td><td>Dans la grille de données, utilisez les touches fléchées pour déplacer la cible de saisie sur une cellule de la colonne souhaitée. Appuyez sur Entrée, utilisez la touche fléchée vers le bas pour sélectionner <span class="uicontrol">Trier dans l’ordre croissant</span> ou <span class="uicontrol">Trier dans l’ordre décroissant</span>, puis appuyez sur Entrée.</td></tr><tr><td>Supprimer une colonne</td><td>Dans la grille de données, utilisez les touches fléchées pour déplacer la cible de saisie sur une cellule de la colonne souhaitée. Appuyez sur Entrée, utilisez la touche fléchée vers le bas pour sélectionner <span class="uicontrol">Supprimer</span>, puis appuyez sur Entrée.</td></tr><tr><td>Déplacer la cible de saisie sur une autre table de données</td><td>Appuyez sur Tab pour déplacer la cible de saisie sur l’onglet <span class="uicontrol">Résumé</span>. Utilisez la touche fléchée vers le bas pour déplacer la cible de saisie sur la table de données souhaitée dans le volet <span class="uicontrol">Onglets</span>.</td></tr><tr><td>Modifier le nombre de lignes</td><td>Appuyez sur Tab pour déplacer la cible de saisie sur le champ Nombre de lignes. Tapez le nombre de lignes souhaité, puis appuyez sur Entrée.</td></tr><tr><td>Afficher ou masquer les alias</td><td>Appuyez sur Tab pour déplacer la cible de saisie sur l’onglet <span class="uicontrol">Paramètres</span>. Appuyez sur Entrée pour afficher les alias, puis à nouveau sur Entrée pour masquer les alias.</td></tr><tr><td>Ajouter ou supprimer des champs</td><td>Appuyez sur Tab pour déplacer la cible de saisie sur le bouton <span class="uicontrol">Afficher les champs</span>. Appuyez sur Entrée pour afficher une liste de champs dans la source de données. Utilisez les touches fléchées pour déplacer la cible de saisie sur chaque nom de champ. Appuyez sur Entrée pour supprimer tous les champs indésirables de la grille de données. Pour ajouter des champs à la grille de données, appuyez sur Entrée sur le champ souhaité pour le resélectionner.</td></tr><tr><td>Télécharger les données telles qu’elles s’affichent dans la fenêtre <span class="uicontrol">Afficher les données</span></td><td>Appuyez sur Tab pour déplacer la cible de saisie sur le bouton <span class="uicontrol">Télécharger</span>, puis appuyez sur Entrée. Un fichier CSV contenant votre vue personnalisée des téléchargements de données dans votre navigateur.</td></tr><tr><td>Fermer la fenêtre <span class="uicontrol">Afficher les données</span></td><td>Windows&nbsp;: ALT+ F4<br>Mac OS&nbsp;: Cmd+W</td></tr></tbody></table>

Dans la fenêtre Afficher les données, il y a plusieurs taquets de tabulation qui vous permettent de personnaliser les données qui s’affichent.

![Exemple de table affiché dans la fenêtre Afficher les données avec des légendes indiquant la séquence des taquets de tabulation](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_viewdata_tabstops.png)

- **A** - Cellule sélectionnée dans la grille de données
- **B** - Volet Onglets, développer/réduire
- **C** - Volet Onglets, sélection actuelle
- **D** - Champ Nombre de lignes
- **E** - Bouton Paramètres
- **F** - Bouton Afficher les champs
- **G** - Bouton Télécharger

### En-têtes de visualisation

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Action</th><th>Séquences de touches</th></tr></thead><tbody><tr><td>Déplacer la cible de saisie sur une visualisation</td><td>Dans un tableau de bord ou un classeur, appuyer sur Entrée</td></tr><tr><td>La cible de saisie se trouvant sur une visualisation, passez aux en-têtes de gauche, du haut, de droite ou du bas</td><td>Touches fléchées</td></tr><tr><td>Naviguer dans un en-tête</td><td>Entrée</td></tr><tr><td><p>Naviguer dans un en-tête ou un en-tête imbriqué</p></td><td>Touches fléchées</td></tr><tr><td>Activer/désactiver la surbrillance de l’en-tête</td><td>Barre d’espace</td></tr><tr><td>Sortir d’un en-tête</td><td>Échap</td></tr></tbody></table>

### Exemple : accéder à une vue dans Tableau Cloud ou Tableau Server

Cet exemple montre comment vous pouvez accéder à une vue à l’aide de la navigation au clavier et interagir avec elle.

1. Appuyez sur Tab pour déplacer la cible de saisie sur la visualisation.
    
    **Remarque :** le bouton Passer au contenu vous permet d’ignorer le volet de navigation et la barre d’outils. Pour accéder directement à la page d’affichage, appuyez sur Entrée pour sélectionner Passer au contenu.
    
    ![Bouton Passer au contenu](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/Skip_to_content.png)
    
    **Remarque :** dans un classeur comportant plusieurs onglets de feuille, appuyez sur Tab pour déplacer la cible de saisie sur le volet Onglets, et utilisez les touches fléchées pour déplacer la cible de saisie entre les onglets. Appuyez ensuite sur Entrée ou sur la barre d’espace pour ouvrir une feuille spécifique.
    
    ![Bordure bleue autour d’une visualisation indiquant que la cible de saisie se trouve sur la visualisation](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_vizfocus.png)
    
    Cette image présente la zone de visualisation dans une feuille. Une bordure bleue indique la cible de saisie.
2. Accédez aux filtres et aux légendes de la vue en appuyant sur Tab.
    
    Pour modifier un paramètre de filtre, appuyez sur Tab pour déplacer la cible de saisie sur le filtre, puis appuyez sur les touches fléchées pour passer d’un élément à l’autre.
    
    - Appuyez sur la barre d’espace pour changer les sélections d’éléments.
    - Pour les filtres déroulants : appuyez sur Entrée pour appliquer les modifications de filtre. Appuyez sur Échap pour rétablir les modifications aux paramètres par défaut.
    
    Pour mettre en surbrillance les éléments de légende, appuyez sur Tab pour déplacer la cible de saisie sur la légende, puis appuyez sur les touches fléchées pour passer d’un élément à l’autre.
    
    - Appuyez sur la barre d’espace pour changer les sélections d’éléments.
        
        **Remarque :** pour afficher le texte des éléments de légende avec davantage de contraste, sélectionnez des éléments de légende individuels, puis activez/désactivez la mise en surbrillance.
    - Appuyez sur **Entrée** pour mettre en évidence les éléments de légende sélectionnés dans la vue. Appuyez à nouveau sur **Entrée** pour désactiver la mise en surbrillance.
    - Appuyez sur Échap pour effacer toutes les sélections d’éléments.
    
    Consultez le tableau de séquences de touches au début de cet article pour une liste des options de séquences de touches applicables aux légendes et aux filtres.
3. Pour accéder aux données sous-jacentes pouvant être lues par votre lecteur d’écran, appuyez sur Tab pour déplacer la cible de saisie sur la zone de visualisation, puis appuyez sur Entrée.
    
    **Remarque :** votre lecteur d’écran peut nécessiter une combinaison de touches de modification (Maj, Ctrl, Alt, Cmd) en conjonction avec Entrée. Consultez la documentation de votre lecteur d’écran pour plus d’informations.
    
    ![Bordure bleue autour d’une visualisation indiquant que la cible de saisie se trouve sur la visualisation](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_viewfocus.png)
    
    Le volet **Afficher les données** s’ouvre dans une nouvelle fenêtre de navigateur.
    
    ![Un exemple de table est présenté dans l’onglet Résumé du volet Afficher les données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_viewdata_summary.png)
    
    Dans la fenêtre Afficher les données, la première cellule de la grille de données est active. Utilisez les touches fléchées pour déplacer la cible de saisie sur n’importe quelle cellule de la grille de données.
    
    La cible de saisie se trouvant sur une cellule, appuyez sur Entrée pour ouvrir le menu contextuel pour déplacer, trier ou supprimer une colonne.
    
    ![Exemple de table affiché dans l’onglet Résumé de la fenêtre Afficher les données dans laquelle le menu contextuel est affiché](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_viewdata_columncontext.png)
    
    Pour déplacer la cible de saisie sur le volet Onglets, appuyez sur Tab. Appuyez sur Entrée pour développer ou réduire le volet.
    
    Pour modifier les données affichées dans la table, appuyez sur Tab pour déplacer la cible de saisie sur le volet Onglets. Utilisez les touches fléchées pour déplacer la cible de saisie sur une table de données spécifique, puis appuyez sur Entrée.
    
    Appuyez sur Tab pour déplacer la cible de saisie sur le champ Nombre de lignes. Pour modifier le nombre de lignes, tapez le nombre de lignes souhaité et appuyez sur Entrée.
    
    Appuyez sur Tab pour déplacer la cible de saisie sur l’onglet Paramètres. Appuyez sur Entrée pour Afficher les alias, puis à nouveau sur Entrée pour masquer les alias.
    
    Appuyez sur Tab pour déplacer la cible de saisie sur le bouton Afficher les champs. Appuyez sur Entrée pour afficher une liste de champs dans la source de données. Utilisez les touches fléchées pour déplacer la cible de saisie sur chaque nom de champ. Appuyez sur Entrée pour changer la sélection des champs dans la grille de données.
    
    ![Exemple de table affiché dans l’onglet Résumé de la fenêtre Afficher les données dans laquelle le menu Afficher les champs est affiché](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_viewdata_showfields.png)
    
    Appuyez sur Tab pour déplacer la cible de saisie sur l’onglet Télécharger. Appuyez sur Entrée. Un fichier CSV contenant vos données personnalisées est téléchargé dans votre navigateur.
    
    **Remarque :** le navigateur Web que vous utilisez peut nécessiter une combinaison de touches différente pour ouvrir les fichiers téléchargés. Consultez la documentation de votre navigateur Web.
    
    Appuyez sur ALT+F4 (Windows) ou Cmd+W (Mac OS) pour fermer la fenêtre Afficher les données.
4. Pour accéder aux boutons de la barre d’outils, déplacez la cible de saisie sur la zone de la barre d’outils, puis utilisez la flèche droite pour passer au bouton suivant de la barre d’outils.
    
    Appuyez sur **Entrée** pour activer le bouton Commentaires de la barre d’outils.
    
    Tapez votre commentaire dans le champ Ajouter un commentaire. Pour ajouter un instantané à votre commentaire, appuyez sur Tab pour déplacer la cible de saisie sur le bouton d’instantané. Appuyez sur Entrée pour ajouter un instantané. Appuyez sur Tab pour déplacer la cible de saisie sur le bouton Publier. Appuyez sur Entrée pour ajouter le commentaire.
    
    Appuyez sur Tab pour passer d’une option à l’autre dans le volet du bouton, y compris pour quitter le volet.

## Gérer le contenu

Utilisez les interactions clavier suivantes pour gérer le contenu sur Tableau Server ou Tableau Cloud.

### Organiser vos favoris ou collections

Sur votre page Favoris ou dans les collections que vous possédez, vous pouvez déplacer des éléments lorsque le contenu est affiché en mode grille. L’ordre dans lequel vous organisez les éléments s’affiche comme l’ordre personnalisé dans le menu Trier par. Pour plus d’informations, consultez [Marquer les favoris](https://help.tableau.com/current/pro/desktop/fr-ca/favorites.htm).

| Action | Séquences de touches |
| --- | --- |
| Choisir l’élément | Windows : Alt+Haut Mac OS : Option+Haut |
| Déplacer l’élément à gauche | Gauche |
| Déplacer l’élément à droite | Droite |
| Annuler le déplacement | Échap ou Tab |
| Déposer l’élément | Windows : Alt+Bas Mac OS : Option+Bas |

## Interaction avec Tableau Pulse

### Modifier les définitions de Tableau Pulse

Lorsque vous créez ou modifiez une définition de métrique dans Tableau Pulse, vous pouvez utiliser le clavier pour passer d’une étape à l’autre et pour ignorer des étapes.

![Étapes de définition de Tableau Pulse](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pulse_edit_definition_stepper.png)

| Action | Séquences de touches |
| --- | --- |
| Passer à l’étape suivante dans la liste des étapes | Droit/Bas |
| Passer à l’étape précédente dans la liste des étapes | Gauche/Haut |
| Ouvrir l’étape sélectionnée | Entrée |
| Retour à la liste des étapes | Échap |
| Passer au bouton Enregistrer ou Suivant | Windows : Ctrl+Maj+Entrée  
Mac OS : Cmd+Maj+Entrée |
| Bouton Ignorer pour annuler | Windows : Ctrl+Maj+Effacement arrière  
Mac OS : Cmd+Maj+Supprimer |