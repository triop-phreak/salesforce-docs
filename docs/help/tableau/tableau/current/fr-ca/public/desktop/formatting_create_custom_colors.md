---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1775384ea3b813437cce64d7405e2fc3f152453e63b610a0a8d289812f958bc5
title: Créer des palettes de couleurs personnalisées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1252a979b3421c780cdeee88843c66c0c8e5f20ee3dae853fa34539547eed8e
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des palettes de couleurs personnalisées

Tableau Desktop est installé avec de nombreuses palettes de couleurs prédéfinies qui permettent de bien visualiser les données. Vous avez également la possibilité de créer et d’utiliser vos propres palettes de couleurs personnalisées, ce qui peut être utile à des fins de représentation de la marque.

Dans Tableau 2025.3 ou versions ultérieures, vous pouvez créer une palette de couleurs personnalisée directement dans votre flux de travail dans Tableau Desktop. Dans les versions antérieures de Tableau Desktop, vous pouvez créer une palette de couleurs personnalisée en modifiant le fichier preferences.tps installé avec votre version de Tableau.

Dans Tableau version 2026.1 ou versions ultérieures, les utilisateurs des sites compatibles avec Tableau Agent peuvent générer des palettes de couleurs personnalisées en utilisant des descriptions en langage naturel. Par exemple, vous pouvez demander à Tableau Agent de créer une palette basée sur un thème spécifique, comme « lever du soleil ».

Tableau propose trois types de palettes de couleurs :

De catégories : pour des champs discrets sans ordre inhérent (par exemple, des noms de produits ou des catégories), en attribuant une couleur unique à chaque élément.

Divergente : pour les champs continus. Utilise deux couleurs contrastées qui rayonnent à partir d’un point médian neutre (par exemple, blanc ou gris clair) pour illustrer des données quantitatives avec des valeurs positives et négatives, ou des écarts par rapport à un point de référence. L’intensité de la couleur représente l’amplitude.

Séquentielle : pour les champs continus. Utilise une seule couleur d’intensité variable pour représenter une plage de valeurs quantitatives, ce qui est idéal pour les données à progression naturelle (par exemple, de faible à élevé, toutes positives ou toutes négatives).

## Créer une palette de couleurs personnalisée directement dans un classeur Tableau (Tableau 2025.3 et versions ultérieures)

Dans Tableau Desktop, vous pouvez créer des palettes de couleurs personnalisées de plusieurs manières. Pour ce faire, on utilise le plus fréquemment la boîte de codage par couleurs de la fiche Repères ou le menu « Mettre en forme le classeur », accessible via la barre d’outils.

### Accéder à des palettes de couleurs personnalisées via « Couleur » sur la fiche Repères

Dans une feuille de calcul Tableau, faites glisser un champ vers la fiche Repères et déposez-le sur Couleur.

Sélectionnez Couleur dans la fiche Repères.

Sélectionnez Modifier les couleurs…  
![Option « Modifier les couleurs » dans la fiche Repères.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_EditColors.png)  

Dans la boîte de dialogue « Modifier les couleurs », développez le menu déroulant de la palette de couleurs, faites défiler jusqu’en bas et sélectionnez Créer une palette personnalisée.

#### Générer une palette de couleurs personnalisée dans Tableau Agent (Tableau 2026.1 et versions ultérieures)

Si votre site est compatible avec Tableau Agent, vous pouvez générer des palettes de couleurs personnalisées en utilisant des invites en langage naturel.

Pour en savoir plus sur la connexion de votre site avec Tableau Agent, consultez [Créer des vues et explorer les données avec Tableau Agent.](https://help.tableau.com/current/pro/desktop/fr-ca/desktop_einstein.htm#get-started-with-tableau-agent)

1. Pour créer une palette personnalisée, procédez comme suit.

1. Dans la boîte de dialogue Créer une palette personnalisée, cliquez sur Générer automatiquement.
2. Décrivez la palette que vous souhaitez ajouter en utilisant un langage naturel. Par exemple, « Lever du soleil sur la montagne ».
3. Cliquez sur Générer une palette.

Tableau génère automatiquement des échantillons de couleurs en fonction de la description de la palette. Vous pouvez réorganiser les échantillons en les faisant glisser et en les déposant, ou supprimer un échantillon de la palette en le survolant et en cliquant sur l’icône « X » qui s’affiche. Répétez le processus décrit aux étapes 2 à 4 pour ajouter de nouveaux échantillons à l’ensemble existant.

1. Lorsque vous avez fini de générer des échantillons, cliquez sur Ajouter des échantillons.  
      
    ![La boîte de dialogue Générer automatiquement des échantillons dans le flux de travail Créer une palette personnalisée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_colorpalette_AI.png)
2. Nommez la palette de couleurs personnalisée.
3. Appuyez sur Enregistrer.

##### Conseils pour générer des palettes de couleurs avec Tableau Agent

Pour optimiser les résultats obtenus lorsque vous demandez des palettes de couleurs personnalisées à Tableau Agent, suivez les directives ci-après :

- **Soyez précis et descriptif :** au lieu d’un seul mot, utilisez un thème détaillé ou un thème de couleur dans votre invite pour fournir plus de contexte à l’agent.
- **Concentrez-vous sur le langage visuel** : assurez-vous que votre requête utilise des termes précis en lien avec la couleur et évitez les descriptions vagues.
- **Surveillez la limite de caractères :** les invites sont limitées à un maximum de 1 024 caractères.
- **Vérifiez l’accès** : la fonctionnalité Tableau Agent est disponible uniquement sur les sites compatibles avec l’agent lorsque vous êtes connecté. En cas d’erreur d’accès, contactez votre administrateur pour confirmer que cette fonctionnalité est bien activée pour votre site et que vous êtes bien connecté.

**Note de révision importante :** vérifiez toujours les palettes générées par l’IA avant de les ajouter. Ces palettes peuvent ne pas respecter automatiquement les normes d’accessibilité, les exigences de contraste des couleurs ou les recommandations spécifiques aux marques commerciales. Vérifiez que les échantillons correspondent à vos exigences de marque et de visibilité.

#### Créer une palette de couleurs de catégories personnalisée

Une palette de couleurs de catégories contient plusieurs couleurs distinctes pouvant être affectées à des dimensions de valeurs discrètes. Par exemple, lorsqu’une dimension discrète telle que « Région » est placée sur la fiche Couleur, Tableau applique une légende de couleurs de catégories.  
![Boîte de dialogue « Créer une palette personnalisée pour une palette de couleurs de catégories ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_CreateCategorical.png)  

1. Nommez la palette de couleurs personnalisée.
2. Choisissez si vous souhaitez créer une palette à partir d’une palette préexistante ou à partir de rien.
3. Sélectionnez Coller les échantillons pour saisir plusieurs codes hexadécimaux ou valeurs RVB, ou sélectionnez Ajouter un échantillon pour ajouter des couleurs individuellement.

Dans la boîte de dialogue « Ajouter un échantillon », vous pouvez :

- Sélectionner des couleurs dans les palettes Foncé ou Clair
- Entrer un code hexadécimal
- Sélectionner le signe plus pour ajouter des couleurs à partir du sélecteur de couleurs du système  
      
    ![Ajouter une boîte de dialogue de couleurs qui s’ouvre lorsque vous sélectionnez « Ajouter un échantillon ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_AddColorSwatch.png)

Dans la boîte de dialogue du sélecteur de couleurs, vous pouvez :

- Entrer un code hexadécimal
- Entrer des valeurs Rouge/Vert/Bleu (RBG) et Teinte/Saturation/Valeur (TSL)
- Sélectionner une couleur dans le spectre du sélecteur de couleurs  
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_ColorPicker.png)

1. Sélectionnez OK.
2. Continuez à ajouter des échantillons jusqu’à ce que vous ayez créé votre palette de couleurs personnalisée, puis enregistrez votre travail.

Lorsque vous accédez à la zone de codage par couleurs sur la fiche Repères, vous pouvez affecter des couleurs à partir de votre palette de couleurs personnalisée aux champs de votre visualisation.

#### Créer une palette de couleurs séquentielles personnalisée

Une palette séquentielle n’utilise qu’une seule couleur, qui varie en intensité. Vous devez spécifier au moins les deux couleurs d’extrémité dans la plage de couleurs séquentielles. Tableau extrapolera les nuances intermédiaires.  
  
![Boîte de dialogue « Créer une palette personnalisée pour une palette de couleurs séquentielles ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_CreateSequential.png)

1. Nommez la palette de couleurs personnalisée.
2. Choisissez si vous souhaitez créer une palette à partir d’une palette préexistante ou à partir de rien.
3. Entrez un code hexadécimal (sans le symbole #) dans le champ de code hexadécimal, sélectionnez un échantillon vide pour utiliser le sélecteur de couleurs, ou sélectionnez Coller des échantillons pour entrer plusieurs codes hexadécimaux ou valeurs RVB.

#### Créer une palette de couleurs divergentes personnalisée

Une palette divergente combine deux palettes séquentielles partageant une couleur médiane mais variant à leurs extrêmes. Ce type de palette utilise l’intensité de la couleur (claire ou foncée) pour illustrer l’amplitude du nombre, tandis que la teinte spécifique (par exemple l’orange ou le bleu) désigne la plage de valeurs. Les palettes divergentes sont souvent utilisées pour montrer la différence entre des valeurs positives et négatives.  
  
![Boîte de dialogue « Créer une palette personnalisée pour une palette de couleurs divergentes ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_CreateDiverging.png)

1. Nommez la palette de couleurs personnalisée.
2. Choisissez si vous souhaitez créer une palette personnalisée à partir d’une palette préexistante ou à partir de rien.
3. Entrez un code hexadécimal (sans le symbole #) dans le champ de code hexadécimal, sélectionnez un échantillon vide pour utiliser le sélecteur de couleurs, ou sélectionnez Coller des échantillons pour entrer plusieurs codes hexadécimaux ou valeurs RVB.

#### Coller des échantillons

Collez plusieurs codes hexadécimaux ou valeurs RVB séparés par des virgules, pour ajouter plusieurs échantillons à la fois.  
  
![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_ImportSwatches.png)

### Accéder à des palettes de couleurs personnalisées via le menu de mise en forme

1. Dans le menu Mettre en forme, sélectionnez Classeur.
2. Le volet Mettre en forme le classeur remplace le volet Données sur la gauche et fournit une série de listes déroulantes dans lesquelles vous pouvez modifier les polices, les styles de ligne, et les palettes de couleur d’un classeur.
3. Faites défiler jusqu’à Palettes de couleurs et développez le menu situé à côté du type de palette de couleurs que vous souhaitez ajouter : « De catégories », « Divergente » ou « Séquentielle ».  
      
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_ColorPalettes.png)
4. Faites défiler toutes les palettes de couleurs disponibles jusqu’en bas et sélectionnez Créer une palette personnalisée.

### Supprimer ou modifier une palette de couleurs personnalisée

1. Sélectionnez Couleur dans la fiche Repères d’un classeur Tableau.
2. Sélectionnez Modifier les couleurs…
3. Dans la boîte de dialogue « Modifier les couleurs », développez la liste déroulante des palettes de couleurs et sélectionnez la palette que vous souhaitez supprimer ou modifier.
4. Pour une palette de catégories, sélectionnez l’icône de crayon pour modifier la palette ou sélectionnez l’icône de corbeille pour supprimer la palette.  
    Pour une palette divergente ou séquentielle, développez le menu situé à droite de la palette sélectionnée, puis sélectionnez Modifier la palette personnalisée ou Supprimer la palette.  
      
    ![Boîte de dialogue « Modifier les couleurs » agrandie pour afficher les fonctions de modification et de suppression d’une palette de couleurs de catégories.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_Categorical.png)  
      
    ![Boîte de dialogue « Modifier les couleurs » pour une palette qualitative avec des options permettant de modifier ou de supprimer une palette personnalisée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Attention** : Vous ne pouvez pas restaurer une palette de couleurs personnalisée qui a été supprimée. En effet, les palettes sont enregistrées dans le fichier de préférences de Tableau. Si vous supprimez une palette de couleurs personnalisée dans Tableau Desktop, celle-ci est également supprimée du fichier de préférences.

1. Dans la boîte de dialogue « Modifier la palette personnalisée », vous pouvez modifier une couleur en sélectionnant un échantillon. Pour supprimer une couleur de la palette, sélectionnez le X qui apparaît lorsque vous la survolez.  
      
    ![Possibilité de supprimer un échantillon à partir d’une palette de couleurs personnalisée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomColor_AddSwatch.png)

## Créer une palette de couleurs personnalisée en modifiant le fichier de préférences (Tableau Desktop 2025.2 et versions antérieures)

Dans Tableau Desktop 2025.2 et les versions antérieures, vous pouvez créer et utiliser vos propres palettes de couleurs personnalisées en modifiant le fichier Preferences.tps fourni avec Tableau.

Lorsque vous modifiez le fichier Preferences.tps pour ajouter des couleurs, utilisez le format HTML standard pour les nouvelles couleurs (code hexadécimal #RRGGBB ou format Rouge Vert Bleu). Lorsque vous enregistrez le classeur et que vous redémarrez Tableau Desktop, les noms des palettes de couleurs que vous avez ajoutés à Preferences.tps apparaissent dans la liste déroulante Sélectionner une palette de couleurs (boîte de dialogue « Modifier la couleur »). Vous pouvez utiliser une palette personnalisée comme toute autre palette.

### À propos du fichier de préférences

Vous pouvez ajouter autant de palettes personnalisées que vous le souhaitez à votre fichier Preferences.tps, chacune comportant autant de couleurs que souhaité. Bien qu’il n’y ait pas de limite au nombre de couleurs pouvant être ajoutées à chaque palette personnalisée, la boîte de dialogue Modifier les couleurs n’affiche que 20 couleurs. Si vous devez attribuer manuellement plus de 20 couleurs à des éléments de données, vous pouvez créer plusieurs palettes personnalisées avec 20 couleurs ou moins dans chaque palette.

Lorsque vous modifiez le fichier Preferences.tps pour ajouter des couleurs, utilisez le format HTML standard pour les nouvelles couleurs (code hexadécimal #RRGGBB ou format Rouge Vert Bleu). Lorsque vous enregistrez le classeur et que vous redémarrez Tableau Desktop, les noms des palettes de couleurs que vous avez ajoutés à Preferences.tps apparaissent dans la liste déroulante Sélectionner une palette de couleurs (boîte de dialogue Modifier la couleur). Vous pouvez utiliser une palette personnalisée comme toute autre palette.

**Remarque** : Lorsque vous modifiez votre fichier Preferences.tps, veillez à utiliser des guillemets droits (`' '` ou `" "`), et non des guillemets anglais (“ ” ou ‘ ’), pour délimiter le nom et le type de palette.

### Modifier le fichier de préférences

Le fichier Preferences.tps se trouve dans le dossier Mon référentiel Tableau créé lors de l’installation de Tableau Desktop, probablement dans Documents. Le fichier de préférences est un fichier XML de base que vous pouvez ouvrir et modifier dans un éditeur de texte. Un fichier de préférences non modifié se présente comme suit :

![Menu des préférences dans le Bloc-notes avec des options de navigation de base.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color4.png)

**Pour modifier votre fichier de préférences :**

1. Accédez au dossier Mon référentiel Tableau dans votre répertoire Documents, et ouvrez le fichier **Preferences.tps**.avec un éditeur de texte.
2. Entre les balises d’ouverture et de fermeture du `workbook`, insérez des balises d’ouverture et de fermeture `preferences` pour qu’elles ressemblent à ceci :
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Remarque** :Si votre fichier **Preferences.tps** contient déjà des balises de préférences, vous n’avez pas à les ajouter à nouveau.

1. Suivez l’une de ces procédures pour créer une palette de couleurs personnalisée en insérant les balises `color-palette` entre les balises `preferences` . Par exemple :
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Les palettes de couleurs peuvent être catégoriques (`type="regular"`), séquentielles (`type="ordered-sequential"`) ou divergentes (`type="ordered-diverging"`).
2. Pour ajouter plus de palettes, insérez un autre ensemble de balises `color-palette`.
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. Vous devez redémarrer Tableau Desktop pour voir les nouvelles palettes de couleurs.

### Créer une palette de catégories

Une palette de couleurs de catégorie contient plusieurs couleurs distinctes pouvant être affectées à des membres de dimension. Par exemple, lorsque vous placez une dimension discrète telle que Region sur la fiche Couleur, la légende des couleurs de catégorie est utilisée.

![La légende avec quatre zones géographiques codées par couleur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color12.png)

Dans le fichier de préférences, une palette de catégorie est `type="regular"`.

Créer une palette de couleurs de catégorie personnalisée

L’exemple suivant montre ce qu’il faut ajouter entre les balises `preferences` pour ajouter une palette de couleurs de catégorie. Notez que l’attribut `type` est spécifié comme régulier, ce qui identifie cette palette comme palette de catégorie.

**Pour créer une palette de couleurs de catégories personnalisée :**

1. Dans le fichier **Preferences.tps**, entre les balises « preferences », saisissez ce qui suit : Veillez à utiliser des guillemets droits, et non des guillemets anglais, pour délimiter le nom et le type de la palette.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>                 
    <color>#1d437d</color>                  
    <color>#e8762b</color>             
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Enregistrez le fichier **Preferences.tps** puis redémarrez Tableau Desktop.
3. Ouvrez une source de données, par exemple la source de données Superstore - Sample.
4. Depuis le volet Données, faites glisser une dimension discrète, telle que **Region**, vers **Couleur**.
5. Cliquez sur la flèche de menu de la légende des couleurs, puis sélectionnez **Modifier les couleurs**.
    
    ![Menu contextuel avec les options Modifier les couleurs, Mettre en forme les légendes, Afficher et modifier les titres, Mettre en surbrillance les éléments sélectionnés, Trier et Masquer une fiche.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color9.png)
6. Dans la boîte de dialogue Modifier les couleurs, dans la liste déroulante des palettes, sélectionnez votre nouvelle palette personnalisée.
    
    ![Boîte de dialogue de modification des couleurs avec des options pour la sélection des éléments de données et l’attribution de palettes de couleurs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color13.png)
7. Cliquez sur le bouton **Affecter une palette** pour affecter les couleurs personnalisées à chaque champ respectif.
8. Cliquez sur **OK**.
    
    ![La boîte de dialogue de modification des couleurs pour les données régionales avec des options pour l’attribution et la réinitialisation des palettes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color5.png)

### Créer une palette séquentielle

Un autre type de palette est la palette de couleurs séquentielles. Il est utilisé pour les champs continus, en général pour des mesures. En règle générale, une palette séquentielle n’affiche qu’une seule couleur, qui varie en intensité.

Vous devez spécifier au moins les deux couleurs d’extrémité dans la plage de couleurs séquentielles. Tableau extrapolera les nuances entre les deux.

![Une boîte de dialogue permettant de choisir une palette de couleurs pour les données de vente.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color2.png)

Créer une palette de couleurs séquentielles personnalisée

L’exemple suivant montre ce qu’il faut ajouter entre les balises `preferences` pour ajouter une palette de couleurs séquentielles. Notez que l’attribut `type` est spécifié comme étant `ordered-sequential`, ce qui identifie cette palette comme palette séquentielle.

**Pour créer une palette de couleurs séquentielles personnalisée :**

1. Dans le fichier Preferences.tps, entre les balises `preferences`, collez ce qui suit. Veillez à utiliser des guillemets droits, et non des guillemets anglais, pour délimiter le nom et le type de la palette.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
                    <color>#eb912b</color>  
                    <color>#eb9c42</color>  
                    <color>#ebad67</color>  
                    <color>#eabb86</color>  
                    <color>#eacba8</color>  
                    <color>#ebd8c2</color>  
                    </color-palette>
2. Enregistrez le fichier Preferences.tps puis redémarrez Tableau Desktop.
3. Ouvrez une source de données, par exemple la source de données Superstore - Sample.
4. Depuis le volet Données, faites glisser une mesure (par exemple **Sales**) vers **Couleur**.
5. Cliquez sur la flèche de menu de la légende des couleurs, puis sélectionnez **Modifier les couleurs**.
6. Dans la boîte de dialogue Modifier les couleurs, dans la liste déroulante des palettes, sélectionnez votre palette personnalisée.
7. Si vous souhaitez que chaque dégradé de couleur soit défini dans une zone, sélectionnez la case à cocher **Couleur échelonnée** et dans la zone Échelons, saisissez le nombre d’échelons de couleurs à afficher dans la barre.
8. Cliquez sur le bouton **Avancé**.
9. Sélectionnez la case à cocher **Début** puis dans la zone de texte, saisissez le nombre d’extrémité inférieure que vous souhaitez pour la plage.
10. Cliquez sur le bouton **Appliquer** pour voir le résultat, et apportez les modifications nécessaires. La couleur s’étendra de l’intensité élevée à l’intensité faible (ou inversement) en fonction de l’ordre que vous spécifiez dans le fichier Preferences.tps. Par défaut, dans les palettes de couleurs séquentielles de Tableau, l’extrémité supérieure du continuum est intense et l’extrémité inférieure est pâle, tandis que la sélection de la case à cocher Inverse produira l’effet opposé.
    
    ![Une boîte de dialogue de modification des couleurs, avec une palette de couleurs, un curseur et des paramètres de contrôle de plage, et l’éditeur de texte avec les paramètres de palettes personnalisées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color6_0.png)

### Créer une palette de couleurs divergentes personnalisée

Le troisième type de palette de couleurs divergente est la palette de couleurs divergente. Au lieu d’un dégradé entre les deux extrêmes, une palette divergente correspond a deux palettes séquentielles qui partagent une même couleur au milieu mais avec des extrêmes différents. Ce type de palette affiche deux plages de valeurs en utilisant l’intensité des couleurs (foncée ou claire) pour indiquer l’amplitude du nombre, et la couleur elle-même (orange ou bleu) pour identifier la plage d’origine. Les palettes divergentes sont plus souvent utilisées pour montrer la différence entre des nombres positifs et négatifs.

![Une échelle de dégradés de couleurs indique un profit total de 523 589 $](/tableau/current/fr-ca/public/desktop/fr-ca/Img/divergent_standard.png)

Créer une palette de couleurs divergentes personnalisée

L’exemple suivant montre ce qu’il faut ajouter entre les balises `preferences` pour ajouter une palette de couleurs divergente. Notez que l’attribut `type` est spécifié comme étant dans l’ordre divergent, ce qui identifie cette palette comme palette divergente.

**Pour créer une palette de couleurs divergentes personnalisée :**

1. Dans le fichier **Preferences.tps**, entre les balises `preferences`, collez ce qui suit. Veillez à utiliser des guillemets droits, et non des guillemets anglais, pour délimiter le nom et le type de la palette.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Enregistrez le fichier **Preferences.tps** puis redémarrez Tableau Desktop.
3. Ouvrez une source de données, par exemple la source de données Superstore - Sample.
4. Cliquez sur le bouton **Affecter une palette**. Les couleurs de la palette sont utilisées dans leur ordre d’apparition dans le fichier Préférences.

![La boîte de dialogue de modification des couleurs affiche une palette de couleurs divergentes avec des plages monétaires spécifiques, et l’éditeur de texte avec les paramètres de palettes personnalisées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/custom_color7_0.png)

### Utiliser des palettes de couleurs interrompues (classiques)  

Dans la version 10.0, Tableau a créé de nouvelles palettes de couleurs, mis à jour des palettes existantes (par exemple Tableau 10 et Tableau 20) et interrompu d’autres palettes. Si vous souhaitez continuer à utiliser une palette de couleurs qui a été interrompue, vous pouvez modifier votre fichier Preferences.tps pour ajouter les valeurs hexadécimales correspondant à la palette. Vous pouvez ajouter autant de palettes de couleurs que souhaité.

Valeurs hexadécimales pour les palettes de couleur interrompues

Le tableau ci-dessous répertorie les palettes de couleurs interrompues, ainsi que le code XML et les valeurs hexadécimales que vous pouvez utiliser dans votre fichier Preferences.tps pour les restaurer. Si vous utilisez le code en l’état, les noms de palettes commencent par Classic pour indiquer qu’ils proviennent de la version 10.0. Dans de nombreux cas, il existe des versions mises à jour de palettes de couleur interrompues.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nom de la palette Version 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs HEX de la version 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">S’appelle désormais <b>Tableau Classic&nbsp;10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-10.png" alt="Une palette de dix couleurs."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>S’appelle désormais <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-10-medium.png" alt="Une palette de dix couleurs."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;
<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-10-light.png" alt="Une palette de dix couleurs pastel."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;
<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>S’appelle désormais <b>Tableau Classic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-20.png" alt="Une palette de vingt couleurs."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gris 5</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-gray5.png" alt="Une palette de nuances de gris"></p><p>Remplacé par <span class="uicontrol">Gris Seattle</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Daltonien 10</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-color-blind.png" alt="Une palette de couleurs accessibles aux daltoniens"></p><p>Mis à jour sur <span class="uicontrol">Daltonien</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;
<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Feu tricolore</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-traffic-light.png" alt="Palette de couleurs Feu tricolore."></p><p>Mis à jour sur<span class="uicontrol">Feu tricolore.</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;
<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Violet-gris 6</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-purple_pink_gray_6.png" alt="Une palette de 6&nbsp;nuances de violet, de rose et de gris"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;
<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Violet-gris 12</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-purple_pink_gray_12.png" alt="Une palette de 12&nbsp;nuances de violet, rose et gris"></p><p>Mis à jour sur <span class="uicontrol">Violet-Rose-Gris</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;
<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vert-orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-green-orange-cyan-yellow-6.png" alt="Une palette de 6&nbsp;nuances de vert, d’orange et de jaune"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;
<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vert-orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-green-orange-cyan-yellow-12.png" alt="Une palette de 12&nbsp;nuances de vert, d’orange et de jaune"></p><p>Mis à jour sur <span class="uicontrol">Vert-Orange-Turquoise</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;
<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bleu-rouge 6</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-blue-red-brown-6.png" alt="Une palette de 5&nbsp;nuances de bleu, de rouge et de brun"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;
<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bleu-rouge 12</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-blue-red-brown-12.png" alt="Une palette de 12&nbsp;nuances de rouge, marron et bleu."></p><p>Mis à jour sur <span class="uicontrol">Bleu-Rouge-Marron</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;
<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cyclique</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-cyclic.png" alt="Une palette de dégradés "></p><p>Mis à jour sur <span class="uicontrol">Cercle de teinte</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vert</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-green.png" alt="Un dégradé de vert"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gris</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-gray.png" alt="Un dégradé de gris"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bleu</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-blue.png" alt="Un dégradé de bleu"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red.png" alt="Un dégradé de rouge"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-orange.png" alt="Un dégradé d’orange"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;
<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Zone rouge</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-area-red.png" alt="Un dégradé de rouge"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Zone verte</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-area-green.png" alt="Un dégradé de vert"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Zone marron</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-area-brown.png" alt="Un dégradé de brun chaud"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-vert divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-green.png" alt="Un dégradé de rouge au vert."></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-bleu divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-blue.png" alt="Un dégradé de rouge au bleu"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-noir divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-black.png" alt="Un dégradé de rouge au noir"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Zone Rouge-vert divergente</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-area-red-green.png" alt="Un dégradé de rouge au vert."></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt; <br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-bleu divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-orange-blue.png" alt="Un dégradé d’orange au bleu"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vert-bleu divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-green-blue.png" alt="Un dégradé de vert au bleu"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-blanc-vert divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-white-green.png" alt="Un dégradé de rouge au blanc et au vert"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-blanc-noir divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-white-black.png" alt="Un dégradé de rouge au blanc et au noir"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-blanc-bleu divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-orange-white-blue.png" alt="Un dégradé d’orange au blanc et au bleu"></p><p>Mis à jour.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-blanc-noir clair</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-white-black-light.png" alt="Un dégradé pâle de rouge au blanc et au noir"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-blanc-bleu clair divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-orange-white-blue-light.png" alt="Un dégradé pâle d’orange au blanc et au bleu"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rouge-blanc-vert clair divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-white-green-light.png" alt="Un dégradé pâle de rouge au blanc et au vert"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Rouge-vert clair divergent</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/tableau-red-green-light.png" alt="Un dégradé pâle de rouge au vert"></p><p>Interrompu.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>