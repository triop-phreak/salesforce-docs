---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46443b0c6885c2f6dc062129b739d7bfc34c68da1d3103b0eeadaba92fda88fa
title: Extensions de table
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bcab701cf7e1edbd1f2997efeb3b1a8f62df114553769b7dbc342bb49ebf50c
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Extensions de table

Les extensions de table vous permettent de créer de nouvelles tables de données avec un script d’extensions analytiques. Vous pouvez écrire un script TabPy ou Rserve personnalisé et éventuellement ajouter une ou plusieurs tables d’entrée. Les extensions de table sont prises en charge par Tableau Cloud, Tableau Server et Tableau Desktop. Ce document se concentre sur Tableau Server.

**Remarque :** les données sont actualisées chaque fois que vous ouvrez un classeur ou actualisez une source de données.

### Avantages

Les extensions de table présentent les avantages suivants pour les utilisateurs débutants et expérimentés.

- Traitement plus rapide des données
- Éditeur à faible code
- Intégration avec [Parlez aux données](https://help.tableau.com/current/server/fr-fr/ask_data.htm) et [Explique-moi les données](https://help.tableau.com/current/server/fr-fr/explain_data_basics.htm)
- Intégration avec TabPy et Rserve
- Les résultats peuvent être utilisés pour créer des tableaux de bord ou des visualisations.

## Conditions préalables

Avant de pouvoir utiliser les extensions de table, vous devez compléter la liste suivante.

- Configurer une extension analytique
    - Pour plus d’informations sur les connexions d’extensions analytiques, consultez [Configurer les connexions avec les extensions analytiques](https://help.tableau.com/current/server/fr-fr/config_r_tabpy.htm).
- Publiez votre classeur.

## Créer un extension de table

Pour créer une nouvelle extension de table, suivez les étapes ci-dessous.

1. Ouvrez un classeur publié.

**Remarque :** vous devez publier le classeur avant de pouvoir ajouter une extension de table.

3. Sous **Feuilles**, choisissez **Nouvelle extension de table**.
    
    ![menu Connexions](/tableau/current/fr-fr/server-linux/fr-fr/Img/new_table_extension.png)
4. (Facultatif) Faites glisser des feuilles dans le volet d’extension de table.
5. Sous **Choisir une connexion**, sélectionnez une extension analytique.
    
    ![menu déroulant Extensions analytiques](/tableau/current/fr-fr/server-linux/fr-fr/Img/choose_analytics_extension.png)
6. Dans **Script**, entrez votre script.
7. Sélectionnez **Appliquer**.
8. Choisissez **Mettre à jour maintenant** et les résultats apparaîtront dans l’onglet **Table de sortie**.
    
    ![table des résultats de sortie](/tableau/current/fr-fr/server-linux/fr-fr/Img/table_extension_output_table.png)
9. Dans le champ **Nom**, entrez un nom unique pour votre nouvelle extension de table.
10. Accédez à l’onglet de la feuille et publiez le classeur pour l’enregistrer.

**Remarque :** si vous modifiez la table d’entrée, vous devez appuyer à nouveau sur **Appliquer** avant de pouvoir voir ou utiliser les données mises à jour de la table de sortie.

> [!TIP]
> 
> **Conseil de dépannage** : si votre extension de table rencontre une erreur, essayez d’utiliser le bouton circulaire **Actualiser la** **source** **de données**, à côté du bouton **Enregistrer**.

### **Extensions de table vs extensions analytiques**

Tableau fournit quelques autres fonctionnalités incluant « extension » dans leur nom. Certains de ces produits ne sont pas liés, par contre les extensions de table et les extensions analytiques le sont. La fonctionnalité d’extensions de table s’appuie sur une connexion avec des extensions d’analytiques pour fonctionner. Examinons en détail chaque fonctionnalité.

#### Extensions de table

La fonctionnalité d’extensions de table vous permet de créer des calculs de classeur qui envoient des données et un script de traitement à votre extension analytique. Les résultats renvoyés sont affichés sous forme de table dans l’onglet Source de données et sous forme de mesures et de dimensions dans le classeur.

#### Extensions analytiques

La fonctionnalité d’extensions analytiques vous permet d’étendre les calculs dynamiques Tableau avec des langages de programmation tels que Python, des outils externes et des plates-formes externes. Une fois que vous avez créé une connexion à une extension analytique, vous pouvez communiquer avec votre serveur externe via des champs calculés. Pour plus d’informations, consultez [Configurer les connexions avec les extensions analytiques](https://help.tableau.com/current/server/fr-fr/config_r_tabpy.htm).