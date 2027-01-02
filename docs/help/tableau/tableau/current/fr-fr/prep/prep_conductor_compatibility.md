---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09dc9c437ace389938f992fa7d0abb85936b9402f46f8eda6013aee55978a470
title: Compatibilité de version avec Tableau Prep
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_conductor_compatibility.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_conductor_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10aa2d4750ccdbacc1ce60824d187956b9a6806d4611301da3ff12e7461e1c56
description: Understand version compatibility between Tableau Prep Builder and Tableau Server.
products:
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Compatibilité de version avec Tableau Prep

Si de nouvelles fonctionnalités ou de nouveaux connecteurs sont introduits dans une nouvelle version de Tableau Prep Builder et que vous travaillez dans une version plus ancienne, la compatibilité peut poser un problème si vous essayez d’ouvrir un flux.

**Remarque** : depuis la version 2020.4, vous pouvez désormais créer et modifier les flux directement dans Tableau Server et Tableau Cloud. Les flux créés sur le Web seront toujours compatibles avec la version de serveur que vous utilisez. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

De la même manière, si vous publiez des flux sur Tableau Server ou Tableau Cloud pour programmer leur exécution à l’aide de Tableau Prep Conductor, et que vos flux incluent des fonctionnalités ou des connecteurs nouveaux non pris en charge dans la version de Tableau Server ou Tableau Cloud sur laquelle vous publiez, vous pouvez rencontrer des erreurs de compatibilité susceptibles d’empêcher la programmation et l’exécution de vos flux.

## Format du numéro de version

Depuis Tableau Prep Builder version 2022.3, le schéma de numérotation des versions majeures est désormais aligné dans Tableau Desktop et Tableau Server. Dans les versions précédentes, les numéros de version de Tableau Desktop et Tableau Prep Builder avaient des formats différents. Par exemple :

![Un diagramme illustrant la relation entre Tableau Prep Builder et Tableau Desktop, y compris les numéros de version.](/tableau/current/fr-fr/prep/fr-fr/Img/desktop_prep_upgrade_version.png)

Les versions de maintenance de Tableau Desktop et Tableau Prep Builder ne suivent pas la même séquence.

|   | Exemple de mise à niveau majeure | Exemple de première version de maintenance |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop | 2022.1 | 2022.1.1 |

## Trouver votre version

**Remarque** : pour télécharger une version spécifique de Tableau Prep Builder, ouvrez la page [Téléchargement](http://www.tableau.com/fr-fr/support/esdalt) et sélectionnez Tableau Prep Builder dans la liste située à gauche sur la page.

**Tableau Prep Builder**

Pour trouver la version de distribution de votre produit, ouvrez Tableau Prep Builder, puis dans le menu supérieur, effectuez l’une des opérations suivantes :

- **Windows** : dans le menu du haut, cliquez sur Aide > À propos de Tableau Prep Builder ou À propos de Tableau Prep, selon votre version.
- **Mac** : dans le menu supérieur, cliquez sur Tableau Prep Builder > À propos de Tableau Prep Builder ou Tableau Prep > À propos de Tableau Prep, selon votre version.

Le numéro de version s’affiche dans le coin inférieur gauche de la boîte de dialogue.

![L’écran de démarrage de Tableau Prep Builder.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_version_about_builder.png)

**Tableau Server**

Tableau Prep Conductor a été introduit comme partie intégrante du module Data Management dans Tableau Server version 2019.1. Pour programmer l’exécution de flux sur Tableau Server, vous devez utiliser Tableau Server version 2019.1 ou ultérieure, et Tableau Prep Conductor doit être activé.

Pour trouver votre version de Tableau Server, ouvrez Tableau Server dans votre navigateur Web. Dans la barre du menu supérieur, cliquez sur l’icône d’informations ![Un point d’interrogation à l’intérieur d’un cercle.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_info_icon_server.png) dans le coin supérieur droit et sélectionnez À propos de Tableau Server. Une boîte de dialogue vous indique quelle version de Tableau Server vous utilisez. Pour savoir comment activer Tableau Prep Conductor, consultez [Étape 2 : Configurer les paramètres de flux pour votre serveur](https://help.tableau.com/current/server/fr-fr/prep_conductor_configure_server_site_settings.htm) dans l’aide de Tableau Server.

![À propos de la boîte d’informations de Tableau Server.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_version_Conductor.png)

**Tableau Cloud**

Tableau Prep Conductor a été introduit comme partie intégrante du module Data Management dans Tableau Cloud version 2019.3. Pour programmer l’exécution de flux sur Tableau Cloud, vous devez utiliser Tableau Cloud version 2019.3 ou ultérieure, et Tableau Prep Conductor doit être activé.

Pour trouver votre version, ouvrez Tableau Cloud dans votre navigateur Web. Dans la barre de menu supérieure, cliquez sur l’icône d’informations dans le coin supérieur droit et sélectionnez À propos de Tableau Cloud. Une boîte de dialogue vous indique quelle version de Tableau Cloud vous utilisez. Pour plus d’informations sur l’activation de Tableau Prep Conductor, consultez [Tableau Prep Conductor](https://help.tableau.com/current/online/fr-fr/prep_conductor_online_intro.htm) dans l’aide de Tableau Cloud.

![À propos de la boîte d’informations de Tableau Cloud.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_version_Online.png)

## Compatibilité entre différentes versions de Tableau Prep Builder

En général, une nouvelle version de Tableau Prep Builder peut ouvrir des flux créés dans une version antérieure. Toutefois, des problèmes de compatibilité peuvent se produire lorsque vous essayez d’ouvrir un flux entre des versions plus récentes et plus anciennes de Tableau Prep Builder, ou même lors de l’ouverture de flux dans la même version de Tableau Prep Builder sur des ordinateurs différents.

Par exemple :

- Le flux comprend des connecteurs d’entrée ou des fonctionnalités qui ne sont pas pris en charge dans la version où le flux est ouvert.
- La machine que vous utilisez pour ouvrir le flux n’a pas les connecteurs d’entrée requis ou possède une version de pilote pour le connecteur non compatible. Tableau Prep Builder requiert l’installation de pilotes 64 bits pour fonctionner avec des connecteurs d’entrée de flux.

En cas de problème de compatibilité, lorsque vous essayez d’ouvrir le flux, le flux peut s’ouvrir mais risque de contenir des erreurs. Ou alors il ne s’ouvrira pas ou vous recevrez un message d’erreur. Dans l’exemple ci-dessous, le flux ne s’ouvre pas, un message d’erreur s’affiche et répertorie les fonctionnalités incompatibles ainsi que les options permettant de résoudre le problème.

![Une fenêtre de flux Tableau Prep Builder affiche une boîte de dialogue indiquant que le flux a été créé dans une version plus récente et inclut des fonctionnalités non prises en charge dans la version actuelle.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_compatibility_message.png)

### Résoudre les problèmes de compatibilité avec Tableau Prep Builder

Pour résoudre les problèmes de compatibilité, essayez l’une des solutions suivantes :

- Mettez à niveau à la dernière version de Tableau Prep Builder.
    
    Cliquez sur le bouton de mise à jour situé en bas du volet Découvrir pour télécharger la dernière version du produit et suivez les instructions d’[Installation de Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_download_and_install.htm) dans le Guide de déploiement de Tableau Desktop et Tableau Prep Builder. Si vous n’avez pas accès au bouton de mise à jour du volet Découvrir, des instructions sur le téléchargement de la dernière version du produit sont incluses dans la rubrique **Installer Tableau Prep Builder**.
- Assurez-vous que votre ordinateur est compatible avec Tableau Prep Builder. Par exemple, assurez-vous que les pilotes 64 bits sont installés pour les connecteurs utilisés par le flux. Pour télécharger des pilotes, consultez la page [Téléchargements des pilotes](https://www.tableau.com/fr-fr/support/drivers).
- Ouvrez une copie du flux dont les fonctionnalités incompatibles sont supprimées.

## Compatibilité entre différentes versions de Tableau Prep Builder et Tableau Server

La publication depuis une version plus récente de Tableau Prep Builder vers une version antérieure de Tableau Server peut entraîner des problèmes de compatibilité. Par exemple, les nouvelles fonctionnalités ajoutées dans Tableau Prep Builder version 2021.3.1 peuvent ne pas être compatibles avec Tableau Server version 2021.2 mais seraient compatibles avec Tableau Server version 2021.4 et toutes les versions majeures ultérieures de Tableau Server, telles que la version 2022.3.

Dans Tableau Server, Tableau Prep Conductor détecte les fonctionnalités incluses dans un flux au moment de sa publication. S’il détecte des fonctionnalités qu’il ne prend pas en charge, le flux peut toujours être publié sur Tableau Server, mais il ne peut pas être exécuté, ni être programmé ou encore ajouté à une tâche. Tableau Cloud est mis à jour automatiquement et régulièrement, et est donc généralement compatible avec toutes les versions de Tableau Prep Builder.

Si vous utilisez une version plus ancienne de Tableau Server, vous pouvez toujours exécuter des flux incompatibles manuellement dans Tableau Prep Builder ou à l’aide de la ligne de commande. Pour plus d’informations sur l’utilisation de ce processus, consultez [Actualiser les fichiers de sortie de flux à partir de la ligne de commande](https://help.tableau.com/current/prep/fr-fr/prep_run_commandline.htm).

### Détecter les fonctionnalités incompatibles

Selon la version de Tableau Prep Builder que vous utilisez, vous pouvez repérer les fonctionnalités incompatibles de différentes manières.

#### Tableau Prep Builder (version 2020.1.1 et versions ultérieures)

Connectez-vous à Tableau Server, et Tableau Prep Builder détectera et désactivera les fonctionnalités incompatibles pour vous. Les fonctionnalités qui ne sont pas compatibles s’afficheront en grisé ou vous verrez s’afficher un message d’incompatibilité lorsque vous publierez le flux. Si vous souhaitez malgré tout utiliser la fonction et exécuter le flux manuellement ou depuis la ligne de commande, vous pouvez activer les fonctionnalités en grisé à partir du menu.

**Remarque** : depuis Tableau Prep Builder version 2020.1.4, une fois que vous vous connectez à votre serveur, Tableau Prep Builder se souvient de votre nom de serveur et de vos informations d’identification lorsque vous fermez l’application. La prochaine fois que vous ouvrez l’application, vous êtes donc déjà connecté à votre serveur.

1. Survolez la fonction désactivée pour voir si elle est désactivée parce qu’elle n’est pas compatible avec la version de votre serveur, puis cliquez sur le bouton Utiliser la fonctionnalité. Cette option est disponible dans le volet Flux et dans les menus du volet Profil, du volet Résultats et la grille de données.
    
    **Remarque** : les fonctionnalités peuvent être désactivées pour d’autres raisons, par exemple si les mises à jour des données sont suspendues ou si l’option n’est pas disponible pour une étape ou un type de données spécifique.
    
    ![Un message d’avertissement d’incompatibilité indiquant que le flux dans Tableau Prep est incompatible avec une version de Tableau Server. ](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incompatible3.png)
2. La fonction sélectionnée est appliquée et toutes les fonctionnalités incompatibles sont activées et peuvent être utilisées. Les fonctionnalités incompatibles sont signalées par un avertissement afin que vous puissiez facilement les trouver et les supprimer si vous souhaitez exécuter le flux en utilisant une programmation dans votre version de Tableau Server.

Pour désactiver entièrement cette fonctionnalité et activer toutes les fonctionnalités incompatibles, procédez comme suit :

1. Dans le menu du haut, sélectionnez Aide > Paramètres et performances > Désactiver les fonctionnalités incompatibles.
    
    ![Menu Paramètres et Performances de Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_incompatible4_262png.png)
2. Sélectionnez Désactiver les fonctionnalités incompatibles pour décocher la case située à côté de cette option. Pour réactiver la fonctionnalité, sélectionnez Désactiver les fonctions incompatibles. Cette option devrait être activée par défaut.

#### Tableau Prep Builder (version 2019.3.1 et versions ultérieures)

Lorsque vous créez votre flux, Tableau Prep Builder peut détecter les fonctionnalités incompatibles au fur et à mesure que vous les ajoutez et les signaler par une icône d’alerte. Vous devez être connecté à votre serveur pour voir ces alertes. Ce système d’alerte vous aide à identifier rapidement les fonctionnalités incompatibles dans votre flux. Vous pouvez ainsi décider si vous souhaitez conserver la fonctionnalité dans votre flux, ou la supprimer.

Survolez les alertes dans le volet Flux pour afficher des informations sur la fonctionnalité incompatible ou utilisez le centre d’alertes pour afficher plus de détails. Dans le centre d’alerte, cliquez sur le lien Afficher dans le flux pour accéder directement à l’étape, l’annotation, le champ ou la modification qui a déclenché l’avertissement.

![Un flux Prep affichant un message d’avertissement relatif à une fonctionnalité incompatible.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_compatibility_message_alert.png)

#### Tableau Prep Builder (toutes les versions)

Si vous publiez un flux contenant des fonctionnalités incompatibles, le message suivant s’affiche et répertorie les fonctionnalités non prises en charge dans la version de Tableau Server à laquelle vous êtes connecté. Dans Tableau Prep Builder version 2019.2.3 et versions antérieures, c’est le seul moyen de voir quelles fonctionnalités sont incompatibles dans votre flux.

**Remarque** : le message d’erreur indique la version de Tableau Prep Builder dans laquelle la fonctionnalité a été introduite. Tableau Prep Builder ne publie pas de nouvelles fonctionnalités dans les versions de maintenance, donc pour que la fonctionnalité soit compatible, Tableau Server doit exécuter la nouvelle version majeure suivante. Dans l’exemple ci-dessous, la fonctionnalité Dupliquer des champs a été introduite dans Tableau Prep Builder version 2019.2.3. Elle ne sera donc pas compatible avec la version de maintenance de Tableau Server 2019.2.3. Par contre, elle serait compatible avec la prochaine version majeure de Tableau Server, la version 2019.3.

![Message d’erreur de version de flux incompatible.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_versionerror1.png)

Si vous continuez à publier le flux, la publication aboutira correctement. Toutefois, lorsque vous ouvrez le flux dans Tableau Server ou Tableau Cloud, le message suivant s’affichera :

![La page d’aperçu du flux affiche un message d’erreur indiquant que le flux inclut des fonctionnalités incompatibles et ne peut pas être exécuté.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_conductor_version_error.png)

Pour planifier et exécuter le flux dans Tableau Server, vous pouvez effectuer l’une des opérations suivantes :

- Recherchez la dernière version majeure de [Tableau Server](https://www.tableau.com/fr-fr/support/releases/server) compatible avec la version de Tableau Prep Builder que vous utilisez. Par exemple, si vous utilisez des fonctionnalités introduites dans Tableau Prep Builder version 2019.2.3, pour exécuter le flux dans Tableau Server, vous auriez besoin d’une version du serveur 2020.3 ou ultérieure.
    
    Tableau Cloud est mis à jour automatiquement et régulièrement, en général tous les trimestres. Testez d’abord votre flux, pour vous assurer qu’il est compatible avec votre version actuelle de Tableau Cloud avant de le publier.
- Avant de publier le flux, supprimez les éléments incompatibles du flux, puis publiez le flux.
- Si vous avez déjà publié votre flux sur Tableau Server, essayez de modifier directement le flux sur le serveur (version 2019.4 et ultérieure), téléchargez le flux et supprimez des fonctionnalités ou créez le flux dans une version antérieure de Tableau Prep Builder en utilisant uniquement des fonctionnalités disponibles dans cette version.
    
    **Remarque** : pour télécharger une version spécifique de Tableau Prep Builder, ouvrez la page [Téléchargement](http://www.tableau.com/fr-fr/support/esdalt) et sélectionnez Tableau Prep Builder dans la liste située à gauche sur la page.

### Résolution des problèmes de compatibilité

Si le flux est déjà publié sur Tableau Server, essayez les étapes ci-dessous pour supprimer les fonctionnalités incompatibles avec votre version actuelle de Tableau Prep Builder. Une fois que vous avez supprimé les fonctionnalités et que le message d’incompatibilité de version ne s’affiche plus, republiez votre flux dans Tableau Server ou Tableau Cloud pour le planifier à l’aide de Tableau Prep Conductor.

**Remarque** : Tableau Prep Conductor fait partie de Data Management . Vous devez l’activer dans Tableau Server ou Tableau Cloud pour exécuter les flux à l’aide de la fonctionnalité de programmation. Pour plus de détails sur Data Management, consultez [Tableau Data Management](https://www.tableau.com/fr-fr/products/add-ons/data-management). Pour plus d’informations sur l’activation de Tableau Prep Conductor dans Tableau Server ou Tableau Cloud, consultez [Étape 2 : Configurer les paramètres de flux pour votre serveur](https://help.tableau.com/current/server/fr-fr/prep_conductor_configure_server_site_settings.htm) dans l’aide de Tableau Server ou [Tableau Prep Conductor](https://help.tableau.com/current/online/fr-fr/prep_conductor_online_intro.htm) dans l’aide de Tableau Cloud.

#### Identifier les fonctionnalités incompatibles

Si vous travaillez dans Tableau Server, les fonctionnalités incompatibles dans votre flux ne sont pas répertoriées à l’heure actuelle. Pour identifier la liste des fonctionnalités à supprimer du flux, vous devez ouvrir le flux dans Tableau Prep Builder, puis les rechercher et les supprimer dans votre flux.

1. Ouvrez votre flux. Si vous êtes dans Tableau Prep Conductor, dans le menu Autres actions![L’option de menu Options supplémentaires représentée par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_server_rmoremenu.png), cliquez sur Télécharger pour télécharger le flux et l’ouvrir dans Tableau Prep Builder ou ouvrez simplement le flux dans Tableau Prep Builder.
2. Si vous avez téléchargé le flux, cliquez sur le flux téléchargé pour l’ouvrir.
3. En fonction de votre système d’exploitation, effectuez l’une des opérations suivantes :
    
    - **Version 2019.3.1 et versions ultérieures** : Dans le menu supérieur, sélectionnez Serveur > Connexion. Veillez à sélectionner le même serveur qui est incompatible avec le flux. Toute étape, annotation, champ ou modification incompatible doit être marquée par une icône d’alerte.
        
        Dans le coin supérieur droit du volet Flux, cliquez sur Alerte pour afficher les détails de chaque fonctionnalité incompatible. Cliquez sur Afficher dans le flux pour naviguer jusqu’à la fonctionnalité incompatible et prendre des mesures.
        
        ![Trois alertes de compatibilité de version dans Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_version_compatibility_alerts2.png)
    - **Version 2019.2.3 et antérieur** : Dans le menu supérieur, sélectionnez Serveur > Publier le flux. Si vous devez vous reconnecter au serveur, assurez-vous de sélectionner le même serveur incompatible avec le flux. Une boîte de dialogue d’avertissement s’ouvre, répertoriant les fonctionnalités qui ne sont pas compatibles avec votre version de serveur. Notez les fonctionnalités afin de les identifier et de les supprimer du flux. Cliquez ensuite sur Annuler pour fermer la boîte de dialogue..
        
        ![Message d’erreur de version de flux incompatible.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_versionerror1.png)
4. Dans le menu supérieur, cliquez sur Fichier > Enregistrer sous pour enregistrer une copie de votre flux. Utilisez les options des sections suivantes pour supprimer les fonctionnalités incompatibles de votre flux.

#### Supprimer les fonctionnalités incompatibles du flux

Vous pouvez utiliser différentes méthodes pour rechercher et supprimer des fonctionnalités de votre flux. Cette section présente certaines options pour vous aider à résoudre les erreurs d’incompatibilité.

#### Sources de données incompatibles

Si la source de données n’est pas compatible, par exemple en cas d’ajout d’un nouveau connecteur non encore pris en charge dans Tableau Prep Conductor, vous devrez vous connecter à une source de données prise en charge.

Pour modifier votre connexion de données, consultez [Remplacer votre source de données](https://help.tableau.com/current/prep/fr-fr/prep_add_input_data.htm#input_replace).

#### Fonctionnalités incompatibles

Pour supprimer les fonctionnalités incompatibles, vous devez trouver les étapes où ces fonctionnalités ont été utilisées et les supprimer. Vous pouvez suivre les instructions de la section [Identifier les fonctionnalités incompatibles](#identify_incompat_features) pour localiser les fonctions incompatibles.

1. Si la fonctionnalité est un type d’étape, dans le volet Flux, cliquez sur l’étape où la fonctionnalité est utilisée. Cliquez avec le bouton droit de la souris (ou Ctrl-clic sur un MacOS) dans l’étape et sélectionnez Supprimer.
2. Si la fonctionnalité est une opération de nettoyage, dans le volet Flux, cliquez sur l’étape où la fonctionnalité est utilisée. Vous pouvez survoler les annotations dans le volet Flux ou dans les volets Profil ou Résultats pour afficher une liste des modifications.
    
    **Remarque** : dans Tableau Prep Builder version 2019.1.3 et ultérieure, vous pouvez survoler l’icône représentant la modification que vous recherchez dans une étape du volet Flux ou dans la fiche de profil, puis sélectionner l’annotation dans la liste des modifications. La modification est mise en surbrillance dans le volet Modifications, le volet Profil ou le volet Résultats, et dans la grille de données.
3. Si nécessaire, ouvrez le volet Modifications et sélectionnez la modification correspondant à la fonctionnalité à supprimer. Cliquez sur la modification pour la sélectionner et cliquez sur Supprimer pour la supprimer du flux.
    
    ![Le suivi des modifications dans un flux Tableau Prep avec « X » en surbrillance pour supprimer une modification du flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_conductor_remove_feature.png)
4. Répétez ces étapes pour remplacer toute autre fonctionnalité. Enregistrez ensuite votre flux et republiez-le.