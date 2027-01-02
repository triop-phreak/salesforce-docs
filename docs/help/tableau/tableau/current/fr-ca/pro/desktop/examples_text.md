---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 886e67e7854c27d7a643d96954785f5d0fee47bf2f172cac5ec5c2e8b41238fd
title: Fichier texte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_text.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d98c92901abb3ae7d4d8bb31acf9b2528176771dd5660a805056d7f1313c953
description: Connect Tableau to delimited text file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Fichier texte

Cet article décrit comment connecter Tableau à des données de fichier texte et configurer la source de données. Tableau se connecte à des fichiers texte délimités (\*.txt, \*.csv, \*.tab, \*.tsv).

## Établir la connexion et configurer la source des données

1. Après avoir ouvert Tableau, sous Se connecter, cliquez sur Fichier texte.
2. Sélectionnez le fichier auquel vous souhaitez vous connecter, puis cliquez sur Ouvrir.
    
    **REMARQUE :** à compter de Tableau 2020.2, les anciennes connexions Excel et texte ne sont plus prises en charge. Consultez le document [Alternatives aux connexions héritées](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) dans la communauté Tableau pour connaître les alternatives à l’utilisation de la connexion héritée.
3. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter. Le nom par défaut est généré automatiquement sur la base du nom du fichier.
    2. Cliquez sur l’onglet Feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).
        
        Remarque : pour les fichiers texte, SQL personnalisé n’est disponible que si vous utilisez l’ancienne connexion ou pour les classeurs créés avec des versions antérieures à Tableau Desktop 8.2.

### Exemple de source de données de fichier texte

Voici un exemple de source de données de fichier texte :

![Un tableau de texte avec la feuille 1 sélectionnée et l’option Accéder à la feuille de calcul affichée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example_text1.png)

## Paramètres optionnels

Avant de créer une vue, vous pouvez configurer les options suivantes.

### Obtenir davantage de données

Intégrez davantage de données dans votre source de données en ajoutant des tables supplémentaires ou en vous connectant à des données dans une base de données différente.

- **Ajouter davantage de données depuis le fichier actuel :** Depuis le volet de gauche, faites glisser des tables supplémentaires vers l’espace de travail pour combiner des données à l’aide d’une jointure ou d’une union. Pour plus d’informations, consultez [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm) ou [Réunir vos données](https://help.tableau.com/current/pro/desktop/fr-ca/union.htm).
- **Ajouter davantage de données depuis différentes bases de données :** Dans le volet gauche, cliquez sur Ajouter à côté de Connexions. Pour plus d’informations, consultez [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm).
    
    Si un connecteur recherché ne figure pas dans le volet de gauche, sélectionnez Données > Nouvelle source de données pour ajouter une nouvelle source de données. Pour plus d’informations, consultez [Combiner vos données](https://help.tableau.com/current/pro/desktop/fr-ca/multiple_connections.htm).

### Nettoyer vos données à l’aide de l’Interpréteur de données

S’il détecte qu’il peut contribuer à optimiser votre source de données pour l’analyse, Tableau vous invite à utiliser l’Interpréteur de données. L’Interpréteur de données peut détecter des sous-tables que vous pouvez utiliser, et supprimer une mise en forme unique susceptible de provoquer des problèmes ultérieurs lors de votre analyse. Pour plus d’informations, consultez [Nettoyer les données de fichiers Excel, CSV, PDF et Google Sheets à l’aide de l’Interpréteur de données](https://help.tableau.com/current/pro/desktop/fr-ca/data_interpreter.htm).

### Définir les options d’un fichier texte

Sur l’espace de travail, cliquez la flèche déroulante de la table, puis sélectionnez si la première line contient les noms de colonne. Cette option est activée par défaut. Vous pouvez également spécifier que Tableau génère des noms lorsque vous vous connectez. Ces noms peuvent être modifiés ultérieurement. Vous pouvez aussi sélectionner Propriétés du fichier texte pour spécifier ce qui suit :

- Sélectionnez le caractère à utiliser pour séparer les colonnes. Vous pouvez le sélectionner dans la liste des caractères ou cliquer sur Autre pour entrer un caractère personnalisé.
- Sélectionnez le qualificateur de texte qui comprend les valeurs du fichier texte.
- Sélectionnez un jeu de caractères décrivant l’encodage du fichier texte. Les encodages disponibles dépendent du système d’exploitation que vous utilisez. Par exemple, sous Windows, ANSI est répertorié en tant que windows-1252 et FEO en tant que 437.
    
    **Remarque :** Pour les classeurs créés dans une version antérieure à Tableau Desktop 8.2 ou utilisant l’ancienne connexion, vous pouvez sélectionner ANSI, FEO, UTF-8, UTF-16 ou Autre. Lorsque vous sélectionnez Autre, vous devez spécifier le jeu de caractères dans le champ de texte fourni. Cette valeur est vérifiée lors de la tentative de connexion.
- Sélectionnez le paramètre local à prendre en compte pour l’analyse du fichier. Cette option indique à Tableau le séparateur décimal et le séparateur de milliers à utiliser.

### Vérifier les données, effectuer une permutation, fractionner et créer des calculs

Les 1000 premières lignes de données de la source de données sont affichées automatiquement sous l’espace de travail dans la grille de données. Si vous ajoutez des tables, supprimez des tables ou apportez des modifications aux conditions de jointure, la grille de données est mise à jour avec vos modifications. Vous pouvez également effectuer les actions suivantes dans la grille de données :

- Pour modifier le type de données ou le rôle géographique d’une colonne, cliquez sur l’icône Type de données.
- Masquer un champ en cliquant sur la flèche déroulante de la colonne et en sélectionnant Masquer.
- Renommer un champ en double-cliquant sur le nom de champ.
- Réinitialiser un nom de champ en cliquant sur la flèche déroulante de la colonne et en sélectionnant Réinitialiser le nom.
- Trier les champs à la fois dans la grille de données et la grille de métadonnées en sélectionnant une option de tri dans la liste déroulante Trier les champs.
- Trier les lignes de la grille de données en cliquant sur le bouton de tri à côté du nom de la colonne.
- Effectuer une permutation des champs pour transformer les données d’un format de tableau croisé en un format en colonnes. Ceci est uniquement disponible pour les types de connexion non hérités. Pour plus d’informations, consultez [Permuter les données de colonnes en lignes](https://help.tableau.com/current/pro/desktop/fr-ca/pivot.htm).
- Fractionner un champ de chaîne en plusieurs champs. Ceci est uniquement disponible pour les types de connexion non hérités. Pour plus d’informations, consultez [Fractionner un champ en champs multiples](https://help.tableau.com/current/pro/desktop/fr-ca/split.htm).
- Créer des calculs basés sur un champ existant dans la source de données Tableau. Cliquez sur la flèche déroulante dans la colonne et sélectionnez Créer un champ calculé.
- Copier les valeurs dans la grille en les sélectionnant puis en appuyant sur Ctrl+C (Cmd-C sur Mac). Sinon, pour copier les valeurs dans la grille de métadonnées, sélectionnez les valeurs, faites un clic droit (Ctrl+Clic sur un Mac), puis sélectionnez Copier.

### Analyser la structure de la source de données et effectuer les tâches de gestion

Utilisez la zone de métadonnées pour rapidement examiner la structure générale de la source de données Tableau et de ses champs. Si vous travaillez avec une source de données particulièrement volumineuse, utilisez la zone de métadonnées pour effectuer les tâches de gestion de données de routine, telles que masquer plusieurs champs simultanément ou encore renommer ou réinitialiser des champs rapidement.

### Se connecter en direct ou utiliser un extrait

En haut de la page Source de données, sélectionnez le mode En direct ou Extraire . Si vous choisissez de créer un extrait, le lien Modifier apparaît. Cliquez sur Modifier pour configurer des filtres qui définissent un sous-ensemble des données que vous souhaitez inclure dans l’extrait. Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm).

### Ajouter des filtres à la source de données

En haut de la page Source de données, cliquez sur Ajouter pour ajouter des filtres de source de données afin de contrôler les données incluses dans la source de données et donc restreindre la visibilité et l’utilisation des champs dans la source de données.

## Meilleures pratiques

### Rassembler les fichiers dans un seul répertoire

Rassemblez tous les fichiers texte nécessaires pour la connexion à plusieurs tables dans un seul répertoire, avec rien d’autre dans celui-ci, afin que les utilisateurs ne puissent pas sélectionner par inadvertance un fichier inapproprié pour la connexion.

### Considérations de largeur et de taille des colonnes des fichiers texte

Si le fichier texte contient des colonnes dont la largeur dépasse 254 caractères, Tableau ne peut pas utiliser ces champs pour des classeurs créés dans des versions antérieures à Tableau Desktop 8.2 ou qui utilisent l’ancienne connexion. Avant de vous connecter à Tableau, vous devez soit supprimer les colonnes, soit les modifier afin qu’elles ne dépassent pas 254 caractères, soit mettre à jour la source de données du fichier texte.

En général, les fichiers texte volumineux fonctionnent assez mal en tant que source de données, car les requêtes peuvent prendre beaucoup de temps.

## À propos des fichiers .ttde et .hhyper

Vous remarquerez peut-être des fichiers .ttde ou .hhyper lorsque vous parcourez le répertoire de votre navigateur. Lorsque vous créez une source de données Tableau qui se connecte à vos données, Tableau crée un fichier .ttde ou .hhyper. Ce fichier, également appelé extrait d’ombre, sert à améliorer la vitesse de chargement de votre source de données dans Tableau Desktop. Si un extrait d’ombre contient des données sous-jacentes et d’autres renseignements similaires à ceux de l’extrait Tableau standard, un extrait d’ombre est par contre enregistré dans un format différent, et ne peut pas être utilisé pour récupérer vos données.

**Remarque** : Les fichiers .tde ne sont plus pris en charge pour les versions Tableau ultérieures à 2024.2. Tous les extraits sont désormais au format .hyper.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.