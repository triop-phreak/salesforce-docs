---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 056e176265f3ad3043f8c1cb2d215923e25f09300e4dc5b561fb32440323ba70
title: Exécuter un flux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f46d593dbbb3c4caa976e0c58d5cce47dba59ad0b65f9c324524ac261e51cd72
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Exécuter un flux

> [!IMPORTANT]
> 
>  : depuis la version 2020.4.1, le module Data Management n’est plus requis pour exécuter les flux manuellement sur le Web. Il n’est requis (avec Tableau Prep Conductor activé) que si vous prévoyez d’exécuter vos flux de manière programmée.

Pour générer la sortie de votre flux, vous devez exécuter votre flux. Lorsque vous exécutez le flux, toutes vos données (pas seulement l’échantillon de données avec lequel vous travaillez peut-être) sont exécutées à travers vos étapes de flux. Toutes vos opérations de nettoyage sont appliquées à votre ensemble de données complet, ce qui donne un ensemble de données ordonné et propre que vous pouvez maintenant utiliser pour analyser vos données.

**Remarque** : à partir de la version 2021.4.1, lorsque vous exécutez des flux qui incluent des paramètres, vous serez invité à saisir des valeurs de paramètres. Vous devez entrer les valeurs de paramètre requises. Vous pouvez également saisir des valeurs de paramètre facultatives ou accepter la valeur actuelle (par défaut) du paramètre. Pour plus d’informations sur l’utilisation de paramètres dans les flux, consultez [Exécuter des flux avec des paramètres](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm#run_flows).

## Options d’exécution de flux

Exécutez vos flux manuellement, à partir de la ligne de commande, à l’aide des méthodes de flux de l’API REST Tableau Server ou à l’aide d’une planification.

- **Manuel** : Exécutez vos flux manuellement à tout moment dans Tableau Prep Builder et sur le Web. Data Management n’est pas nécessaire. Les flux sur le Web doivent être publiés avant de pouvoir être exécutés. Pour plus d’informations, consultez **Publication de flux** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm#publishing-flows) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm#publishing-flows).
- **Interface en ligne de commande** : si vous n’avez pas Data Management, vous pouvez exécuter les flux un par un à l’aide de l’interface en ligne de commande. Pour plus d’informations, consultez [Actualiser les fichiers de sortie du flux depuis la ligne de commande](https://help.tableau.com/current/prep/fr-fr/prep_run_commandline.htm).
- **API REST** : utilisez les méthodes API REST Flux et Tâche de flux dans Tableau Server pour exécuter des flux. Data Management est nécessaire. Pour plus d’informations, consultez [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_flow.htm) dans l’aide de l’API REST de Tableau.
- **Utilisation d’une programmation** : dans Tableau Server et Tableau Cloud, vous pouvez programmer des flux uniques pour exécuter ou exécuter plusieurs flux l’un après l’autre à l’aide de tâches liées. Votre serveur doit inclure le module Data Management avec Tableau Prep Conductor activé.
    
    Pour plus d’informations, consultez **Tableau Prep Conductor** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_publishserver_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_conductor_online_intro.htm). Pour plus d’informations sur la planification de votre flux pour qu’il s’exécute automatiquement, consultez [Planifier une tâche de flux](https://help.tableau.com/current/server/fr-fr/prep_conductor_online_schedule_flow_task.htm) dans l’aide de Tableau Server.

## Exécuter des flux manuellement

Lorsque vous exécutez des flux manuellement, vous pouvez exécuter un seul flux à la fois. Vous pouvez exécuter le flux entier ou exécuter le flux pour une sortie sélectionnée.

Si vous exécutez des flux dans la création Web (version 2020.4 et ultérieure), le flux doit être publié sur le serveur pour l’exécuter, et vous ne pouvez pas exécuter un autre flux tant que le premier flux n’est pas terminé, même à partir d’un onglet distinct. Pour plus d’informations, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm).

Dans Tableau Cloud, le nombre d’exécutions de flux que vous pouvez effectuer par jour est également limité par l’administrateur de site. Pour plus d’informations, consultez [Capacité du site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm) dans l’aide de Tableau Cloud.

1. Dans Tableau Prep Builder ou sur votre serveur, ouvrez votre flux.
2. Effectuez l’une des actions suivantes :
    - Dans le menu du haut, cliquez sur Exécuter ![Le bouton Exécuter le flux est représenté par une flèche orientée vers la droite.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_run_flow.png) pour exécuter l’intégralité du flux, ou cliquez sur la flèche déroulante pour sélectionner une sortie de flux dans la liste.
        
        ![Un menu avec des options pour créer les fichiers « Performances régionales annuelles... » et « Superstore Sales.hyper ».](/tableau/current/fr-fr/prep/fr-fr/Img/prep_run_flow2.png)
    - Sur le serveur, depuis la page Explorer, faites un clic droit ou Cmd-clic (MacOS) ![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png)Plus d’actions et sélectionnez Exécuter maintenant dans le menu. L’intégralité de votre flux sera exécuté.
        
        ![Le menu déroulant d’une miniature de flux affichant l’option Exécuter maintenant pour exécuter le flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_pwa_explore_runflow.png)
    - Cliquez sur une étape de sortie dans votre flux, puis dans le volet Sortie, cliquez sur Exécuter le flux.
        
        Si le flux n’est pas ouvert sur le Web, vous devrez cliquer sur Modifier le flux pour ouvrir votre flux en mode de modification, puis cliquer sur Publier pour publier le flux ou accepter l’invite de publication du flux, puis cliquer sur Exécuter le flux.
        
        ![Bouton pour exécuter le flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_run_flow3.png)