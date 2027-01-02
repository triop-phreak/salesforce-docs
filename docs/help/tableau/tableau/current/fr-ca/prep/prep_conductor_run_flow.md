---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35547daf0b338449934f47b4c3371010b8dbbec1490542fb7b2d6218bdc251f0
title: Exécuter votre flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ec4a8ab02cf63532e92251032935025c492048996da9a4266d97e2b792cc360
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Exécuter votre flux

> [!IMPORTANT]
> 
> **Important :** depuis la version 2020.4.1, vous n’avez plus besoin de Gestion des données pour exécuter des flux manuellement sur le Web. Cela n’est requis (avec Tableau Prep Conductor activé) que si vous prévoyez d’exécuter vos flux de manière programmée.

Pour générer la sortie de votre flux, vous devez l’exécuter. Lorsque vous exécutez votre flux, toutes vos données (et pas seulement l’échantillon de données avec lequel vous travaillez peut-être) passeront par vos différentes étapes de flux. Toutes vos opérations de nettoyage sont appliquées à l’ensemble de données tout entier. Il en résulte un ensemble de données nettoyé et bien organisé que vous pouvez maintenant utiliser pour analyser vos données.

**Remarque :** depuis la version 2021.4.1, lorsque vous exécutez des flux qui incluent des paramètres, vous serez invité à saisir les valeurs de paramètre requises. Vous devez saisir les valeurs de paramètre requises. Vous pouvez également saisir des valeurs de paramètre facultatives ou accepter la valeur actuelle (par défaut) pour le paramètre. Pour plus d’informations sur l’utilisation de paramètres dans les flux, consultez [Exécuter des flux avec des paramètres](https://help.tableau.com/current/prep/fr-ca/prep_parameters.htm#run_flows).

## Options d’exécution de flux

Exécutez vos flux manuellement, à partir de la ligne de commande, à l’aide des méthodes de flux de l’API REST de Tableau Server ou à l’aide d’une programmation.

- **Manuel :** exécutez manuellement vos flux à tout moment dans Tableau Prep Builder et sur Internet. Le module Gestion des données n’est pas requis. Pour exécuter des flux sur le Web, vous devez d’abord les publier. Pour plus d’informations, consultez **Publication des flux** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_web_auth.htm#publishing-flows) ou de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_web_auth.htm#publishing-flows).
- **Interface en ligne de commande :** si vous n’avez pas le module Gestion des données, vous pouvez exécuter les flux un par un en utilisant l’interface en ligne de commande. Pour plus d’informations, consultez [Actualiser les fichiers de sortie du flux depuis la ligne de commande](https://help.tableau.com/current/prep/fr-ca/prep_run_commandline.htm).
- **API REST :** utilisez les méthodes de l’API REST Flux et Tâche de flux dans Tableau Server pour exécuter des flux. Le module Gestion des données est requis. Pour plus d’informations, consultez [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_flow.htm) dans l’aide de l’API REST de Tableau.
- **Utilisation d’une programmation :** dans Tableau Server et Tableau Cloud, vous pouvez programmer l’exécution d’un seul flux ou de plusieurs flux l’un après l’autre en utilisant des tâches liées. Votre serveur doit inclure Gestion des données et Tableau Prep Conductor doit être activé.
    
    Pour plus d’informations, consultez **Tableau Prep Conductor** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_publishserver_overview.htm) ou de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_conductor_online_intro.htm). Pour plus d’informations sur la programmation de l’exécution automatique de vos flux, consultez [Programmer une tâche de flux](https://help.tableau.com/current/server/fr-ca/prep_conductor_online_schedule_flow_task.htm) dans l’aide de Tableau Server.

## Exécuter des flux manuellement

Lorsque vous exécutez des flux manuellement, vous pouvez exécuter un flux à la fois. Vous pouvez exécuter l’ensemble du flux ou exécuter le flux pour une sortie sélectionnée.

Si vous exécutez des flux dans la création Web (à partir de la version 2020.4), vous devez publier le flux sur le serveur pour l’exécuter, et vous ne pouvez pas exécuter un autre flux tant que le premier flux n’est pas terminé, même depuis un onglet distinct. Pour plus d’informations, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-ca/prep_conductor_publish_flow.htm).

Dans Tableau Cloud, le nombre d’exécutions de flux que vous pouvez effectuer par jour est également limité par l’administrateur de site. Pour plus d’informations, consultez [Capacité du site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm) dans l’aide de Tableau Cloud.

1. Dans Tableau Prep Builder ou sur votre serveur, ouvrez votre flux.
2. Effectuez l’une des actions suivantes :
    - À partir du menu supérieur, cliquez sur Exécuter ![Le bouton Exécuter le flux représenté par une flèche orientée vers la droite.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_run_flow.png) pour exécuter l’ensemble du flux, ou cliquez sur la flèche déroulante pour sélectionner une sortie de flux dans la liste.
        
        ![Un menu avec les options Créer des « Performances régionales annuelles... » et Créer des ventes « Superstore Sales.hyper ».](/tableau/current/fr-ca/prep/fr-ca/Img/prep_run_flow2.png)
    - Sur le serveur, à partir de la page Explorer, faites un clic droit ou Cmd-clic (MacOS) ![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) Actions supplémentaires et sélectionnez Exécuter maintenant dans le menu. Tout votre flux sera alors exécuté.
        
        ![Le menu déroulant d’une image miniature de flux affichant l’option Exécuter maintenant pour exécuter le flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_pwa_explore_runflow.png)
    - Cliquez sur une étape de sortie dans votre flux, puis dans le volet Sortie, cliquez sur Exécuter le flux.
        
        Si le flux n’est pas ouvert sur le Web, vous devrez cliquer sur Modifier le flux pour ouvrir votre flux en mode de modification, puis cliquer sur Publier pour publier le flux, ou accepter l’invite à publier le flux, puis cliquer sur Exécuter le flux.
        
        ![Bouton Exécuter un flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_run_flow3.png)