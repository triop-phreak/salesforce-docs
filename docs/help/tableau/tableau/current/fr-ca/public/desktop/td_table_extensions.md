---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 794fb836e88065af31360d66bcb74fb1345e154036d270fdfce4a78b0bc6c8b1
title: Extensions de tables
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/td_table_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/td_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6cfe45b418df5b541251b654b7c97ae90cb86399ecf07365a3ada6e8d8abf858
description: Create table extensions with analytics extension scripts in Tableau Desktop.
---
[Passer au contenu principal](#main-content)

# Extensions de tables

Les extensions de tables vous permettent désormais de créer de nouvelles tables de données avec un script d’extensions d’analytique. Vous pouvez rédiger un script personnalisé TabPy ou Rserve et ajouter éventuellement une ou plusieurs tables d’entrée.

**Remarque :** Une extension de table est actualisée chaque fois que vous ouvrez un classeur ou que vous actualisez une source de données.

### Avantages

Les extensions de tables présentent les avantages suivants pour les utilisateurs novices et expérimentés.

- Intégrez facilement des scripts ou des fonctions avancées dans Tableau
- Faites glisser facilement des données depuis les connexions de données Tableau en tant qu’entrées dans des scripts
- Un éditeur de code réduit facilite l’ajout de code aux sources de données
- S’intègre avec [Guide des données](https://help.tableau.com/current/server/fr-ca/data_guide.htm) et [Expliquer les données](https://help.tableau.com/current/server/fr-ca/explain_data_basics.htm)
- S’intègre à TabPy, Rserve et à d’autres extensions d’analytiques
- Les résultats permettent de créer des tableaux de bord ou des visualisations

## Conditions préalables

Avant de pouvoir utiliser les extensions de tables, vous devez remplir la liste suivante.

- Ouvrez une source de données dans Tableau Desktop ou la création Web.
- Configurer une extension d’analytique
    - Pour connaître les étapes de configuration des connexions d’extension d’analytique, consultez [Transmettre des expressions avec les extensions d’analytiques](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm).

## Créer une extension de table

Pour créer une extension de table, procédez comme suit.

1. Ouvrez un classeur.
2. Ouvrez une source de données ou créez-en une.
3. Sous **Connexions**, choisissez **Nouvelle extension de table**.
4. Faites glisser la feuille dans le modèle de données.
5. _(Facultatif)_ Faites glisser les tables de la connexion de données vers le volet d’extension de table pour les utiliser comme entrée dans votre script ou fonction d’extensions d’analytiques.
    
    Par défaut, les données de Tableau sont transmises à l’extension d’analytique et définies comme `variable _arg1`, une structure de type dictionnaire telle que :`{‘column_name’: [1,2,3], ‘column_name_2’: [3,4,5]`
    
    - **Données d’entrée Python :** les données d’entrée peuvent être converties en une trame de données pandas en utilisant ce qui suit : `import pandas as pddf = (pd.DataFrame(_arg1))`
    - **Données d’entrée RServe :** les données d’entrée sont définies comme `variable.arg1` et le type de données est une liste nommée de listes.
    - **Données d’entrée SQL personnalisées :** pour les sources de données relationnelles prises en charge, vous pouvez utiliser SQL personnalisé comme entrée dans une extension de table. Lorsque des paramètres sont utilisés dans la requête SQL personnalisée, la modification du paramètre entraîne la réexécution de la requête et le recalcul du script. Cela crée un chemin pour mettre à jour dynamiquement les paramètres dans un tableau de bord et filtrer ou transmettre des valeurs au script d’extension de table.
        
        Remarque : Si un paramètre est utilisé dans une extension de table, ce paramètre ne peut pas être supprimé tant qu’il n’est pas supprimé de l’extension. La suppression d’un paramètre appelé en extension de table peut déclencher une erreur fatale.
        
        ![sources de données relationnelle](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_ext_1.PNG)

1. Sous **Scénario**, saisissez votre script ou appel de fonction. Le script doit renvoyer un dictionnaire ou une liste de listes, comme un objet JSON. Un script pour RServe doit renvoyer un data.frame ou une liste de listes nommées. Un script pour Python doit renvoyer un dictionnaire.
    - **Exemple Python :** utilisez la commande de retour explicite suivante : `return df.to_dict(orient='list')`
    
    **Remarque :** les extensions de table ne prennent pas en charge l’appel direct des points de terminaison TabPy si TABPY\_EVALUATE\_ENABLE est désactivé dans TabPy.
2. Sélectionnez **Appliquer** pour exécuter le script.
    
    ![boîte de dialogue de script](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_ext_2.PNG)
3. _(Facultatif)_ Si vous associez l’extension de table à une autre table dans le modèle de données, définissez la relation entre au moins un champ de chaque table.
4. Dans la grille de données sous **Table** **de sorties**, choisissez **Mettre à jour maintenant.** Les résultats apparaissent dans l’onglet Table de sorties.
    
    ![table des résultats de sortie](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_ext_3.PNG)

**Remarque** : si vous ne définissez pas de relation avec une table dans le modèle de données, l’onglet Table d’entrées est vide et affiche le message « Aperçu des données non disponible ».

1. _(Facultatif)_ Dans le champ **Nom**, saisissez un nom unique pour votre nouvelle extension de table.
2. Accédez à l’onglet **Feuille** pour commencer à explorer et à visualiser les données.
3. Publiez le classeur pour le partager. La destination de publication doit avoir une extension d’analyse du type approprié activée et configurée.

> [!TIP]
> 
> **Conseil de dépannage**: Si votre extension de table rencontre une erreur, assurez-vous d’abord que tout le code et le formatage sont corrects. Essayez ensuite d’utiliser le bouton circulaire Actualiser la source de données situé dans la barre d’outils, ou cliquez à nouveau sur Appliquer.

### **Comparer les types d’extensions**

Bien que certains des produits suivants ne soient pas liés, les extensions de table et les extensions d’analyse partagent plusieurs fonctionnalités. Pour fonctionner, les extensions de tables doivent être connectées aux extensions d’analytiques. Présentons chaque fonctionnalité de manière succincte.

#### Extensions de tableau de bord

Les [extensions de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_extensions.htm) autorisent l’ajout d’applications Web personnalisées aux tableaux de bord à l’aide du SDK d’extension de tableau de bord.

#### Extensions de tables

Les extensions de table vous permettent de créer une table dans une source de données qui peut envoyer des données et un script à votre extension d’analytique et renvoyer une table complète comme résultat. Les résultats obtenus sont affichés sous forme de table dans le modèle de données et sous forme de mesures et de dimensions dans un classeur.

#### Extensions d’analytiques

Les [extensions d’analytiques](https://www.tableau.com/fr-ca/developer/learning/getting-started-analytics-extensions-api) vous permettent de développer les calculs dynamiques de Tableau avec des langages de programmation comme Python, des outils externes et des plateformes externes.

Après avoir créé une connexion à une extension d’analyse, vous pouvez communiquer avec votre serveur externe via des champs calculés appelés `SCRIPT_X` ou `MODEL_EXTERNAL_X`, où `X` est le type de données des valeurs de retour attendues. Pour plus d’informations, consultez [](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm)Transmettre des expressions avec les extensions d’analytiques.