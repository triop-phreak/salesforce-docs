---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be653237b5de75800839a9b5110db8b86323cea7fdfc5fde2c1c03abbbcd9ae7
title: Extensions de tables
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24cff6540aedf80898dc2bc5359ea9ca243af9455aca6407fee558085fa153d8
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Extensions de tables

Les extensions de tables vous permettent de créer de nouvelles tables de données avec un script d’extensions d’analytiques. Vous pouvez rédiger un script personnalisé TabPy ou Rserve et ajouter éventuellement une ou plusieurs tables d’entrée. Les extensions de tables sont prises en charge par Tableau Cloud, Tableau Server et Tableau Desktop. Ce document porte sur Tableau Server.

**Remarque :** les données sont actualisées chaque fois que vous ouvrez un classeur ou que vous actualisez une source de données.

### Avantages

Les extensions de tables présentent les avantages suivants pour les utilisateurs novices et expérimentés.

- Traitement accéléré des données
- Éditeur à faible code
- Intégration avec [Parlez aux données](https://help.tableau.com/current/server/fr-ca/ask_data.htm) et [Expliquer les données](https://help.tableau.com/current/server/fr-ca/explain_data_basics.htm)
- Intégration avec TabPy et Rserve
- Les résultats permettent de créer des tableaux de bord ou des visualisations.

## Conditions préalables

Avant de pouvoir utiliser les extensions de tables, vous devez remplir la liste suivante.

- Configurer une extension d’analytique
    - Pour connaître la procédure de configuration des extensions d’analytiques, consultez [Configurer les connexions avec les extensions d’analytiques](https://help.tableau.com/current/server/fr-ca/config_r_tabpy.htm).
- Publiez votre classeur.

## Créer une extension de table

Pour créer une extension de table, procédez comme suit :

1. Ouvrez un classeur publié.

**Remarque :** le classeur doit être publié avant de pouvoir ajouter une extension de table.

3. Sous **Feuilles**, choisissez **Nouvelle extension de table**.
    
    ![menu Connexions](/tableau/current/fr-ca/server-linux/fr-ca/Img/new_table_extension.png)
4. (Facultatif) Faites glisser des feuilles dans le volet Extension de table.
5. Sous **Choisir une connexion**, sélectionnez une extension d’analytique.
    
    ![menu déroulant Extensions d’analytiques](/tableau/current/fr-ca/server-linux/fr-ca/Img/choose_analytics_extension.png)
6. Dans **Script**, saisissez votre script.
7. Sélectionnez **Appliquer**.
8. Choisissez **Mettre à jour maintenant** et les résultats s’affichent dans l’onglet **Table de sortie**.
    
    ![table des résultats de sortie](/tableau/current/fr-ca/server-linux/fr-ca/Img/table_extension_output_table.png)
9. Dans le champ **Nom**, saisissez un nom unique pour votre nouvelle extension de table.
10. Allez à l’onglet Feuille et publiez le classeur pour l’enregistrer.

**Remarque :** si vous modifiez la table d’entrée, vous devez à nouveau appuyer sur **Appliquer** pour pouvoir visualiser ou utiliser les données actualisées de la table de sortie.

> [!TIP]
> 
> Conseil de dépannage : si une erreur survient dans votre extension de table, essayez d’utiliser le bouton circulaire **Actualiser la source de données**, situé en regard du bouton **Enregistrer**.

### **Extensions de tables c. extensions d’analytiques**

Tableau propose quelques fonctionnalités diverses dont le nom contient le mot « extension ». Bien que certains de ces produits ne soient pas liés, les extensions de table et les extensions d’analytique le sont. Pour fonctionner, les extensions de tables doivent être connectées aux extensions d’analytiques. Présentons chaque fonctionnalité de manière succincte.

#### Extensions de tables

Les extensions de tables vous permettent de créer des calculs de classeurs qui envoient des données et un script de traitement à votre extension d’analytique. Les résultats renvoyés sont affichés sous forme de tableau dans l’onglet Source de données et sous forme de mesures et de dimensions dans le classeur.

#### Extensions d’analytiques

Les extensions d’analytiques vous permettent de développer les calculs dynamiques de Tableau avec des langages de programmation comme Python, des outils externes et des plateformes externes. Après avoir créé une connexion à une extension d’analytique, vous pouvez communiquer avec votre serveur externe par l’intermédiaire de champs calculés. Pour plus d’information, consultez [Configurer les connexions avec les extensions d’analytiques](https://help.tableau.com/current/server/fr-ca/config_r_tabpy.htm).