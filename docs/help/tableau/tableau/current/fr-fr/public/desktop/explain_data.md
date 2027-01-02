---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f88e75500acbb0cef8227ebdd04327eabec7f304850ac053479305ad31908895
title: Découvrir des informations plus rapidement avec Explique-moi les données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/explain_data.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/explain_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7304d082f5c827452582c09deca8622db09cdd266257bffdcae7ebe2fa809f88
description: Use Explain Data to inspect marks and uncover outliers and correlations in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Découvrir des informations plus rapidement avec Explique-moi les données

La fonction Explique-moi les données vous aide à inspecter, découvrir et approfondir les repères d’une visualisation à mesure que vous explorez vos données. Vous pouvez utiliser Explique-moi les données pour analyser des tableaux de bord, des feuilles ou des repères sélectionnés afin de détecter d’éventuelles valeurs atypiques et des corrélations dans les données sous-jacentes. Explique-moi les données crée des modèles statistiques et propose des explications possibles pour les repères individuels d’une visualisation, y compris les données potentiellement associées de la source de données qui ne sont pas utilisées dans la vue actuelle.

Pour plus d’informations sur l’exécution d’Explique-moi les données et l’exploration des explications, consultez [Prise en main d’Explique-moi les données](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_basics.htm).

**Remarque** : cette rubrique décrit le fonctionnement d’Explique-moi les données dans Tableau 2021.2 et versions ultérieures. Si vous disposez d’une version précédente de Tableau, lisez cette rubrique dans la [version 2021.1 de l’aide d’Explique-moi les données](https://help.tableau.com/v2021.1/pro/desktop/fr-fr/explain_data.htm "Lien vers la version précédente de cette rubrique d’aide dans Tableau version 2021.1").

Au fur et à mesure que vous créez différentes vues, vous pouvez utiliser Explique-moi les données comme point de départ pour explorer vos données et poser plus de questions. Pour plus d’informations, consultez [Comment Explique-moi les données contribue à enrichir votre analyse](#How). Pour plus d’informations sur les caractéristiques qui rendent une source de données plus intéressante à utiliser avec Explique-moi les données, consultez [Exigences et considérations relatives à la fonctionnalité Explique-moi les données](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_requirements.htm).

## Accès à Explique-moi les données

Explique-moi les données est activé par défaut au niveau du site. Les administrateurs de serveur (Tableau Server) et les administrateurs de site (Tableau Cloud) peuvent contrôler si Explique-moi les données est disponible pour un site. Pour plus d’informations, consultez [Désactiver ou activer Explique-moi les données pour un site](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_enable.htm).

Les auteurs qui peuvent modifier des classeurs et qui disposent de la capacité d’autorisation Exécuter Explique-moi les données pour un classeur peuvent exécuter Explique-moi les données en mode de modification. Tous les utilisateurs disposant de la fonctionnalité Exécuter Explique-moi les données peuvent exécuter Explique-moi les données en mode d’affichage dans Tableau Cloud et Tableau Cloud.

Lorsque les administrateurs du site l’autorisent, les explications peuvent être partagées en mode visualisation via e-mail ou Slack avec d’autres utilisateurs de Tableau Cloud et Tableau Server. Pour plus d’informations, consultez [Configurer Tableau pour permettre aux utilisateurs de partager des explications par e-mail et Slack](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_control_access.htm#ConfigureSlackEmail).

Les auteurs peuvent utiliser les paramètres de la fonctionnalité Explique-moi les données pour contrôler les types d’explications affichés dans le volet Explique-moi les données.

Pour plus d’informations sur le contrôle de l’accès à Explique-moi les données, aux types d’explication et aux champs, consultez [Contrôler l’accès à Explique-moi les données](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_control_access.htm).

## Comment Explique-moi les données contribue à enrichir votre analyse

Remarque : Explique-moi les données est un outil qui permet de découvrir et de décrire les relations dans vos données. Il ne peut pas vous indiquer ce qui est à l’origine des relations, ni comment interpréter les données. **C’est vous qui êtes l’expert de vos données.** Votre connaissance du domaine et votre intuition sont essentielles pour déterminer les caractéristiques qu’il serait intéressant d’approfondir en utilisant différentes vues. Pour des informations connexes, voir [Comment fonctionne Explique-moi les données](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_explained.htm) et [Exigences et considérations relatives à la fonctionnalité Explique-moi les données](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_requirements.htm).

Pour plus d’informations sur le fonctionnement de l’outil Explique-moi les données et sur la façon de l’utiliser pour enrichir votre analyse, consultez ces présentations de la conférence Tableau :

- [De l’analyste au statisticien : Explique-moi les données en pratique (1 heure)](https://www.tableau.com/fr-fr/events/tc/2019/analyst-statistician-explain-data-practice)
- [Tirer le meilleur parti de la fonctionnalité Explique-moi les données (45 minutes)](https://www.tableau.com/fr-fr/events/tc/2019/leveraging-explain-data)

## Autres articles de cette section