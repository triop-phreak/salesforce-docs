---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27f3fa11fb704904bbd8e4296ff76f2faf2eb0d3901c55ce2640ca28fb37c658
title: Exporter des données depuis Tableau Desktop
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/save_export_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/save_export_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 775a11156d654a4f6f2bb44878be7800c6fa25cc2d1ffcf6b1233ab849c6ee34
description: Export data from a Tableau Desktop data source or view to CSV, Access, or Excel.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Exporter des données depuis Tableau Desktop

Vous pouvez exporter les données d’une source de données Tableau qui contient une partie ou l’intégralité des enregistrements de vos données d’origine. Sinon, vous pouvez exporter uniquement la partie des données utilisées pour générer la vue.

**Remarque :** si vous utilisez Tableau Cloud ou Tableau Server, consultez plutôt [Télécharger des vues et des classeurs](https://help.tableau.com/current/pro/desktop/fr-ca/export.htm) et [Créer un lien vers le fichier PNG, PDF ou CSV d’une vue](https://help.tableau.com/current/pro/desktop/fr-ca/link_view.htm).

## Exporter des données dans la source de données

Après avoir lié des tables à partir d’une ou de plusieurs connexions et apporté des personnalisations générales (par exemple créer un champ calculé, faire pivoter des champs, créer des groupes, appliquer une source de données ou extraire des filtres, etc.) à votre source de données Tableau, vous pouvez souhaiter partager ou réutiliser les données sous leur nouvelle forme. Pour cela, utilisez l’une des méthodes indiquées ci-dessous.

- [Exporter vos données vers un fichier .csv](#data_csv)
- [Extraire vos données](#data_extract)
- [Exporter la source de données](#data_datasource)

**Remarque :** l’exportation peut exclure certains calculs de table et expressions de niveau de détail.

### Exporter vos données vers un fichier .csv

Le format .csv, qui est l’un des formats structurés les plus simples pour les données, est pris en charge par une large gamme d’outils, bases de données et langages de programmation. L’exportation de vos données dans la source de données Tableau à l’aide de ce format crée un ensemble de données indépendant et peut constituer une manière pratique et flexible de partager vos données avec d’autres utilisateurs.

Vous pouvez exporter de deux manières principales les données de la source de données vers un fichier .csv dans Tableau : depuis la page Source de données et depuis la vue.

- **Depuis la page Source de données :** Dans la page Source de données, sélectionnez Données > Exporter des données vers CSV pour exporter toutes les données de votre source de données dans un fichier .csv.
- **Depuis la vue :** Dans l’onglet Feuille, faites glisser un champ vers l’étagère Colonnes ou Lignes, cliquez sur l’icône Afficher les données dans le volet Données et cliquez sur le bouton Tout exporter.
    
    ![Fonction d’exportation de données dans Tableau.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/save_export_viewdata_exportall.png)

### Extraire vos données

Vous pouvez également exporter toutes vos données ou des sous-ensembles de données dans la source de données en créant un fichier d’extrait (.hyper). Un extrait fait office d’ensemble de données indépendant que vous pouvez utiliser pour vous connecter directement depuis Tableau. Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm).

### Exporter la source de données

Après vous être connecté à vos données, vous pouvez exporter et enregistrer votre source de données en tant que fichier de source de données Tableau (.tds). L’enregistrement de la source de données crée un raccourci vers les données distantes et vous évite de créer une nouvelle connexion à chaque utilisation d’un ensemble de données spécifique. Pour plus d’informations, consultez [Enregistrer les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/export_connection.htm).

## Exporter les données utilisées dans la vue

Après avoir créé une vue, vous pouvez également exporter uniquement les données utilisées pour générer cette vue.

Les champs exportés proviennent des champs sur les étagères de la feuille. Par contre, les champs qui fonctionnent comme filtres externes (en d’autres termes, les champs qui apparaissent uniquement dans l’étagère Filtres) ne sont pas inclus dans l’exportation. Pour ajouter d’autres champs aux données exportées sans modifier la vue de base, vous pouvez placer ces champs sur l’étagère Détails.

Vous trouverez ci-dessous les différentes méthodes d’exportation des données utilisées pour générer la vue.

- [Exporter les données de la vue vers Microsoft Access ou .csv](#view_access_csv)
- [Exporter un tableau croisé des données de la vue vers Excel](#view_crosstab)
- [Copier les données de la vue vers le Presse-papier](#view_copy_clipboard)
- [Copier le tableau croisé de données dans la vue vers le Presse-papier](#view_copy_crosstab)

### Exporter les données de la vue vers Microsoft Access ou .csv

Exportez les données qui sont utilisées pour générer la vue en tant que base de données Access (Windows uniquement) ou fichier .csv (Mac uniquement).

1. Dans Tableau Desktop, sélectionnez Feuille de calcul \> Exporter > Données.
2. Spécifiez un emplacement et entrez le nom de votre base de données Access ou de votre fichier .csv.
3. Cliquez sur Enregistrer.
    
    Si vous utilisez Windows, la boîte de dialogue Exporter les données vers Access s’affiche et vous permet d’utiliser immédiatement la nouvelle base de données Access et de continuer à travailler sans interrompre votre flux de production.
    
    ![Une boîte de dialogue avec des champs pour exporter des données vers Access.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/save_export7.png)

### Exporter un tableau croisé des données de la vue vers Excel

Vous pouvez exporter directement vers Excel les données utilisées pour générer la vue mise en forme en tant que tableau croisé. Lorsque vous exportez votre vue sous forme de tableau croisé, Tableau ouvre automatiquement l’application Excel et colle la vue actuelle sous forme de tableau croisé dans un nouveau classeur Excel.

Bien que cette option fournisse une méthode directe d’exportation de vos données vers une autre application, les performances d’exportation peuvent être affectées en raison de la simultanéité de copie et de mise en forme des données. Si la vue que vous exportez contient beaucoup de données, une boîte de dialogue s’ouvre et vous demande si vous souhaitez exporter la mise en forme. Dans ce cas, si vous choisissez d’exclure la mise en forme de l’exportation, les performances de l’exportation peuvent être améliorées.

- Dans Tableau Desktop, sélectionnez Feuille de calcul > Exporter > Tableau croisé vers Excel.  
    Si vous utilisez un Mac, cette option ouvre une boîte de dialogue où vous pouvez enregistrer le fichier. Vous devez ensuite ouvrir manuellement le fichier dans Excel.
- Dans Tableau Server ou Tableau Cloud, ouvrez une vue ou un tableau de bord et sélectionnez Télécharger > Tableau croisé.  
    Sélectionnez les feuilles du classeur depuis lequel exporter les données.

### Copier les données de la vue vers le Presse-papier

Copiez les données utilisées pour générer la vue de manière à pouvoir les coller dans une autre application.

1. Créez une vue.
    
    ![Un graphique à barres horizontales des noms de clients et des volumes de ventes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/save_export2.png)
2. Sélectionnez Feuille de calcul > Copier > Données.
3. Ouvrez une autre application, par exemple Word, et collez les données dans le document.
    
    Dans cet exemple, les champs placés sur les étagères Colonnes, Lignes et Couleurs sont copiés dans le document. Toutefois, le champ Customer Segment n’est pas copié car il s’agit d’un filtre externe (il n’apparaît que sur l’étagère des filtres).
    
    ![Un tableau qui affiche les ventes par nom de client et par catégorie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/save_export_copyclipboard.png)

### Copier le tableau croisé de données dans la vue vers le Presse-papier

Vous pouvez copier une version de tableau croisé d’une vue de manière à coller ou transférer les données dans une autre application. Les données collées s’affichent toujours sous forme de tableau croisé, même si la vue initiale des données dans Tableau ne se présentait pas sous cette forme.

La copie d’un tableau croisé est limitée par certaines conditions générales :

- Vous devez copier tous les enregistrements de la vue. Il est impossible de copier un sous-ensemble d’enregistrements.
- Cette option est valide uniquement pour les vues agrégées. Elle ne peut pas être utilisée dans les vues de données désagrégées car, par définition, un tableau croisé est une vue de données agrégée. Cela signifie que l’option Agrégation des mesures du menu Analyse doit être sélectionnée afin que la copie d’un tableau croisé fonctionne correctement.
- Vous ne pouvez pas copier un tableau croisé si la vue contient des dimensions continues telles que des dates et des heures.
- D’autres restrictions peuvent s’appliquer selon les données contenues dans votre vue.

Une fois les conditions générales remplies, copiez le tableau croisé.

1. Créez une vue.
    
    ![Un graphique à barres horizontales des noms de clients et des volumes de ventes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/save_export2.png)
2. Sélectionnez Feuille de calcul > Copier > Tableau croisé.
3. Ouvrez une autre application, par exemple Excel, et collez le tableau croisé.
    
    ![Une feuille de calcul qui affiche les noms des clients et le montant de leurs achats par catégorie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/save_copy_cross2.png)