---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: beea87ce9d0c56454f16c63c913cf2414c8c9bfa2d1928503a7913605f381f65
title: Actualiser les données de flux à l’aide d’une actualisation incrémentielle
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_incremental_refresh.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef0b9a41e2d745bf23c4c7b4b7e5e70f80884a10b00c73e7f13229e0155e7e41
description: Refresh flow data using incremental refresh in Tableau Prep.
---
[Passer au contenu principal](#main-content)

# Actualiser les données de flux à l’aide d’une actualisation incrémentielle

**Remarque** : depuis la version 2020.4.1, vous pouvez désormais créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plates-formes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) dans l’aide de Tableau Server.

Depuis Tableau Prep Builder version 2020.2.1 et sur le Web, vous pouvez configurer l’actualisation incrémentielle des entrées et des sorties dans votre flux. Ainsi, seules les nouvelles lignes seront récupérées et traitées lors de l’exécution du flux, d’où un gain de temps et de ressources.

Par exemple, si votre flux inclut des données de transaction qui sont mises à jour quotidiennement, vous pouvez configurer des actualisations incrémentielles afin de récupérer et de traiter uniquement les nouvelles transactions quotidiennes, puis exécuter une actualisation complète hebdomadaire ou mensuelle afin d’actualiser toutes vos données de flux.

## Exigences et limitations de l’actualisation incrémentielle

### Exigences

Pour exécuter votre flux à l’aide d’un actualisation incrémentielle, Tableau Prep a besoin des informations suivantes :

- Le champ qui détecte les nouvelles lignes dans la table des données entrantes.
- Le champ à utiliser pour comparer les dernières valeurs traitées dans la sortie de flux avec les valeurs des données entrantes afin de déterminer les lignes nouvelles. Pour plus de détails, voir [Actualisation incrémentielle avec ajout](#refreshAppend).
- La manière dont vous souhaitez écrire les nouvelles données sur vos tables. Vous pouvez ajouter de nouvelles données à vos tables existantes, remplacer les données de vos tables par de nouvelles données, ou, depuis Tableau Prep Builder version 2020.3.1 et sur le Web, remplacer les données dans une table existante.

### Limites

- Tableau Prep version 2021.1.2 ou ultérieure est requis lors de l’exécution d’une actualisation incrémentielle sur les entrées de flux à l’aide du connecteur Salesforce.
- L’actualisation incrémentielle n’est actuellement pas prise en charge lors de l’écriture de sorties de flux dans Microsoft Excel, Amazon S3, CRM Analytics ou Databricks.
- Les fichiers de sortie .csv prennent uniquement en charge la création de table.
- Les sorties vers des extraits locaux ou .hyper publiés prennent uniquement en charge l’ajout à une table.

## Options d’actualisation de flux

Tableau Prep vous permet de sélectionner le mode d’actualisation de vos données ainsi que le mode de mise à jour de vos tables avec la sortie de flux. Le tableau suivant décrit les différentes options et leurs avantages.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Combinaison d’actualisations</th><th>Données traitées</th><th>Mise à jour de tables</th><th>Avantages</th></tr><tr><td><span class="uicontrol">Actualisation complète</span> + <span class="uicontrol">Créer une table</span></td><td>Toutes installations</td><td>Créez une table ou remplacez la table existante avec l’ensemble de données complet.</td><td><p>Actualisez toutes les données à chaque exécution de flux.</p></td></tr><tr><td><span class="uicontrol">Actualisation complète</span> + <span class="uicontrol">Ajouter à une table</span></td><td>Toutes installations</td><td>Ajoutez de nouvelles lignes à la table existante.</td><td>Gardez une trace des données nouvelles et des données existantes à chaque exécution de flux. L’option <span class="uicontrol">Ajouter à la table</span> n’est pas disponible pour les types de sortie .csv.</td></tr><tr><td><span class="uicontrol">Actualisation complète</span> + <span class="uicontrol">Remplacer les données</span></td><td>Toutes installations</td><td>Remplacez les lignes de la table existante.</td><td>Conservez la structure de schéma de table existante, mais remplacez toutes les données à chaque exécution de flux.</td></tr><tr><td><span class="uicontrol">Actualisation incrémentielle</span> + <span class="uicontrol">Créer une table</span></td><td>Nouvelles lignes uniquement</td><td>Créez ou remplacez une table existante avec les nouvelles lignes uniquement.</td><td>Créez une nouvelle table avec les nouvelles lignes uniquement en tant qu’ensemble de données complet.<p>Si la source de données de sortie n’existe pas ou ne peut pas être connectée lors de l’exécution du flux, le flux échouera. Une actualisation complète est nécessaire pour créer la sortie avant qu’elle puisse être utilisée de manière incrémentielle.</p></td></tr><tr><td><span class="uicontrol">Actualisation incrémentielle</span> + <span class="uicontrol">Ajouter à une table</span></td><td>Nouvelles lignes uniquement</td><td>Ajoutez les nouvelles lignes à la table existante.</td><td><p>Ajoutez uniquement les nouvelles lignes à la table existante. L’option <span class="uicontrol">Ajouter à la table</span> n’est pas disponible pour les types de sortie .csv. Voir <a href="#refreshAppend" class="xref">Actualisation incrémentielle avec ajout</a>.</p></td></tr><tr><td><span class="uicontrol">Actualisation incrémentielle</span> + <span class="uicontrol">Remplacer les données</span></td><td>Nouvelles lignes uniquement</td><td>Remplacez toutes les lignes de la table existante par les nouvelles lignes uniquement.</td><td>Conservez votre structure de schéma de table existante, mais remplacez toutes les données par les nouvelles lignes uniquement, ce qui en fait un ensemble de données complet.</td></tr></tbody></table>

## Configurer une actualisation incrémentielle

Pour configurer votre flux de manière à utiliser une actualisation incrémentielle, vous devez spécifier des paramètres à la fois lors des étapes Entrée et les étapes Sortie où vous souhaitez utiliser cette option. Dans l’étape Entrée, spécifiez comment Tableau Prep va trouver vos nouvelles lignes. Dans l’étape Sortie, spécifiez comment les nouvelles lignes sont écrites sur votre table. Lorsque vous exécutez le flux, vous pouvez sélectionner un type d’actualisation complète ou incrémentielle.

> [!TIP]
> 
> **Conseil** : une fois que vous avez configuré vos étapes de d’entrée et de sortie pour l’actualisation incrémentielle, vous pouvez conserver vos configurations et les réutiliser. Copiez et collez les étapes pour les utiliser ailleurs dans votre flux actuel ou dans Tableau Prep Builder, utilisez Enregistrer les étapes en tant que flux pour enregistrer les étapes sélectionnées dans un fichier local ou sur votre serveur afin de les réutiliser dans d’autres flux. Pour plus d’informations sur le copier-coller ou la réutilisation d’étapes, consultez [Copier des étapes, des actions et des champs](https://help.tableau.com/current/prep/fr-fr/prep_copy_reuse_steps.htm).

1. Dans le volet Flux, sélectionnez l’étape des données entrantes que vous souhaitez configurer pour l’actualisation incrémentielle.
2. Dans le volet Entrée de l’onglet Paramètres, dans la section Actualisation incrémentielle (section Configurer l’actualisation incrémentielle dans les versions antérieures), définissez les options suivantes :
    
    - Sélectionnez Activer l’actualisation incrémentielle (Activerdans les versions antérieures).
    - Champ d’entrée (Identifier les nouvelles lignes à l’aide du champ dans les versions antérieures) : sélectionnez le champ que vous souhaitez actualiser dans vos données d’entrée. Un type de données de Nombre (entier), Date ou Date et heure doit être attribué à ce champ. Actuellement, vous ne pouvez sélectionner qu’un seul champ.
        
        **Remarque** : vous pouvez supprimer ou renommer ce champ ultérieurement dans le flux, tant que le champ que vous spécifiez dans Champ de sortie (Nom du champ dans la sortie dans les versions antérieures) peut être utilisé pour comparer ce champ avec la sortie la plus récente afin de trouver les nouvelles lignes.
    - Sortie : sélectionnez la sortie qui est liée à votre entrée et qui inclut le champ à utiliser pour comparer les lignes.
    - Champ de sortie (Nom du champ dans la sortie dans les versions antérieures) : sélectionnez le champ à utiliser pour comparer les dernières valeurs traitées dans la sortie de flux avec les valeurs d’entrée pour trouver les nouvelles lignes. Ce champ doit avoir les mêmes nom et type de données que le champ spécifié dans Champ d’entrée (Identifier les nouvelles lignes à l’aide du champ dans les versions antérieures).
        
        ![Paramètres de l’étape des données entrantes avec la section Actualisation incrémentielle en surbrillance. ](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incremental_input.png)
    
    ### Actualisation incrémentielle avec ajout
    
    L’actualisation incrémentielle recherche d’abord la valeur maximale existante du champ incrémentiel dans la sortie. Elle filtre ensuite les lignes de l’entrée pour ajouter uniquement les lignes ayant une valeur plus grande dans le champ incrémentiel. Par exemple :
    
    Table existante :
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 297px;"><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 5</td><td>Ligne&nbsp;5</td></tr></tbody></table>
    
    Ajoutez de nouvelles lignes au tableau en fonction de Col1 :
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 1</td><td>NewRow1</td></tr><tr><td>ID 6</td><td>NewRow6</td></tr></tbody></table>
    
    - NewRow1 n’est pas ajouté.
    - NewRow6 est ajouté.

## Configurer les options d’écriture

Pour terminer la configuration de l’actualisation incrémentielle, définissez vos Options d’écriture de sortie pour spécifier comment les nouvelles lignes sont écrites sur vos tables. Toutes les sorties qui sont liées à l’étape des données entrantes configurée ont une option d’écriture par défaut sélectionnée, mais vous pouvez la modifier en une option prise en charge.

Vous pouvez publier vos lignes dans un fichier (Tableau Prep Builder uniquement), une source de données publiée ou une base de données. Des restrictions ou des exigences en matière de données s’appliquent à certaines bases de données. Pour plus d’informations sur les restrictions et les exigences des bases de données, consultez [Enregistrer les données de sortie de flux dans des bases de données externes](https://help.tableau.com/current/prep/fr-fr/prep_save_share.htm#save-flow-output-data--to-external-databases).

Par défaut, les sorties vers des extraits locaux ou .hyper publiés sont définies sur Ajouter à la table. Les sorties vers des types de fichiers .csv sont définies sur Créer la table.

1. Dans le volet Flux, sélectionnez l’étape de sortie que vous souhaitez configurer pour l’actualisation incrémentielle.
2. Dans le volet Sortie, dans la section Options d’écriture, consultez l’option d’écriture par défaut et apportez des modifications si nécessaire.
    
    - Créer une table : cette option crée une nouvelle table ou remplace la table existante par la nouvelle sortie.
    - Ajouter à la table : cette option ajoute les nouvelles données à votre table existante. Si la table n’existe pas déjà, une nouvelle table est créée lors de la première exécution du flux et les exécutions suivantes ajoutent les nouvelles lignes à cette table. Non disponible pour les types de sortie .csv. Pour plus d’informations sur les combinaisons d’actualisations prises en charge, consultez [Options d’actualisation de flux](#refresh-options).
    - Remplacer les données (Tableau Prep Builder depuis la version 2020.3.1 et versions ultérieures, et sur le Web) : cette option est disponible lorsque vous souhaitez écrire votre sortie en la réintégrant dans une table existante d’une base de données. Cette option remplace les données de la table de base de données par les données de flux, mais conserve la structure du schéma de la table.
    
    ![Enregistrer la sortie dans le menu avec sélection de l’option Ajouter à la table. ](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incremental_output4.png)

## Exécuter votre flux

Vous pouvez exécuter des flux individuels à l’aide d’une actualisation incrémentielle dans Tableau Prep Builder, sur le Web ou depuis la ligne de commande. Pour plus d’informations sur l’exécution de votre flux à partir de la ligne de commande, voir [Exécuter le flux avec l’actualisation incrémentielle activée](https://help.tableau.com/current/prep/fr-fr/prep_run_commandline.htm#incremental-refresh).

Si vous avez Data Management avec Tableau Prep Conductor activé, vous pouvez exécuter votre flux à l’aide d’une actualisation incrémentielle en définissant une programmation dans Tableau Server ou Tableau Cloud.

**Remarque** : dans la version précédente, les options d’écriture sont définies dans Tableau Prep Builder et ne peuvent pas être modifiées lors de l’exécution de votre flux dans Tableau Server ou Tableau Cloud. Depuis Tableau Server et Tableau Cloud version 2020.4, vous pouvez modifier le flux directement dans le Web. Pour plus d’informations sur l’utilisation de Tableau Prep sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) dans l’aide de Tableau Server.

Avant de pouvoir exécuter votre flux à l’aide d’une actualisation incrémentielle, vous devrez d’abord exécuter une actualisation complète pour créer la source de données de sortie dans votre emplacement de sortie. Les flux ultérieurs peuvent ensuite utiliser le processus d’actualisation incrémentielle, puis récupérer et traiter uniquement les nouvelles lignes à moins qu’il ne manque des données de configuration de l’actualisation incrémentielle ou que la sortie existante ne soit supprimée.

Pour exécuter une actualisation complète, sélectionnez Actualisation complète dans le bouton déroulant du menu supérieur ou du volet Sortie, ou cliquez sur le bouton Exécuter un flux sur le flux.

- Pour exécuter le flux dans Tableau Prep à l’aide d’une actualisation incrémentielle, sélectionnez Actualisation incrémentielle dans l’un des emplacements suivants :
    - Dans le menu supérieur, cliquez sur l’option déroulante du bouton Exécuter.
        
        ![Une fenêtre qui vous permet de choisir entre une actualisation complète ou incrémentielle, avec mise en surbrillance de l’actualisation incrémentielle.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incremental_run_menu.png)
    - Dans le volet Sortie, cliquez sur l’option déroulante de l’option Exécuter le flux.
        
        ![Une boîte de dialogue présentant les options « Actualisation complète » et « Actualisation incrémentielle » pour l’exécution d’un flux de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incremental_run_button.png)
    - Dans le volet Flux, cliquez sur l’option déroulante du bouton Exécuter à côté de l’étape Sortie.
        
        ![Une boîte de dialogue avec des options pour créer une table à l’aide d’une actualisation complète ou incrémentielle.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incremental_run_menu_flow.png)
    
    Si une entrée pour laquelle vous avez activé l’actualisation incrémentielle est associée à plusieurs sorties, ces sorties doivent être exécutées ensemble et doivent utiliser le même type d’actualisation. Lorsque vous exécutez votre actualisation dans Tableau Prep, une boîte de dialogue s’affiche pour vous indiquer que vous devez exécuter les deux sorties ensemble.
    
    ![Boîte de dialogue Exécuter le flux (actualisation incrémentielle) avec une table contenant la sortie et le type d’actualisation et le bouton Exécuter le flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incremental_warning1.png)