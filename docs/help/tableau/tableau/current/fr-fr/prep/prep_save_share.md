---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c30d1e87a30f894074235128b14a29e6d66d0ef071685959c41de8eab22519c4
title: Enregistrer et partager votre travail Tableau Prep
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc7d26ae2f7c02936f234c38eccedd8dafd3bd0c551250288d20c7922ba895eb
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Passer au contenu principal](#main-content)

# Enregistrer et partager votre travail

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

À tout moment de votre flux, vous pouvez enregistrer manuellement votre travail, ou confier cette tâche automatique à Tableau lors de la création ou de la modification de flux sur le Web.Il y a quelques différences lorsque vous travaillez avec des flux sur le Web.

Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><th>Tableau Prep Builder</th><th>Tableau Prep sur le Web</th></tr><tr><td><ul><li>Affichez un aperçu des données de votre flux dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</li><li>Incluez des connexions de fichiers directes dans votre entrée de flux ou compressez vos fichiers et publiez le flux compressé sur votre serveur.</li><li>Envoyez votre flux vers un fichier, une source de données publiée ou une base de données.</li></ul></td><td><ul><li>Créez et modifiez les flux publiés sur le Web.</li><li>Chargez des fichiers pour vos entrées de flux et connectez-vous à diverses sources de données.</li><li>Envoyez votre flux vers une source de données publiée ou vers une base de données.</li></ul></td></tr></tbody></table>

Pour garder les données à jour, vous pouvez exécuter manuellement des flux individuels depuis Tableau Prep Builder ou à la ligne de commande.Vous pouvez également exécuter des flux publiés sur Tableau Server ou Tableau Cloud manuellement ou de manière programmée.Pour plus d’informations sur l’exécution de flux, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#run_flows).

## Enregistrer un flux

Dans Tableau Prep Builder, vous pouvez enregistrer manuellement votre flux pour sauvegarder votre travail avant d’effectuer toute opération supplémentaire.Votre flux est enregistré au format de fichier de flux Tableau Prep (.tfl).

Vous pouvez également compresser vos fichiers locaux (Excel, fichiers texte et extraits Tableau) avec votre flux pour les partager avec d’autres, de la même manière que vous compressez un classeur pour le partager dans Tableau Desktop.Seuls les fichiers locaux peuvent être compressés avec un flux.Les données issues des connexions à des bases de données, par exemple, ne sont pas incluses.

En mode de création Web, les fichiers locaux sont automatiquement compressés avec notre flux.Les connexions de fichiers directs ne sont pas encore prises en charge.

Les paramètres de performances du flux (tels que l’optimisation des requêtes et les règles de classement configurées dans la boîte de dialogue Paramètres de performances) sont enregistrés dans le fichier de définition du flux (.tfl / .tflx).Pour plus d’informations sur ce paramètre, consultez [Optimisation des performances des flux](https://help.tableau.com/current/prep/fr-fr/prep_optimize_performance.htm).

Lorsque vous enregistrez un flux compressé, ce flux est enregistré en tant que fichier de flux compressé Tableau (.tflx).

- Pour enregistrer votre flux manuellement, dans le menu supérieur, sélectionnez Fichier > Enregistrer.
- Dans Tableau Prep Builder, pour compresser vos fichiers de données avec votre flux, dans le menu supérieur, effectuez l’une des opérations suivantes :
    - Sélectionnez Fichier > Exporter le flux compressé
    - Sélectionnez Fichier > Enregistrer sous.Ensuite, dans la boîte de dialogue Enregistrer sous, sélectionnez Fichiers de flux compressés Tableau dans le menu déroulant Type de fichier.

### Enregistrer automatiquement vos flux sur le Web

Si vous créez ou modifiez des flux sur le Web, lorsque vous modifiez le flux (connexion à une source de données, ajout d’une étape, etc.), votre travail est automatiquement enregistré toutes les quelques secondes sous forme de brouillon pour vous éviter de perdre votre travail.

Vous ne pouvez enregistrer les flux que sur le serveur auquel vous êtes actuellement connecté.Vous ne pouvez pas créer un brouillon de flux sur un serveur et tenter de l’enregistrer ou de le publier sur un autre serveur.Si vous souhaitez publier le flux sur un autre projet sur le serveur, utilisez l’option de menu Fichier > Publier en tant que, puis sélectionnez votre projet dans la boîte de dialogue.

Tant que vous n’avez pas publié les brouillons de flux et que vous ne les avez pas rendus accessibles à des personnes autorisées à accéder au projet sur votre serveur, vous seul pouvez les consulter.Les flux présentant un statut de brouillon sont marqués avec un badge Brouillon afin que vous puissiez facilement retrouver vos flux en cours.Si le flux n’a jamais été publié, un badge Jamais publié s’affiche à côté du badge Brouillon.

![Une table des flux par nom et statut, tel que Brouillon ou Jamais publié.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_save_drafts.png)

Une fois qu’un flux est publié et que vous modifiez et republiez le flux, une nouvelle version est créée.Vous pouvez voir une liste des versions du flux dans la boîte de dialogue Historique des révisions.À partir de la page Explorer, cliquez sur le menu ![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png)**Actions** et sélectionnez Historique des révisions.

Pour plus d’informations sur la gestion de l’historique des révisions, consultez [Utiliser des révisions de contenu](https://help.tableau.com/current/pro/desktop/fr-fr/qs_revision_history.htm) dans l’Aide de Tableau Desktop.

**Remarque** : la fonction d’enregistrement automatique est activée par défaut.Les administrateurs ont la possibilité de désactiver la fonction d’enregistrement automatique sur un site, mais ce n’est pas recommandé.Pour désactiver l’enregistrement automatique, utilisez la méthode d’API REST Tableau Server « Mise à jour de site » et définissez l’attribut `flowAutoSaveEnabled` sur « false ».Pour plus d’informations, voir [Méthodes du site de l’API REST Tableau Server : Mettre à jour le site](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_sites.htm#update_site).

### Récupération automatique de fichiers

Par défaut, Tableau Prep Builder enregistre automatiquement un brouillon de tout flux ouvert en cas de blocage ou de panne de l’application.Les brouillons de flux sont enregistrés dans votre dossier Flux récupérés sur Mon dossier Tableau Prep.La prochaine fois que vous ouvrez l’application, une boîte de dialogue affiche la liste des flux récupérés que vous pouvez sélectionner.Vous pouvez ouvrir un flux récupéré et reprendre là où vous vous étiez arrêté, ou supprimer le fichier de flux récupéré si vous n’en avez pas besoin.

**Remarque** : si vous avez récupéré des flux dans votre dossier Flux récupérés, cette boîte de dialogue s’affiche chaque fois que vous ouvrez l’application jusqu’à ce que ce dossier soit vide.

![La boîte de dialogue de récupération de fichier affichant un seul fichier récupéré nommé « Hypermarché », dernière modification le 7 août 2020.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filerecovery.png)

Si vous ne souhaitez pas activer cette fonctionnalité, en tant qu’administrateur, vous pouvez la désactiver pendant ou après l’installation.Pour plus d’informations sur la désactivation de cette fonctionnalité, consultez [Désactiver la récupération de fichiers](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) dans le guide de déploiement de Tableau Desktop et Tableau Prep.

### Récupérer les flux supprimés

_Pris en charge dans la création Web Tableau Prep dans Tableau Cloud et Tableau Server à partir de la version 2025.3._

Dans la création Web, vous pouvez récupérer des flux précédemment supprimés à partir de la corbeille.Si la corbeille est activée, au lieu d’être supprimés définitivement, les flux sont temporairement déplacés vers la corbeille où vous pouvez les récupérer ou les supprimer définitivement.Les flux à l’état de brouillon continuent d’être supprimés définitivement.Pour plus d’informations sur la corbeille, consultez [Corbeille](https://help.tableau.com/current/online/fr-fr/recycle_bin.htm).

**Remarque** : cette fonctionnalité n’est pas disponible dans Tableau Prep Builder.

Les conditions suivantes sont requises pour utiliser cette fonctionnalité :

- **Autorisations** : vous devez avoir le rôle Administrateur de site, Administrateur de serveur, Creator ou Explorer (peut publier).
- **Paramètre du site :** la corbeille est activée pour votre site.
- **Statut du flux** : le flux doit être publié.

La durée de stockage des flux dans la corbeille est définie par votre administrateur.

#### Récupérer un flux

1. Depuis la page d’accueil, développez le volet latéral, puis sélectionnez Corbeille.
2. Dans la page Corbeille, sélectionnez Flux dans le menu déroulant Type de contenu .
    
    ![Page Corbeille, options de menu déroulant affichant les flux sélectionnés.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_recycle_bin_content_type.png)
3. Sélectionnez le menu Plus d’actions du flux que vous souhaitez restaurer, puis sélectionnez Restaurer.
    
    ![Page Corbeille affichant le menu Plus d’actions du flux pour restaurer un flux supprimé.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_recycle_bin_restore_menu.png)
4. Sélectionnez un projet comme emplacement de restauration.
    
    ![Boîte de dialogue Restaurer dans laquelle vous sélectionnez un projet vers lequel restaurer le flux supprimé depuis la corbeille.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_recycle_bin_restore_dialog.png)
5. Sélectionnez Restaurer.

## Affichage de la sortie du flux dans Tableau Desktop

**Remarque** : cette option n’est pas disponible sur le Web.

Lorsque vous nettoyez vos données, il arrive que vous souhaitiez vérifier l’avancement de l’opération en la consultant dans Tableau Desktop.Lorsque votre flux s’ouvre dans Tableau Desktop, Tableau Prep Builder crée un fichier Tableau .hyper permanent et un fichier de source de données Tableau (.tds).Les fichiers sont enregistrés dans votre référentiel Tableau dans le fichier Sources de données afin que vous puissiez expérimenter avec vos données à tout moment.

Lorsque vous ouvrez le flux dans Tableau Desktop, vous pouvez voir l’échantillon de données avec lequel vous travaillez dans votre flux et les opérations qui s’y appliquent, jusqu’à l’étape que vous avez sélectionnée.

**Remarque** : bien que vous puissiez expérimenter avec vos données, Tableau ne vous présente qu’un échantillon de vos données et vous ne pouvez pas enregistrer le classeur en tant que classeur complet (.twbx).Lorsque vous êtes prêt à travailler avec vos données dans Tableau, créez une étape de sortie dans votre flux et enregistrez la sortie dans un fichier ou en tant que source de données publiée, puis connectez-vous à la source de données complète dans Tableau.

Pour afficher votre échantillon de données dans Tableau Desktop, procédez comme suit :

1. Faites un clic droit sur l’étape où vous souhaitez afficher vos données et sélectionnez Aperçu dans Tableau Desktop depuis le menu contextuel.
    
    ![Un diagramme de flux de données avec l’option Aperçu dans Tableau Desktop sélectionnée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_preview_in_desktop.png)
2. Tableau Desktop s’ouvre dans l’onglet Feuille.

## Créer des fichiers d’extrait de données et des sources de données publiées

Pour créer une sortie de flux, exécutez votre flux.Lorsque vous exécutez votre flux, vos modifications sont appliquées à l’intégralité de l’ensemble de données.L’exécution du flux entraîne la création d’un fichier de source de données Tableau (.tds) et d’un extrait (.hyper).

**Remarque** : les flux qui incluent des données spatiales ne peuvent être générés que vers des fichiers .hyper ou en tant que source de données publiée.Les autres types de sortie ne sont pas pris en charge actuellement.Pour plus d’informations sur l’utilisation des données spatiales, consultez [Créer des calculs et des jointures de données spatiales](https://help.tableau.com/current/prep/fr-fr/prep_spatial_calculations_and_joins.htm).

#### Tableau Prep Builder

Vous pouvez créer un fichier d’extrait depuis votre sortie de flux pour l’utiliser dans Tableau Desktop ou partager vos données avec des tiers.Créez un fichier d’extrait aux formats suivants :

- Extrait Hyper (.hyper): il s’agit du type de fichier d’extrait Tableau le plus récent.
- Valeurs séparées par des virgules (.csv) : enregistrez l’extrait dans un fichier .csv pour partager vos données avec des tiers.Le codage du fichier CSV exporté sera UTF-8 avec BOM.
- Microsoft Excel (.xlsx) : feuille de calcul Microsoft Excel.

#### Tableau Prep Builder et sur le Web

Publiez la sortie de votre flux en tant que source de données publiée ou sortie dans une base de données.

- Enregistrez la sortie de votre flux en tant que source de données sur Tableau Server ou Tableau Cloud pour partager vos données et fournir un accès centralisé aux données que vous avez nettoyées, mises en forme et combinées.
- Enregistrez votre sortie de flux dans une base de données pour créer, remplacer ou compléter les données de la table avec vos données de flux nettoyées et préparées.Pour plus d’informations, voir [Enregistrer les données de sortie de flux dans des bases de données externes](#write_to_DB).

Utilisez l’actualisation incrémentielle lors de l’exécution de votre flux pour gagner du temps et des ressources en actualisant uniquement les nouvelles données au lieu de votre ensemble de données complet.Pour plus d’informations sur la configuration et l’exécution de votre flux à l’aide d’une actualisation incrémentielle, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).

Si vous avez activé les paramètres de performances de flux (tels que les règles d’optimisation des requêtes et de classement configurées dans la boîte de dialogue Paramètres de performances), lors de la publication de flux sur Tableau Server pour des exécutions de flux planifiées, les paramètres de performances de requêtes enregistrés régiront l’exécution par lots sur le moteur backgrounder, tout comme ils le font lors de la création interactive dans Tableau Prep Builder.Pour plus d’informations, consultez [Optimisation des performances des flux](https://help.tableau.com/current/prep/fr-fr/prep_optimize_performance.htm).

**Remarque** : pour que vous puissiez publier votre sortie Tableau Prep Builder sur Tableau Server, l’API REST de Tableau Server doit être activée.Pour plus d’informations, consultez [Rest API Requirements](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_requ.htm) (Configuration requise pour l’API Rest) dans l’aide de l’API Rest Tableau.Pour publier sur un serveur qui utilise des certificats de cryptage SSL (Secure Socket Layer), des étapes de configuration supplémentaires sont nécessaires sur l’ordinateur exécutant Tableau Prep Builder.Pour plus d’informations, consultez [Avant l’installation](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_intro.htm) dans le Guide de déploiement de Tableau Desktop et de Tableau Prep Builder.

#### Inclure des paramètres dans votre sortie de flux

_Pris en charge dans Tableau Prep Builder et sur le Web à partir de la version 2021.4_

Incluez des valeurs de paramètre dans les noms de fichier de sortie de votre flux, les chemins d’accès, les noms de table ou les scripts SQL personnalisés (version 2022.1.1 et versions ultérieures) pour exécuter facilement vos flux pour différents ensembles de données.Pour plus d’informations, consultez [Créer et utiliser des paramètres dans les flux](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm).

### Créer un extrait dans un fichier

**Remarque** : cette option de sortie n’est pas disponible lors de la création ou de la modification de flux sur le Web.

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
    
    Si vous avez exécuté le flux précédemment, cliquez sur le bouton Exécuter le flux ![Le bouton Exécuter le flux est représenté par une flèche orientée vers la droite.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_run_flow.png) dans l’étape Sortie.Cela exécute le flux et met à jour votre sortie.
    
    Le volet Sortie s’ouvre et affiche un instantané de vos données.
    
    ![Volet de sortie de Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_outputpane.png)
2. Dans le volet gauche, sélectionnez Fichier dans la liste déroulante Enregistrer la sortie sur.Dans les versions précédentes, sélectionnez Enregistrer dans le fichier.
3. Cliquez sur le bouton Parcourir, puis dans la boîte de dialogue Enregistrer l’extrait sous, entrez un nom pour le fichier et cliquez sur Accepter.
4. Dans le champ Type de sortie, sélectionnez l’un des types de sortie suivants :
    - Extrait (. hyper)
    - Valeurs séparées par des virgules (.csv)
    
    **Remarque** : à partir de la version 2026.3, lors de la sortie vers un fichier CSV, vous pouvez inclure un séparateur de champs (comme une virgule, une barre verticale ou une barre verticale discontinue).Si vous utilisez cette sortie comme entrée pour un autre flux, Tableau Prep détectera automatiquement le séparateur de champs lors de l’ingestion de la source de données.
5. (Tableau Prep Builder et versions ultérieures) Dans la section Options d’écriture, affichez l’option d’écriture par défaut pour écrire les nouvelles données sur vos fichiers et apporter des modifications si nécessaire.Pour plus d’informations, consultez [Configurer les options d’écriture](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Créer une table : cette option crée une nouvelle table ou remplace la table existante par la nouvelle sortie.
    - Ajouter à la table : cette option ajoute les nouvelles données à votre table existante.Si la table n’existe pas déjà, une nouvelle table est créée et les exécutions suivantes ajoutent de nouvelles lignes à cette table.
        
        **Remarque** : l’option Ajouter à la table n’est pas prise en charge pour les types de sortie .csv.Pour plus d’informations sur les combinaisons d’actualisations prises en charge, consultez [Options d’actualisation de flux](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm#refresh-options).
6. Cliquez sur Exécuter le flux pour exécuter le flux et générer le fichier d’extrait.

### Créer un extrait dans une feuille de calcul Microsoft Excel

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.1.2.Cette option de sortie n’est pas disponible lors de la création ou de la modification de flux sur le Web, ni lors de la création de sorties pour des flux incluant des données spatiales._

Lorsque vous extrayez des données de flux vers une feuille de calcul Microsoft Excel, vous pouvez créer une nouvelle feuille de calcul ou bien ajouter ou remplacer des données dans une feuille de calcul existante.Les conditions suivantes s’appliquent :

- Seuls les fichiers au format .xlsx Microsoft Excel sont pris en charge.
- Les lignes de feuille de calcul commencent à la cellule A1.
- Lors de l’ajout ou du remplacement de données, la première ligne est présupposée être un en-tête.
- Les noms d’en-tête sont ajoutés lors de la création d’une nouvelle feuille de calcul, mais pas lors de l’ajout de données à une feuille de calcul existante.
- Les éventuels formats ou formules dans les feuilles de calcul existantes ne sont pas appliqués à la sortie de flux.
- L’écriture sur des tables ou des plages nommées n’est pas prise en charge actuellement.
- L’actualisation incrémentielle n’est pas prise en charge actuellement.

**Données de flux de sortie vers un fichier de feuille de calcul Microsoft Excel**

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
    
    Si vous avez exécuté le flux précédemment, cliquez sur le bouton Exécuter le flux ![Le bouton Exécuter le flux est représenté par une flèche orientée vers la droite.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_run_flow.png) dans l’étape Sortie.Cela exécute le flux et met à jour votre sortie.
    
    Le volet Sortie s’ouvre et affiche un instantané de vos données.
    
    ![Données de flux de sortie vers un fichier de feuille de calcul Microsoft Excel](/tableau/current/fr-fr/prep/fr-fr/Img/prep_write_to_excel3.png)
2. Dans le volet gauche, sélectionnez Fichier dans la liste déroulante Enregistrer la sortie sur.
3. Cliquez sur le bouton Parcourir, puis dans la boîte de dialogue Enregistrer l’extrait, entrez un nom pour le fichier et cliquez sur Accepter.
4. Dans le champ Type de sortie, sélectionnez Microsoft Excel (.xlsx).
    
    ![Données de flux de sortie vers un fichier de feuille de calcul Microsoft Excel](/tableau/current/fr-fr/prep/fr-fr/Img/prep_write_to_excel4.png)
5. Dans le champ Feuille de calcul, sélectionnez la feuille de calcul sur laquelle vous souhaitez écrire vos résultats, ou entrez un nouveau nom dans le champ à la place, puis cliquez sur Créer une nouvelle table.
6. Dans la boîte de dialogue Options d’écriture, sélectionnez l’une des options suivantes :
    - Créer une table : crée ou recrée (si le fichier existe déjà) la feuille de calcul avec vos données de flux.
    - Ajouter à la table : ajoute de nouvelles lignes à une feuille de calcul existante.Si la feuille de calcul n’existe pas, une feuille est créée et les flux ultérieurs ajoutent des lignes à cette feuille de calcul.
    - Remplacer les données : remplace toutes les données existantes à l’exception de la première ligne d’une feuille de calcul existante par les données de flux.
        
        Une comparaison de champ vous montre les champs de votre flux qui correspondent aux champs de votre table, si celle-ci existe déjà.Si la feuille de calcul est nouvelle, une correspondance élément par élément s’affiche.Tous les champs qui n’ont pas de correspondance sont ignorés.
        
        ![Données de flux de sortie vers un fichier de feuille de calcul Microsoft Excel](/tableau/current/fr-fr/prep/fr-fr/Img/prep_write_to_Excel2.png)
7. Cliquez sur Exécuter maintenant pour exécuter le flux et générer le fichier d’extrait Microsoft Excel.

### Créer une source de données publiée

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
    
    **Remarque** : Tableau Prep Builder actualise les sources de données précédemment publiées et gère les modélisations de données (par exemple, les champs calculés, le formatage des nombres, et ainsi de suite) qui pourraient être incluses dans la source de données.Si la source de données ne peut pas être actualisée, la source de données, y compris la modélisation des données, sera remplacée à la place.
2. Le volet Sortie s’ouvre et affiche un instantané de vos données.
    
    ![Le champ Enregistrer la sortie sur est défini sur Source de données publiée.Une table de données s’affiche.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_publishasdatasource2.png)
3. Dans la liste déroulante Enregistrer la sortie dans, sélectionnez Source de données publiée (Publier en tant que source de données dans les versions antérieures).Renseignez les champs suivants :
    - Serveur (Tableau Prep Builder uniquement) : sélectionnez le serveur où vous souhaitez publier la source de données et l’extrait de données.Si vous n’êtes pas connecté à un serveur, vous serez invité à vous connecter.
        
        **Remarque** : depuis Tableau Prep Builder version 2020.1.4, une fois que vous vous êtes connecté à votre serveur, Tableau Prep Builder mémorise le nom et les informations d’identification de votre serveur lorsque vous fermez l’application.La prochaine fois que vous ouvrez l’application, vous êtes déjà connecté à votre serveur.
        
        Sur un Mac, vous pouvez être invité à donner accès à votre trousseau Mac afin que Tableau Prep Builder puisse utiliser les certificats SSL en toute sécurité pour se connecter à votre environnement Tableau Server ou Tableau Cloud.
        
        Si vous effectuez une sortie vers Tableau Cloud, incluez le pod sur lequel votre site est hébergé dans « serverUrl »,par exemple, « https://eu-west-1a.online.tableau.com », et non « https://online.tableau.com ».
    - Projet : sélectionnez le projet où vous souhaitez charger la source de données et l’extrait.
    - Nom : entrez un nom de fichier.
    - Description : entrez une description pour la source de données.
4. (Tableau Prep Builder et versions ultérieures) Dans la section Options d’écriture, affichez l’option d’écriture par défaut pour écrire les nouvelles données sur vos fichiers et apporter des modifications si nécessaire.Pour plus d’informations, consultez [Configurer les options d’écriture](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm#flow-writeoptions).
    - Créer une table : cette option crée une nouvelle table ou remplace la table existante par la nouvelle sortie.
    - Ajouter à la table : cette option ajoute les nouvelles données à votre table existante.Si la table n’existe pas déjà, une nouvelle table est créée et les exécutions suivantes ajoutent de nouvelles lignes à cette table.
5. Cliquez sur Exécuter le flux pour exécuter le flux et publier la source de données.

## Enregistrer les données de sortie de flux dans des bases de données externes

_Cette option de sortie n’est pas disponible lors de la création ou de la modification de flux incluant des données spatiales._

> [!IMPORTANT]
> 
> cette fonctionnalité vous permet de supprimer et de remplacer définitivement des données dans une base de données externe.Assurez-vous de disposer d’autorisations en écriture sur la base de données.  
> Pour éviter la perte de données, vous pouvez utiliser l’option SQL personnalisé pour faire une copie des données de votre table et l’exécuter avant d’écrire les données de flux sur la table.

Vous pouvez vous connecter aux données depuis n’importe lequel des connecteurs pris en charge par Tableau Prep Builder ou le Web, et envoyer des données à une base de données externe.Vous pouvez ainsi ajouter ou mettre à jour les données dans votre base de données avec des données nettoyées et préparées à partir de votre flux chaque fois que le flux est exécuté.Cette fonctionnalité est disponible à la fois pour les actualisations incrémentielles et les actualisations complètes, sauf mention contraire.Pour plus d’informations sur la configuration d’une actualisation incrémentielle, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).

Lorsque vous enregistrez votre sortie de flux dans une base de données externe, Tableau Prep effectue les opérations suivantes :

1. Génère les lignes et exécute toutes les commandes SQL sur la base de données.
2. Écrit les données dans une table temporaire (ou zone de transit en cas de sortie sur Snowflake) dans la base de données de sortie.
3. Si l’opération réussit, les données sont déplacées de la table temporaire (ou de votre zone de transit pour Snowflake) dans la table de destination.
4. Exécute toutes les commandes SQL que vous souhaitez exécuter après avoir écrit les données sur la base de données.

Si le script SQL échoue, le flux échoue.Toutefois, vos données seront toujours chargées dans vos tables de base de données.Vous pouvez essayer de réexécuter le flux ou d’exécuter manuellement votre script SQL sur votre base de données pour l’appliquer.

### Options de sortie

Vous pouvez sélectionner les options suivantes lors de l’écriture de données sur une base de données.Si la table n’existe pas déjà, elle est créée lors de la première exécution du flux.

- Ajouter à la table : cette option ajoute des données à une table existante.Si la table n’existe pas, la table est créée lors de l’exécution initiale du flux et des données sont ajoutées à cette table à chaque exécution ultérieure du flux.
- Créer une table : cette option crée une nouvelle table avec les données de votre flux.Si la table existe déjà, la table et toute structure de données ou de propriétés existante définie pour la table sont supprimées et remplacées par une nouvelle table qui utilise la structure de données du flux.Tous les champs existant dans le flux sont ajoutés à la nouvelle table de base de données.
- Remplacer les données : cette option supprime les données de votre table existante et les remplace par les données de votre flux, mais conserve la structure et les propriétés de la table de base de données.Si la table n’existe pas, la table est créée lors de l’exécution initiale du flux et les données de table sont remplacées lors de chaque exécution ultérieure du flux.

### Options supplémentaires

En plus des options d’écriture, vous pouvez également inclure des scripts SQL personnalisés ou ajouter une nouvelle table à votre base de données.

- **Scripts SQL personnalisés** : entrez votre SQL personnalisé et sélectionnez si vous souhaitez exécuter votre script avant, après ou à la fois avant et après l’écriture des données dans les tables de la base de données.Vous pouvez utiliser ces scripts pour créer une copie de votre table de base de données avant que les données de flux ne soient écrites dans la table, ajouter un index, ajouter d’autres propriétés de table, etc.
    
    **Remarque** : depuis la version 2022.1.1, vous pouvez également insérer des paramètres dans vos scripts SQL.Pour plus d’informations, consultez [Appliquer des paramètres utilisateur aux étapes de sortie](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm#output_parameters).
- **Ajouter une nouvelle table** : ajoutez une nouvelle table portant un nom unique à la base de données au lieu d’en sélectionner une dans la liste de table existante.Si vous souhaitez appliquer un schéma autre que le schéma par défaut (Microsoft SQL Server et PostgreSQL), vous pouvez le spécifier à l’aide de la syntaxe `[schema name].[table name]`.

### Bases de données prises en charge et exigences relatives aux bases de données

Tableau Prep prend en charge l’écriture de données de flux sur des tables dans un certain nombre de bases de données.Les flux qui s’exécutent de manière programmée dans Tableau Cloud ne peuvent écrire sur ces bases de données que s’ils sont hébergés dans le Cloud.

Si vous vous connectez à des sources de données sur site, à compter de la version 2025.1, vous pouvez utiliser un client Tableau Bridge pour vous connecter et actualiser vos données dans Tableau Cloud.Vous aurez besoin d’un client Tableau Bridge configuré dans un pool de clients Bridge, en ajoutant le domaine à la Liste d’autorisations de réseau privé.Dans Tableau Prep Builder et sur le Web, lorsque vous vous connectez à votre source de données, assurez-vous que l’URL du serveur correspond au domaine du pool Bridge.Pour plus d’informations, consultez « Bases de données » dans la section Tableau Cloud dans [Publier un flux depuis Tableau Prep Builder](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Des restrictions ou des exigences en matière de données s’appliquent à certaines bases de données.Tableau Prep peut également imposer certaines limites afin de conserver des performances maximales lors de l’écriture de données sur les bases de données prises en charge.Le tableau suivant répertorie les bases de données où vous pouvez enregistrer vos données de flux et toutes les restrictions ou exigences relatives aux bases de données.Les données qui ne répondent pas à ces exigences peuvent générer des erreurs lors de l’exécution du flux.

**Remarque** : il n’est pas encore possible de fixer des limites de caractères pour vos champs.Par contre, vous pouvez créer, dans votre base de données, des tables qui incluent des contraintes de limite de caractères, puis utiliser l’option Remplacer les données pour remplacer vos données tout en conservant la structure de la table dans votre base de données.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Base de données</th><th>Exigences ou restrictions</th></tr><tr><td>Amazon Redshift</td><td><ul><li>Les séquences de classement ne sont pas prises en charge.Consultez la documentation d’<a href="https://docs.aws.amazon.com/fr_fr/redshift/index.html" target="_blank">Amazon Redshift</a> pour plus d’informations.</li><li>Les noms de champ sont convertis entièrement en minuscules.</li><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr><tr><td>Amazon&nbsp;S3 (sortie uniquement)</td><td>Consultez <a href="#AmazonS3" class="xref">Enregistrer les données de sortie de flux dans Amazon S3</a></td></tr><tr><td>Databricks</td><td><ul><li><p>Tableau Prep Builder ou Tableau Server nécessite le pilote Databricks ODBC version 2.8.2 ou ultérieure.Les pilotes requis sont automatiquement déployés dans les environnements Tableau Cloud.</p></li><li><p>Pris en charge dans Tableau Cloud ou lors de la publication sur Tableau Cloud (à partir de la version 2025.3).</p></li><li><p>Le nom de la table ne peut pas dépasser 255 caractères ni inclure l’un des caractères suivants&nbsp;:</p><ul><li><p>Point (.)</p></li><li><p>Espace ( )</p></li><li><p>Barre oblique (/)</p></li><li><p>Tous les caractères de contrôle ASCII (hexadécimal 00-1F)</p></li><li><p>Le caractère DELETE (hexagone 7F)</p></li><li><p>point-virgule (;)</p></li></ul></li><li><p>Prend uniquement en charge les options d’écriture <span class="uicontrol">Créer</span> et <span class="uicontrol">Remplacer</span> uniquement.L’option <span class="uicontrol">Ajouter</span> n’est actuellement pas prise en charge.</p></li><li><p>Prend uniquement en charge l’actualisation <span class="uicontrol">complète</span>.L’actualisation incrémentielle n’est pas prise en charge.</p></li></ul></td></tr><tr><td>Google BigQuery</td><td><ul><li><p>Tableau peut écrire jusqu’à 2&nbsp;Go en sortie dans la table.</p></li></ul></td></tr><tr><td>Microsoft SQL Server</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 3072 caractères.Les valeurs plus longues sont tronquées.</li><li>(Version&nbsp;: 2022.3.1 et versions ultérieures) Les sorties de flux publiées sur Tableau Server sont autorisées à accéder en écriture à une base de données Microsoft SQL Server à l’aide des informations d’identification Exécuter en tant que.Consultez <code>maestro.output.write_to_mssql_using_runas</code> dans <a href="https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm">Options tsm configuration set</a>.</li></ul></td></tr><tr><td>MySQL</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr><tr><td>Oracle</td><td><ul><li>Les noms de champs et de table ne peuvent pas dépasser 30 caractères.</li><li>Les valeurs de champ de texte peuvent comporter jusqu’à 1000 caractères.Les valeurs plus longues sont tronquées.</li><li>Les caractères spéciaux dans les noms de champ peuvent causer des erreurs.</li></ul></td></tr><tr><td>Pivotal Greenplum Database</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr><tr><td>PostgreSQL</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr><tr><td>SAP HANA</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr><tr><td>Snowflake</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li><li><p>Les options d’entrepôt doivent être définies sur la reprise automatique pour permettre à Tableau Prep d’écrire des données dans l’entrepôt de bases de données.Pour plus d’informations, consultez <a href="https://docs.snowflake.com/fr/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">Suspension et reprise automatique</a> dans la documentation de Snowflake.</p></li></ul></td></tr><tr><td>Teradata</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 1000 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr><tr><td>Vertica</td><td><ul><li>Les valeurs de champ de texte peuvent comporter jusqu’à 8192 caractères.Les valeurs plus longues sont tronquées.</li></ul></td></tr></tbody></table>

### Enregistrer les données de flux dans une base de données

**Remarque** : vous pouvez intégrer vos informations d’identification pour la base de données lors de la publication du flux.Pour plus d’informations sur l’intégration d’informations d’identification, consultez la section **Bases de données** dans [Publier un flux depuis Tableau Prep Builder](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#Publish)

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
2. Dans la liste déroulante Enregistrer la sortie dans, sélectionnez Stockage sur les bases de données et le cloud.
3. Sous l’onglet Paramètres, entrez les informations suivantes :
    - Dans la liste déroulante Connexion, sélectionnez le connecteur de base de données où vous souhaitez écrire votre sortie de flux.Seuls les connecteurs pris en charge s’affichent.Il peut s’agir du même connecteur que celui que vous avez utilisé pour votre entrée de flux ou d’un connecteur différent.Si vous sélectionnez un autre connecteur, vous serez invité à vous connecter.
        
        > [!IMPORTANT]
        > 
        > assurez-vous d’avoir l’autorisation d’écriture sur la base de données que vous sélectionnez.Dans le cas contraire, le flux risque de ne traiter les données que partiellement.
        
        ![Enregistrez les données de flux dans une base de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb1_254.png)
    - Dans la liste déroulante Base de données, sélectionnez la base de données où vous souhaitez enregistrer vos données de sortie de flux.Les schémas ou les bases de données doivent contenir au moins une table pour être visibles dans la liste déroulante.
    - Dans la liste déroulante Table, sélectionnez la table où vous souhaitez enregistrer vos données de sortie de flux.Selon l’Option d’écriture que vous sélectionnez, une nouvelle table sera créée, les données de flux remplaceront toutes les données existantes dans la table, ou les données de flux seront ajoutées à la table existante.
        
        Pour créer une table dans la base de données, entrez plutôt un nom de table unique dans le champ, puis cliquez sur Créer une nouvelle table.Lorsque vous exécutez le flux pour la première fois, quelle que soit l’option d’écriture que vous sélectionnez, la table est créée dans la base de données en utilisant le même schéma que le flux.
        
        ![Boîte de dialogue Enregistrer la sortie sur.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb3.png)
4. Le volet Sortie affiche un instantané de vos données.Une comparaison de champ vous montre les champs de votre flux qui correspondent aux champs de votre table, si la table existe déjà.Si la table est nouvelle, une correspondance élément par élément s’affiche.
    
    ![Enregistrez les données de flux dans une base de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb1.png)
    
    En cas de non-correspondance de champ, une note d’état vous montre toutes les erreurs.
    
    - **Aucune correspondance : le champ est ignoré** : les champs existent dans le flux mais pas dans la base de données.Le champ ne sera pas ajouté à la table de base de données sauf si vous sélectionnez l’option d’écriture Créer une table et effectuez une actualisation complète.Ensuite, les champs de flux sont ajoutés à la table de base de données et utilisent le schéma de sortie de flux.
    - **Aucune correspondance : le champ contiendra des valeurs null** : des champs existent dans la base de données, mais pas dans le flux.Le flux transmet une valeur null à la table de base de données du champ.Si le champ existe dans le flux, mais qu’il n’y a pas de correspondance parce que le nom du champ est différent, vous pouvez accéder à une étape de nettoyage et modifier le nom du champ afin qu’il corresponde au nom du champ de base de données.Pour savoir comment modifier le nom d’un champ, consultez [Appliquer des opérations de nettoyage](https://help.tableau.com/current/prep/fr-fr/prep_clean.htm#clean_list).
    - **Erreur : les types de données de champ ne correspondent pas** : le type de données attribué à un champ dans le flux et la table de base de données sur laquelle vous écrivez votre sortie doit correspondre, sinon le flux échouera.Vous pouvez accéder à une étape de nettoyage et modifier le type de données de champ pour résoudre ce problème.Pour plus d’informations sur la modification des types de données, consultez [Vérifier les types de données affectés à vos données](https://help.tableau.com/current/prep/fr-fr/prep_explore.htm#reviewdatatypes).
5. Sélectionnez une option d’écriture.Vous pouvez sélectionner une option différente pour l’actualisation complète et incrémentielle et l’option est appliquée lorsque vous sélectionnez la méthode d’exécution de votre flux.Pour plus d’informations sur l’exécution de notre flux à l’aide d’une actualisation incrémentielle, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).
    - Ajouter à la table : cette option ajoute des données à une table existante.Si la table n’existe pas, la table est créée lors de l’exécution initiale du flux et des données sont ajoutées à cette table à chaque exécution ultérieure du flux.
    - Créer une table : cette option crée une nouvelle table.S’il existe déjà une table du même nom, la table existante est supprimée et remplacée par la nouvelle table.Toutes les structures ou les propriétés de données existantes définies pour la table sont également supprimées et remplacées par la structure de données du flux.Tous les champs existant dans le flux sont ajoutés à la nouvelle table de base de données.
    - Remplacer les données : cette option supprime les données de votre table existante et les remplace par les données de votre flux, mais conserve la structure et les propriétés de la table de base de données.
6. (facultatif) Cliquez sur l’onglet SQL personnalisé et entrez votre script SQL.Vous pouvez entrer un script à exécuter avant et après l’écriture des données sur la table.
    
    ![Enregistrez la sortie dans la table de base de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb4.png)
7. Cliquez sur Exécuter le flux pour exécuter le flux et écrire vos données dans votre base de données sélectionnée.

## Enregistrer les données de sortie de flux vers des ensembles de données dans CRM Analytics

_Pris en charge dans Tableau Prep Builder et sur le Web à partir de la version 2022.3._

**Remarque** : CRM Analytics a plusieurs exigences et certaines limitations pour l’intégration de données provenant de sources externes.Pour être sûr de pouvoir écrire correctement votre sortie de flux dans CRM Analytics, consultez [Considérations avant d’intégrer des données dans des ensembles de données](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm) dans l’aide de Salesforce.

Nettoyez vos données à l’aide de Tableau Prep et obtenez de meilleurs résultats de prédiction dans CRM Analytics.Connectez-vous simplement aux données de l’un des connecteurs pris en charge par Tableau Prep Builder ou Tableau Prep sur le Web.Ensuite, appliquez des transformations pour nettoyer vos données et exportez vos données de flux directement vers les ensembles de données dans CRM Analytics auxquels vous avez accès.

Les flux qui envoient des données vers CRM Analytics ne peuvent pas être exécutés à l’aide de l’interface de ligne de commande.Vous pouvez exécuter des flux manuellement à l’aide de Tableau Prep Builder ou à l’aide d’un programme sur le Web avec Tableau Prep Conductor.

### Conditions préalables

Pour envoyer des données de flux vers CRM Analytics, vérifiez que vous disposez des licences, accès et autorisations suivants dans Salesforce et Tableau.

#### Exigences Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">exigence</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><b>Autorisations Salesforce</b></td><td class="table--plain"><p>Une licence <span class="uicontrol">CRM Analytics Plus</span> ou <span class="uicontrol"> CRM Analytics Growth</span> doit vous avoir été attribuée.</p><p>La licence <span class="uicontrol">CRM Analytics Plus</span> inclut les ensembles d’autorisations&nbsp;:</p><ul><li><p><span class="uicontrol">CRM Analytics Plus Admin</span>&nbsp;: active toutes les autorisations requises pour administrer la plate-forme CRM Analytics et Einstein Discovery, y compris les autorisations pour créer et gérer des applications et des applications basées sur des modèles CRM Analytics.</p></li><li><p><span class="uicontrol">Utilisateur CRM Analytics Plus</span>&nbsp;: active toutes les autorisations requises pour utiliser la plate-forme CRM Analytics, Einstein Discovery ainsi que les applications et applications modèles CRM Analytics.</p></li></ul><p>La licence <span class="uicontrol">CRM Analytics Growth</span> inclut les ensembles d’autorisations&nbsp;:</p><ul><li><p><span class="uicontrol">CRM Analytics Growth Admin</span>&nbsp;: active toutes les autorisations requises pour administrer la plate-forme CRM Analytics, y compris les autorisations pour créer et gérer des applications et des applications basées sur des modèles CRM Analytics.</p></li><li><p><span class="uicontrol">Utilisateur CRM Analytics Growth</span>&nbsp;: active toutes les autorisations requises pour utiliser la plate-forme CRM Analytics ainsi que les applications et applications modèles CRM Analytics.</p></li></ul><p>Pour plus d’informations, consultez <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm&amp;type=5" target="_blank">En savoir plus sur les licences et les ensembles d’autorisations CRM Analytics</a> et <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm&amp;type=5" target="_blank">Sélectionner et attribuer des ensembles d’uatoirsation utilisateur</a> dans l’aide de Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Paramètres de l’administrateur</b></p></td><td class="table--plain"><p>Les administrateurs Salesforce devront configurer les éléments suivants&nbsp;:</p><ul><li><b>Extensions Tableau Prep&nbsp;:</b> configurer Salesforce pour la <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&amp;type=5" target="_blank">création d’une application cliente externe</a> (recommandé) ou la <a href="https://help.tableau.com/current/server/fr-fr/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">création d’une application connectée</a> (obsolète) pour Tableau Server (paramètres de base).Requis pour Tableau Server uniquement.</li></ul></td></tr></tbody></table>

#### Exigences Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">exigence</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licence et autorisations Tableau Prep</b></p></td><td class="table--plain"><p>Licence Creator.</p><p>En tant que Creator, vous devez vous connecter à votre compte d’org Salesforce et vous authentifier avant de pouvoir sélectionner des applications et des ensembles de données pour générer vos données de flux.</p></td></tr><tr><td class="table--plain"><p><b>Connexion de données OAuth</b></p></td><td class="table--plain"><p>En tant qu’administrateur de serveur, configurez Tableau Server avec un ID client OAuth et un secret sur le connecteur.Cette étape est nécessaire pour exécuter des flux sur Tableau Server.</p><p>Pour plus d’informations consultez <a href="https://help.tableau.com/current/server/fr-fr/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Configurer <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> pour Salesforce.com OAuth</a> dans l’aide de Tableau Server.</p></td></tr></tbody></table>

### Enregistrer les données de flux dans CRM Analytics

Les limites suivantes d’entrées pour CRM Analytics s’appliquent lors de l’enregistrement depuis Tableau Prep Builder sur CRM Analytics.

- Taille maximale du fichier pour les chargements de données externes : 40 Go
- Taille de fichier maximale pour tous les chargements de données externes sur une période glissante de 24 heures : 50 Go

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
2. Dans la liste déroulante Enregistrer la sortie dans, sélectionnez CRM Analytics.
    
    ![Options d’enregistrement de l’ensemble de données, en développant la liste déroulante Connexion.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_output_crma_signin.png)
3. Dans la section Ensemble de données, connectez-vous à Salesforce.
    
    Connectez-vous à Salesforce et cliquez sur Autoriser pour autoriser Tableau à accéder aux applications et aux ensembles de données CRM Analytics ou sélectionnez une connexion Salesforce existante
4. Dans le champ Nom, sélectionnez un nom d’ensemble de données existant.L’ensemble de données existant sera remplacé par la sortie de votre flux.Sinon, saisissez un nouveau nom et cliquez sur Créer un nouvel ensemble de données pour créer un nouvel ensemble de données dans l’application CRM Analytics sélectionnée.
    
    **Remarque** : les noms des ensembles de données ne peuvent pas dépasser 80 caractères.
    
    ![Options d’enregistrement de l’ensemble de données avec « MyDataSet » saisi dans le champ Nom.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_output_crma_dataset.png)
5. Sous le champ Nom, vérifiez que l’application affichée est l’application sur laquelle vous êtes autorisé à écrire.
    
    Pour changer d’application, cliquez sur Parcourir les ensembles de données, puis sélectionnez l’application dans la liste, saisissez le nom de l’ensemble de données dans le champ Nom et cliquez sur Accepter.
    
    ![Boîte de dialogue Sélectionner un ensemble de données affichant une liste d’ensembles de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_output_crma_dataset_app.png)
6. Dans la section Options d’écriture, Actualisation complète et Créer une table sont les seules options prises en charge.
7. Cliquez sur Exécuter le flux pour exécuter le flux et écrire vos données dans l’ensemble de données CRM Analytics.
    
    Si l’exécution de votre flux réussit, vous pouvez vérifier les résultats de sortie dans CRM Analytics à partir de l’onglet Surveiller du Gestionnaire de données.Pour plus d’informations sur cette fonctionnalité, consultez [Surveillance d’un chargement de données externes](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm&type=5) dans l’aide de Salesforce.

## Enregistrer les données de sortie de flux dans Data Cloud

_Pris en charge dans Tableau Prep Builder et sur le Web à partir de la version 2023.3._

Préparez vos données avec Tableau Prep, puis associez-les aux ensembles de données existants dans Data Cloud.Utilisez l’un des connecteurs pris en charge par Tableau Prep Builder ou Tableau Prep sur le Web pour importer vos données, nettoyer et préparer vos données, puis générer vos données de flux directement vers Data Cloud à l’aide de l’API d’ingestion.

### Conditions préalables à l’autorisation

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr><td class="table--plain"><p><b>Licence Salesforce</b></p></td><td class="table--plain"><p>Pour plus d’informations sur les éditions de Data Cloud et les licences complémentaires, consultez <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Éditions et licences Data Cloud standard</a> dans l’aide de Salesforce.</p><p>Consultez également <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Limites et consignes de Data Cloud</a>.</p></td></tr><tr><td class="table--plain"><b>Autorisations pour l’espace de données</b></td><td class="table--plain"><p>Vous devez être affecté à un espace de données ainsi qu’à l’un des ensembles d’autorisations suivants dans Data Cloud :</p><ul><li>Administrateur de Data Cloud client</li><li>Data Cloud pour l’administrateur marketing</li><li>Spécialiste Data Cloud pour le marketing basé sur les données</li></ul><p>Pour plus d’informations, voir <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Gérer les espaces de données</a> et <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Gérer les espaces de données avec d’anciens ensembles d’autorisations</a>.</p></td></tr><tr><td class="table--plain"><p><b>Autorisation d’ingestion vers Data Cloud</b></p></td><td class="table--plain"><p>Vous devez être affecté aux éléments suivants pour accéder aux champs d’ingestion vers Data Cloud&nbsp;:</p><ul><li>Connecteur Data Cloud Salesforce</li></ul><p>Pour plus d’informations, voir <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Activer les autorisations d’objet et de champ</a>.</p></td></tr><tr><td class="table--plain"><b>Profils Salesforce</b></td><td class="table--plain"><p>Activez l’accès au profil pour&nbsp;:</p><ul><li>Autorisations administratives&nbsp;:&nbsp;API activée</li><li>Accès à l’application (application cliente externe ou application connectée)&nbsp;: <i>NameOfApp</i></li></ul></td></tr><tr><td class="table--plain"><b>Licence et autorisations Tableau Prep</b></td><td class="table--plain">Licence Creator.En tant que Creator, vous devez vous connecter à votre compte d’org Salesforce et vous authentifier avant de pouvoir sélectionner des applications et des ensembles de données pour générer vos données de flux.</td></tr></tbody></table>

### Enregistrer les données de flux dans Data Cloud

Si vous utilisez déjà l’API d’ingestion et appelez manuellement les API pour enregistrer des ensembles de données dans Data Cloud, vous pouvez simplifier ce flux de travail à l’aide de Tableau Prep.Les configurations préalables sont les mêmes pour Tableau Prep.

Si c’est la première fois que vous enregistrez des données dans Data Cloud, suivez les exigences de configuration décrites dans [Conditions préalables à la configuration de Data Cloud](#saveDC_setup).

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
2. Dans la liste déroulante Enregistrer la sortie dans, sélectionnez **Salesforce Data Cloud**.

![Un menu déroulant d’options pour enregistrer votre sortie.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDC.png)

4. Dans la section Objet, sélectionnez l’org Salesforce Data Cloud à laquelle vous connecter.
    
    ![Exemple d’enregistrement de sortie sur Salesforce Data Cloud.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDCName.png)
5. Dans le menu Salesforce Data Cloud, cliquez sur Connexion.

Une fenêtre de navigateur s’ouvrira pour _https://login.salesforce.com/_.

![La fenêtre d’authentification Salesforce Data Cloud invite les utilisateurs à se connecter à l’aide d’OAuth.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDC_login.png)

8. Connectez-vous à l’org Data Cloud à l’aide de votre nom d’utilisateur et de votre mot de passe.
9. Dans le formulaire Autoriser l’accès, cliquez sur **Autoriser**.

![Le formulaire Autoriser l’accès s’affiche lors de la connexion à Data Cloud.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDC_allow.png)

11. Dans la section Enregistrer la sortie dans, entrez le Connecteur de l’API Ingestion et le Nom de l’objet.

![Un formulaire pour enregistrer la sortie sur Salesforce Data Cloud.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDC_ingestion.png)

13. Pour trouver le Connecteur de l’API Ingestion et le Nom de l’objet correspondant, procédez comme suit :
    - Connectez-vous à Salesforce Data Cloud et accédez à Configuration de Data Cloud.
        
        ![Le menu Configuration dans une organisation Salesforce affichant l’option de menu Configuration de Data Cloud.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb_DC_setup.png)
    - Dans la zone de recherche rapide, saisissez API Ingestion, puis sélectionnez API Ingestion dans les résultats.
        
        ![Menu de recherche rapide dans la configuration de Data Cloud sur une organisation Salesforce affichant l’option de menu API Ingestion.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - Dans la page API Ingestion, vous verrez les connecteurs disponibles répertoriés sous Nom du connecteur.
        
        ![Page d’ingestion d’API Salesforce Data Cloud affichant la liste des noms des connecteurs de l’API Ingestion.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - Pour trouver le Nom de l’objet correspondant pour le connecteur que vous souhaitez utiliser, sélectionnez un connecteur dans la liste.Dans la page Détails du connecteur sous la section Schéma, vous verrez les objets correspondants répertoriés sous Nom de l’objet.
        
        ![Page Détails du connecteur de l’API Ingestion dans Salesforce Data Cloud, affichant les objets correspondants pour le connecteur.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. La section Options d’écriture indique que les lignes existantes seront mises à jour si la valeur spécifiée existe déjà dans une table, ou qu’une nouvelle ligne sera insérée si la valeur spécifiée n’existe pas déjà.
15. Cliquez sur Exécuter le flux pour exécuter le flux et écrire vos données dans Data Cloud.
16. Validez les données dans Data Cloud en affichant l’état d’exécution dans le flux de données et les objets dans l’explorateur de données.

#### Considérations

- Vous ne pouvez exécuter qu’un flux à la fois.L’exécution doit être terminée dans Data Cloud avant qu’une autre sortie de sauvegarde puisse être exécutée.
- L’enregistrement d’un flux dans Data Cloud peut demander un certain temps.Vérifiez l’état dans Data Cloud.
- Les données sont enregistrées dans Data Cloud à l’aide de la fonction Upsert.Si un enregistrement dans un fichier correspond à un enregistrement existant, l’enregistrement existant est mis à jour avec les valeurs de vos données.Si aucune correspondance n’est trouvée, l’enregistrement est créé en tant que nouvelle entité.
- Pour Prep Conductor, si vous planifiez l’exécution automatique du même flux, les données ne seront pas mises à jour.En effet, seul Upsert est pris en charge.
- Vous ne pouvez pas abandonner le travail pendant le processus d’enregistrement dans Data Cloud.
- Les champs enregistrés dans Data Cloud ne font pas l’objet d’une validation.Validez les données dans Data Cloud.

### Conditions préalables à la configuration de Data Cloud

Ces étapes sont une condition préalable à l’enregistrement des flux Tableau Prep dans Data Cloud.Pour des informations détaillées sur les concepts de Data Cloud et le mappage des données entre les sources de données Tableau et Data Cloud, consultez [À propos de Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm&type=5).

#### Configurer un connecteur d’API Ingestion

Créez un flux de données d’API Ingestion à partir de vos objets source en chargeant un fichier de schéma au format OpenAPI (OAS) avec une extension de fichier .yaml.Le fichier de schéma décrit la façon dont les données de votre site Web sont structurées.Pour plus d’informations, consultez les articles [Exemples de fichier YAML](#YMAL) et [API d’ingestion](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm).

1. Clique l’icône d’engrenage Installation, puis sur Installation de Data Cloud.
2. Cliquez sur API Ingestion.
3. Cliquez sur Nouveau et fournissez un nom de connecteur.
4. Dans la page de détails du nouveau connecteur, chargez un fichier de schéma au format OpenAPI (OAS) avec une extension de fichier `.yaml`.Le fichier de schéma décrit la façon dont les données transférées via l’API sont structurées.

**Remarque** : les schémas de l’API Ingestion ont des exigences définies.Voir [Exigences du schéma](#saveDC_schemReq) avant l’ingestion.

6. Cliquez sur Enregistrer dans le formulaire d’aperçu du schéma.

#### Créer un flux de données

Un flux de données est une source de données importée dans Data Cloud.Il se compose des connexions et des données associées ingérées dans Data Cloud.

1. Accédez au lanceur d’applications et sélectionnez Data Cloud.
2. Cliquez sur l’onglet Flux de données.
3. Cliquez sur Nouveau et sélectionnez API Ingestion, puis cliquez sur Suivant.
4. Sélectionnez l’API Ingestion et les objets.
5. Sélectionnez l’espace de données, la catégorie et la clé primaire, puis cliquez sur Suivant.

Une véritable clé primaire doit être utilisée pour Data Cloud.S’il n’en existe pas, vous devez créer un champ de formule pour la clé primaire.

Pour Catégorie, choisissez entre Profil, Engagement ou Autre.Un champ datetime doit être présent pour les objets destinés à la catégorie d’engagement.Les objets de type profil ou autre n’imposent pas cette même exigence.Pour plus d’informations, voir [Catégorie](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) et [Clé primaire](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm).

8. Cliquez sur Déployer.

Vous disposez désormais d’un flux de données et d’un objet lac de données.Votre flux de données peut désormais être ajouté à un espace de données.

![Une page de flux de données dans Salesforce Data Cloud.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDC_data_stream.png)

#### Ajouter votre flux de données à un espace de données

Lorsque vous importez des données depuis n’importe quelle source vers Data Cloud, vous associez les objet lac de données (DLO, pour Data Lake Objects) à l’espace de données approprié avec ou sans filtres.

1. Cliquez sur l’onglet Espaces de données.

![Une table des espaces de données récemment consultés.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDCSF_recent.png)

3. Choisissez l’espace de données par défaut ou le nom de l’espace de données auquel vous êtes affecté.
4. Cliquez sur Ajouter des données.
5. Sélectionnez l’objet lac de données que vous avez créé et cliquez sur Suivant.
6. (Facultatif) sélectionnez des filtres pour l’objet.
7. Cliquez sur Enregistrer.

#### Mapper l’objet lac de données aux objets Salesforce

Le mappage des données relie les champs Objet lac de données aux champs Objet modèle de données (DMO, pour Data Model Object).

1. Accédez à l’onglet Flux de données et sélectionnez le flux de données que vous avez créé.
    
    ![Formulaire d’état de mappage de données avec le bouton Démarrer.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_saveDC_map.png)
2. Dans la section Mappage de données, cliquez sur Commencer.

L’espace de mappage de champs affiche vos objets DLO sources à gauche et vos objets DMO cibles à droite.Pour plus d’informations, consultez [Carte des objets modèle de données](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm).

#### Créer une application cliente externe ou une application connectée pour l’API Ingestion de Data Cloud

Avant de pouvoir envoyer des données dans Data Cloud à l’aide de l’API Ingestion, vous devez configurer Salesforce de manière à utiliser une application cliente externe (recommandé) ou une application connectée (obsolète).Pour plus d’informations, consultez les articles suivants dans l’aide de Salesforce :

- Pour les applications clientes externes : [Configuration des paramètres OAuth de l’application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) et [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- Pour les applications connectées : [Activation des paramètres OAuth pour l’intégration à l’API](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm&type=5) et [Création d’une application connectée pour l’API Ingestion de Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm&type=5).

Dans le cadre de la configuration de votre application cliente externe ou de votre application connectée pour l’API Ingestion, vous devez sélectionner les portées OAuth suivantes :

- Accéder et gérer vos données d’API Ingestion de Data Cloud (cdp\_ingest\_api).
- Gérer les données de profil Data Cloud (cdp\_profile\_api)
- Exécuter des requêtes SQL ANSI sur les données Data Cloud (cdp\_query\_api)
- Gérer les données des utilisateurs via des API (api)
- Exécuter des demandes en votre nom à n’importe quel moment (refresh\_token, offline\_access)

#### Exigences du schéma

Pour créer une source API Ingestion dans Data Cloud, le fichier de schéma que vous téléchargez doit répondre à des exigences spécifiques.Voir [Configuration requise pour le fichier de schéma API Ingestion](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm).

- Les schémas téléchargés doivent être dans un format OpenAPI valide avec une extension .yml ou .yaml.La version OpenAPI 3.0.x est prise en charge.
- Les objets ne peuvent pas avoir d’objets imbriqués.
- Chaque schéma doit avoir au moins un objet.Chaque objet doit avoir au moins un champ.
- Les objets ne peuvent pas avoir plus de 1000 champs.
- Les objets ne peuvent pas comporter plus de 80 caractères.
- Les noms d’objet doivent uniquement contenir les caractères a-z, A-Z, 0–9, \_, -.Il ne doit pas y avoir de caractères Unicode.
- Les noms de champs doivent uniquement contenir les caractères a-z, A-Z, 0–9, \_, -.Il ne doit pas y avoir de caractères Unicode.
- Les noms de champs ne peuvent pas être l’un de ces mots réservés : date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pacing\_period, pacing\_end\_date, row\_count, version.Les noms de champs ne peuvent pas contenir la chaîne \_\_.
- Les noms de champs ne peuvent pas excéder 80 caractères.
- Les champs répondent au type et au format suivants :
    - Pour le type texte ou booléen : chaîne
    - Pour le type de numéro : numéro
    - Pour le type de date : chaîne ; format : date-heure
- Les noms d’objet ne peuvent pas être dupliqués ; insensible à la casse.
- Les objets ne peuvent pas avoir de noms de champs en double ; insensible à la casse.
- Les champs de type de données DateTime dans vos charges utiles doivent être au format ISO 8601 UTC Zulu au format aaaa-MM-jj’T’HH:mm:ss.SSS’Z’.

Lors de la mise à jour de votre schéma, sachez que :

- Les types de données de champ existants ne peuvent pas être modifiés.
- Lors de la mise à jour d’un objet, tous les champs existants pour cet objet doivent être présents.
- Votre fichier de schéma mis à jour inclut uniquement les objets modifiés. Vous n’avez donc pas besoin de fournir une liste complète des objets à chaque fois.
- Un champ datetime doit être présent pour les objets destinés à la catégorie d’engagement.Les objets de type `profile` ou `other` n’imposent pas cette même exigence.

#### Exemples de fichier YAML

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Enregistrer les données de sortie de flux dans Amazon S3

_Disponible dans Tableau Prep Builder à partir de la version 2024.2, dans la création Web et Tableau Cloud.Cette fonctionnalité n’est pas encore disponible dans Tableau Server._

Vous pouvez vous connecter aux données de n’importe quel connecteur pris en charge par Tableau Prep Builder ou la création Web et enregistrer votre sortie de flux sous forme de fichier .parquet ou .csv sur Amazon S3.La sortie peut être enregistrée en tant que nouvelles données ou vous pouvez remplacer les données S3 existantes.Pour éviter la perte de données, vous pouvez utiliser l’option SQL personnalisé pour faire une copie des données de votre table et l’exécuter avant d’enregistrer les données de flux sur S3.

La sauvegarde de votre sortie de flux et la connexion au connecteur S3 sont indépendantes l’une de l’autre.Vous ne pouvez pas réutiliser une connexion S3 existante que vous avez utilisée comme connexion d’entrée Tableau Prep.

Le volume total de données et le nombre d’objets que vous pouvez stocker dans Amazon S3 sont illimités.La taille des objets Amazon S3 individuels peut varier d’un minimum de 0 octet à un maximum de 5 To.L’objet le plus volumineux pouvant être téléchargé dans un seul PUT est de 5 Go.Pour les objets de plus de 100 Mo, les clients doivent envisager d’utiliser la fonctionnalité de téléchargement partitionné.Consultez [Téléchargement et copie d’objets à l’aide du téléchargement partitionné](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/mpuoverview.html).

#### Autorisations

Pour écrire dans votre compartiment Amazon S3, vous avez besoin des éléments suivants : région et nom du compartiment, ID de la clé d’accès et clé d’accès secrète.Pour obtenir ces clés, vous devrez créer un utilisateur de gestion des identités et des accès (IAM) au sein d’AWS.Consultez [Gestion des clés d’accès pour les utilisateurs IAM](https://docs.aws.amazon.com/fr_fr/IAM/latest/UserGuide/id_credentials_access-keys.html).

### Enregistrer les données de flux dans Amazon S3

1. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans une étape et sélectionnez Ajouter une sortie.
2. Dans la liste déroulante Enregistrer la sortie dans, sélectionnez **Stockage sur les bases de données et le cloud**.
3. Dans la section Table > Connexion, sélectionnez Amazon S3 (sortie uniquement).
4. Dans le formulaire Amazon S3 (sortie uniquement), ajoutez les informations suivantes :
    
    - **ID de clé d’accès** : ID de clé utilisé pour signer les demandes que vous envoyez à Amazon S3.
    - **Clé d’accès secrète** : informations d’identification de sécurité (mots de passe, clés d’accès) utilisées pour vérifier que vous avez l’autorisation d’accéder à la ressource AWS.
    - **Région du compartiment** : emplacement du compartiment Amazon S3 (point de terminaison de la région AWS).Par exemple : us-east-2.
    - **Nom du compartiment** : le nom du compartiment S3 dans lequel vous souhaitez écrire la sortie du flux.Les noms de compartiment de deux comptes AWS dans la même région ne peuvent pas être identiques.
    
    **Remarque** : pour trouver votre région S3 et le nom de votre compartiment, connectez-vous à votre compte AWS S3 et accédez à la console AWS S3.
5. Cliquez sur Connexion.
6. Dans le champ URI S3, saisissez le nom du fichier `.csv` ou `.parquet`.Par défaut, le champ est renseigné avec `s3://<your_bucket_name>`.Le nom du fichier doit inclure l’extension `.csv` ou `.parquet.`
    
    Vous pouvez enregistrer la sortie du flux en tant que nouvel objet S3 ou remplacer un objet S3 existant.
    
    - Pour un nouvel objet S3, entrez le nom du fichier `.parquet` ou `.csv`.L’URI est affiché dans le texte d’aperçu.Par exemple : `s3://<bucket_name><name_file.csv>`.
    - Pour remplacer un objet S3 existant, saisissez le nom du fichier `.parquet` ou `.csv` ou cliquez sur Parcourir pour trouver les fichiers S3 `.parquet` ou `.csv` existants.
        
        **Remarque** : la fenêtre Parcourir l’objet affichera uniquement les fichiers qui ont été enregistrés lors de connexions précédentes à Amazon S3.
7. Pour les options d’écriture, un nouvel objet S3 est créé avec les données de votre flux.Si les données existent déjà, les structures ou propriétés de données existantes définies pour l’objet sont supprimées et remplacées par de nouvelles données de flux.Tous les champs du flux sont ajoutés au nouvel objet S3.
8. Cliquez sur Exécuter le flux pour lancer l’opération et écrire vos données sur S3.
    
    Vous pouvez vérifier que les données ont été enregistrées sur S3 en vous connectant à votre compte AWS S3 et en accédant à la console AWS S3.

## Autres articles de cette section