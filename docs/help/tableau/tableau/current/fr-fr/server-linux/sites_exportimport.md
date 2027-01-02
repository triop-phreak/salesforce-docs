---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f9c3f21309304c824f530479266c23eaff91ecff865721140d7074e89383d7
title: Exporter ou importer un site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/sites_exportimport.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/sites_exportimport.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9597b92d71c94eab23010dc875ddc9228ddb2e4e3471856f913d9c2169daba6
description: Export or import a site to migrate information between Tableau Server sites.
---
[Passer au contenu principal](#main-content)

# Exporter ou importer un site

**Remarque :** pour des informations détaillées sur la migration de sites de Tableau Server vers Tableau Cloud, consultez notre [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm).

Vous pouvez mettre un nouveau site Tableau Server à disposition en important (migrant) des informations depuis un autre site. Vous pouvez effectuer cette opération en exportant les informations du site (le site _source_) dans un fichier. Ensuite, vous effectuez les étapes de vérification et d’importation de ces informations dans le site _cible_.

## Options de migration de site

Vous pouvez migrer un site de l’une des façons suivantes :

- Vers un autre site sur la même instance Tableau Server.
- Vers un site sur une instance Tableau Server séparée.
- De Tableau Server sur Windows à Tableau Server sur Linux ou vice-versa.

**Remarque :** lors de la migration de sites entre des instances de Tableau Server, le site cible doit être sur une version de Tableau Server qui est égale ou ultérieure à la version de Tableau Server pour le site source. Les sites source et cible doivent tous deux provenir de versions prises en charge de Tableau Server.

## Limitation de la migration de site

### Quelles sont les Informations préservées dans une exportation de site

- Le fichier d’exportation que vous créez préserve les classeurs, les projets, les sources de données et les utilisateurs. Il comprend les autorisations définies sur le contenu, les listes de favoris des utilisateurs et les quotas de site.
- Les vues personnalisées des utilisateurs sont conservées. Par contre, selon le type de migration de site, les URL de vues personnalisées peuvent changer et endommager les favoris que les utilisateurs ont définis pour leurs vues.
- Lorsque vous importez un site sur Tableau Server pour l’importer vers un autre site Tableau Server, les programmations d’abonnement et d’actualisation d’extraits sont conservées.

### Quelle sont les informations non préservées dans une exportation de site

- Les données d’utilisation, qui sont présentées dans les vues administratives du site _ne sont pas_ préservées. Par exemple, le nombre de vues et de sources de données, les actions des utilisateurs et les données de performances.
- Les travaux du Backgrounder qui sont en cours pendant l’exportation d’un site ne seront pas exportés et ne seront pas affichés sur le nouveau site une fois l’importation terminée.
- Les jetons d’accès OAuth intégrés aux connexions de données sont réinitialisés. Pour ces sources de données, vous devrez modifier les connexions et vous authentifier à nouveau pour les données sous-jacentes.
- Les programmations et les tâches de flux Prep ne sont pas incluses. Vous devrez les migrer manuellement.
- Le contenu enregistré dans l’espace personnel des utilisateurs n’est pas inclus.
- Les collections ne sont pas incluses dans les exportations de sites avant Tableau Server 2025.3.
- Lors de la migration de sites entre différents types de magasins d’identités (local vers Active Directory/LDAP ou Active Directory/LDAP vers local), les filtres utilisateur utilisant des groupes seront interrompus en raison des différences de déclaration de domaine. Après la migration, vous devez recréer manuellement ces filtres utilisateur dans tous les classeurs et sources de données concernés sur le site de destination (en particulier ceux qui utilisent la fonction `ISMEMBEROF()`).

## Préparer les sites source et cible

Avant d’exporter un site, complétez la liste de contrôle suivante pour préparer les deux environnements. Certaines de ces instructions varient si les deux sites se trouvent sur la même instance de serveur ou sur des instances distinctes.

### Supprimer le contenu obsolète

Assurez-vous que le site source contient uniquement ce que vous souhaitez importer sur le nouveau site. Il est recommandé de supprimer de votre site source tout ce que vous ne souhaitez pas inclure dans votre nouveau site, que ces éléments soient inclus dans une exportation/importation ou qu’ils doivent être migrés manuellement. Supprimez les classeurs, les sources de données ou les projets inutilisés. Le cas échéant, supprimez également les flux Prep ou les programmations de flux que vous n’utilisez plus.

### Supprimer les utilisateurs obsolètes

Confirmez que tous les utilisateurs sur le serveur disposent d’une licence et supprimez tous les comptes qui ne sont plus utilisés. Vous ne pouvez pas supprimer d’utilisateurs pendant l’importation, donc si les deux sites se trouvent sur la même instance de serveur, tous les utilisateurs que vous exportez du site source sont importés sur le site cible.

### Créer ou identifier le site cible

Vous devez importer un fichier de site dans un site qui existe déjà sur l’instance Tableau Server cible. Comme le processus d’importation supprime du site cible tout ce qui ne fait pas partie du fichier d’importation, nous vous recommandons de procéder à l’importation sur un site vide. Pour plus d’informations, consultez [Ajout ou modification de sites](https://help.tableau.com/current/server-linux/fr-fr/sites_add.htm).

### Localiser les ID de site

La commande tsm que vous utilisez pour exporter ou importer un site nécessite un paramètre comprenant l’ID du site. Vous pouvez récupérer l’ID du site dans l’URL lorsque vous vous connectez au site depuis un navigateur Web.

S’il n’existe qu’un seul site sur le serveur, ce site est appelé site par défaut (Default). Lorsque vous êtes connecté au site par défaut, l’URL du navigateur se présente comme suit :

`https://server-name/#/projects`

Dans l’URL, l’absence de paramètre `/site` indique qu’il s’agit du site par défaut. L’ID de site du site Par défaut est « Default » (sans les guillemets).

Sur un déploiement distribué de Tableau Server, l’URL du navigateur inclut l’élément `#/site/` suivi de l’ID du site. L’URL suivante doit s’afficher si vous accédez aux pages des vues sur un site dont l’ID est `finance` :

`https://localhost/#/site/finance/views`

![Une fenêtre de navigateur Web affichant une adresse Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ms_URL.png)

### Vérifier le magasin d’identités

Vous pouvez exporter depuis des sites et importer vers des sites qui n’utilisent pas le même type de magasin d’identités utilisateur, mais vous devrez modifier les fichiers de mappage utilisés pour l’importation. Cette étape est intégrée au processus d’importation et décrite dans [Étape 3 : Vérifier que les paramètres du site sont correctement mappés](#verify-site-mappings).

### Créer les utilisateurs sur le serveur cible si nécessaire

Le processus d’importation du site affecte des utilisateurs au site cible. Si le site source se trouve sur une instance Tableau Server autre que le site cible, vous devez créer les utilisateurs sur le serveur cible avant de pouvoir effectuer l’importation. Si les deux sites se trouvent sur la même instance Tableau Server, le site cible a accès aux utilisateurs existants et vous pouvez ignorer cette étape.

### Configurer le serveur cible pour envoyer des abonnements

Les abonnements sont importés, mais vous devez configurer le serveur pour les envoyer. Pour plus d’informations, consultez [Configurer un site pour les abonnements](https://help.tableau.com/current/server-linux/fr-fr/subscribe.htm).

### Vérifier les programmations

La page Programmations répertorie les programmations existantes pour les actualisations d’extraits et les abonnements.

![Abonnement et programmation d’actualisations d’extraits.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_schedule.png)

Pour les migrations **depuis un site Tableau Server vers un autre**, les actualisations et les abonnements affectés aux programmations par défaut du site source sont mappés avec les mêmes programmations sur le site cible. Si le site source comporte des programmations qui n’existent pas sur le site cible et que le site cible se trouve sur une autre instance de Tableau Server, vous devez créer les programmations sur le site cible pour pouvoir mapper les programmations source. Vous pouvez modifier les fichiers de mappage pour être certain que cette opération a bien été effectuée.

## Conseils pour importer dans une cible avec moins d’utilisateurs ou de programmations

Lorsqu’un site cible a moins d’utilisateurs ou de programmations que le site source, l’importation de plusieurs vers une n’est pas prise en charge. La résolution de ce problème dépend de si les sites source et cible se trouvent sur la même instance de Tableau Server.

Vous pouvez appliquer l’une des approches suivantes applicables à votre cas de migration de site :

- Supprimez les utilisateurs ou les programmations supplémentaires du site source avant l’exportation. Cette option est recommandée si les deux sites se trouvent sur la même instance de serveur.
- Ajoutez les programmations ou utilisateurs manquant(e)s au site cible avant de commencer l’importation. Cette étape est obligatoire sur le site cible se trouve sur une autre instance de serveur.
- Ajoutez les programmations ou utilisateurs manquant(e)s au site cible au milieu du processus d’importation et mettez manuellement à jour les fichiers de mappage. Cette option est possible uniquement si les sites se trouvent sur la même instance.
- Mappez manuellement les utilisateurs ou les programmations vers différents utilisateurs et programmations dans le site cible pendant le processus d’importation. Cette option est requise si un nom d’utilisateur diffère entre les serveurs. Par exemple, l’utilisateur exporté appelé _adavis@company.com_ est défini sur le site cible comme _davisa_.

## Migrer un site

Vous devez utiliser les commandes `tsm sites` pour compléter le processus de migration du site. Les étapes ci-dessous vous guident à travers l’exportation d’informations depuis le site source, le mappage des paramètres du site et l’importation des fichiers mappés sur le site cible.

### Étape 1 : Exporter un site

Sur l’ordinateur Tableau Server source, entrez la commande suivante :

`tsm sites export --site-id <source-siteID> --file <filename>`  

Tableau Server doit être en cours d’exécution lorsque vous utilisez la commande `export`. Durant le processus d’exportation, Tableau Server verrouille le site que vous exportez.

Par exemple, pour exporter un site dont l’ID de site est **weather-data** vers le fichier **C:\\sites\\exported\_sites\\export-file.zip**, entrez les éléments suivants :

`tsm sites export --site-id weather-data --file export-file`

Par défaut, Tableau Server enregistre `<export-file>.zip` dans `/var/opt/tableau/tableau_server/data/tabsvc/files/siteexports`. Pour plus d’informations, consultez [Chemins d’accès des fichiers tsm](https://help.tableau.com/current/server-linux/fr-fr/cli_default_filepaths_tsm.htm#import-file-location).

### Étape 2 : Générer les fichiers de mappage d’importation

Pour générer les fichiers d’importation du site cible, vous avez besoin du fichier .zip que vous avez créé lorsque vous avez effectué les étapes de la section [Étape 1 : Exporter un site](#export-site-steps).

**Remarque :** le fichier exporté ne donne pas l’autorisation de lecture « Autres » par défaut. Selon la personne qui importe le fichier, vous devrez peut-être ajuster les autorisations pour le fichier de manière à autoriser un non-propriétaire à le lire.

1. Sur l’ordinateur Tableau Server cible, copiez le fichier .zip exporté dans le répertoire dans lequel Tableau Server s’attend à trouver les fichiers à importer. Par exemple :
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports`
2. Vérifiez que le site cible existe déjà sur Tableau Server, car le processus d’importation ne créera pas de nouveau site. Pour plus d’informations, consultez [Préparer les sites source et cible](#before-you-export).
3. Exécutez la commande suivante sur l’ordinateur Tableau Server cible (Tableau Server doit être en cours d’exécution) :
    
    `tsm sites import --site-id <target-siteID> --file <export-file.zip>`
    
    Cette commande génère un jeu de fichiers .csv qui indiquent comment les paramètres du site source seront mappés sur le site cible. Dans les étapes dans la section suivante de cet article, vous confirmez ces mappages et vous les modifiez si nécessaire.
    
    Par défaut, ces fichiers .csv sont générés dans un répertoire `mappings` créé sous `siteimports`. Par exemple :
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
    
    Pour plus d’informations, consultez [Chemins d’accès des fichiers tsm](https://help.tableau.com/current/server-linux/fr-fr/cli_default_filepaths_tsm.htm#import-file-location).

### Étape 3 : Vérifier que les paramètres du site sont correctement mappés

Les fichiers .csv que vous avez générés dans la section précédente décrivent comment les ressources du site seront affectées au site cible une fois l’importation terminée. Les éléments présents dans les fichiers que Tableau Server n’a pas pu mapper, et que vous devez modifier, sont indiqués par des points d’interrogation (`???`). Avant de pouvoir terminer le processus d’importation, vous devez remplacer les points d’interrogation de manière à ce qu’ils représentent des affectations valides sur le site cible.

**Important :** Certaines exigences s’appliquent au mappage des utilisateurs, des programmations et des ressources de contenu publié, en particulier lorsque les sites source et cible se trouvent sur des instances Tableau Server séparées. Pour plus d’informations, consultez [Préparer les sites source et cible](#before-you-export), plus haut dans cet article.

#### Pour vérifier les fichiers de mappage d’un site

1. Accédez au répertoire qui contient les fichiers de mappage .csv générés par la commande `tsm sites import`. Par défaut :
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
2. Utilisez un éditeur de texte pour ouvrir un des fichiers.csv du répertoire `mappings` et effectuez les opérations suivantes.
    
    1. Vérifiez que les mappages sont corrects.
    2. Si une entrée contient des points d’interrogation (`???`), remplacez-les par une valeur valide.
        
        Pour une description des paramètres de chacun de ces fichiers, utilisez les tables dans [Mappage des références de contenu des fichiers](#map-file-reference) plus loin dans cet article.
    3. Enregistrez les modifications et préservez la mise en forme du fichier CSV.
    
    Répétez ce processus pour les fichiers .csv restants.

### Étape 4 : Importer les fichiers correctement mappés sur le site cible

Après avoir vérifié les mappages du site dans les fichiers .csv, vous pouvez importer les paramètres vers le nouveau site pour terminer le processus de migration.

1. Exécutez la commande suivante sur l’ordinateur Tableau Server cible :
    
    `tsm sites import-verified --import-job-dir <import-id-directory> --site-id <target-siteID>`
    
    Par exemple :
    
    `tsm sites import-verified --import-job-dir /var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_ff00_20180102022014457   --site-id new-site`
2. Lorsque le message de confirmation s’affiche, connectez-vous au nouveau site et vérifiez si tout a bien été importé comme prévu.

**Remarque** : les commandes `tsm sites import` et `tsm sites export` peuvent laisser un site dans un état verrouillé en cas d’erreur. Pour déverrouiller un site, utilisez la commande `tsm sites unlock`.

## Mappage des références de contenu des fichiers

Les tableaux suivants présentent les colonnes de chacun des fichiers de mappage créés lorsque vous exécutez la commande `tsm site import`.

### Nom de fichier CSV : mappingsDomainMapperForGroups

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Titre de la colonne</p></th><th><p>Modifiable&nbsp;?</p></th><th><p>Description</p></th></tr><tr><td><p>source_name</p></td><td><p>Non</p></td><td><p>Le nom d’un groupe d’utilisateurs sur le site source.</p></td></tr><tr><td><p>source_domain_name</p></td><td><p>Non</p></td><td><p>Le type de magasin d’identités sur le site source&nbsp;: soit <b>local</b> (pour le magasin d’identités local), soit un nom de domaine (pour un magasin d’identités externe Active Directory ou LDAP).</p></td></tr><tr><td><p>target_domain_name</p></td><td><p>Oui*</p></td><td><p>Le type de magasin d’identités sur le site cible&nbsp;: soit <b>local</b> pour un magasin d’identités local, soit un nom de domaine (comme example.com ou example.lan) pour un magasin d’identités externe Active&nbsp;Directory ou LDAP.</p><p>*Pour le groupe <span class="uicontrol">Tous les utilisateurs</span>, conservez le paramètre <b>local</b> de la valeur <b>target_domain_name</b>, même si votre serveur cible est configuré pour utiliser le magasin d’identités Active Directory. Le groupe <b>Tous les utilisateurs</b> est un groupe d’utilisateurs par défaut spécial qui doit exister sur chaque Tableau Server.</p></td></tr></tbody></table>

### Nom de fichier CSV : mappingsScheduleMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Titre de la colonne</p></th><th><p>Modifiable&nbsp;?</p></th><th><p>Description</p></th></tr><tr><td><p>source_name</p></td><td><p>Non</p></td><td><p>Les noms des programmations d’abonnement ou de l’extrait personnalisés et par défaut sur le site source.</p></td></tr><tr><td><p>source_scheduled_action_type</p></td><td><p>Non</p></td><td><p>Le type de programmation, soit <b>Actualiser l’extrait</b>, pour les actualisations des extraits, soit <b>Abonnements</b>, pour les envois d’abonnements sur le site source.</p></td></tr><tr><td><p>target_name</p></td><td><p>Oui</p></td><td><p>Les noms des programmations personnalisées sur le site cible. Vous pouvez modifier cette valeur. Par exemple, si la programmation est nommée <b>Mise à jour du vendredi</b> sur le site source, vous pouvez la renommer <b>Actualisation du vendredi</b> sur le site cible.</p></td></tr><tr><td><p>target_scheduled_action_type</p></td><td><p>Non*</p></td><td><p>Le type de programmation, soit <b>Actualiser l’extrait</b>, pour les actualisations des extraits, soit <b>Abonnements</b>, pour les envois d’abonnements sur le site cible.</p><p>*Dans le cas improbable où vous verriez des points d’interrogation (<code>???</code>) dans cette colonne, remplacez-les soit par <b>Actualiser l’extrait</b>, soit par <b>Abonnements</b>, en fonction de l’entrée que vous voyez dans <b>source_scheduled_action_type</b>.</p></td></tr></tbody></table>

### Nom de fichier CSV : mappingsSiteMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Titre de la colonne</p></th><th><p>Modifiable&nbsp;?</p></th><th><p>Description</p></th></tr><tr><td><p>source_url_namespace</p></td><td><p>Non</p></td><td><p>L’ID de site du site source.</p></td></tr><tr><td><p>target_url_namespace</p></td><td><p>Non</p></td><td><p>L’ID de site du site cible.</p></td></tr></tbody></table>

### Nom de fichier CSV : mappingsSystemUserNameMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Titre de la colonne</p></th><th><p>Modifiable&nbsp;?</p></th><th><p>Description</p></th></tr><tr><td><p>source_name</p></td><td><p>Non</p></td><td><p>L’attribut de nom d’utilisateur d’un utilisateur sur le site source.</p></td></tr><tr><td><p>source_domain_name</p></td><td><p>Non</p></td><td><p>Le type de magasin d’identités sur le site source : soit <b>local</b> (pour le magasin d’identités local), soit un nom de domaine (pour un magasin d’identités Active Directory ou LDAP) ou <span class="uicontrol">externe</span>.</p></td></tr><tr><td><p>target_name</p></td><td><p>Oui</p></td><td><p>L’attribut de nom d’utilisateurs des utilisateurs qui seront affectés au site cible lors de l’importation.</p><p>Vérifiez que tous les noms d’utilisateur de la liste existent sur le serveur cible et remplacez les points d’interrogation (<code>???</code>) par les noms d’utilisateur qui existent sur le serveur cible.</p><p>Vous ne pouvez pas créer de noms d’utilisateurs en ajoutant des lignes au fichier CSV. De même, vous ne pouvez pas supprimer les utilisateurs en supprimant des lignes.</p><p>Vous pouvez modifier un nom d’utilisateur dans la colonne <b>target_name</b> pour le différencier de son nom d’utilisateur source, tant que l’utilisateur existe déjà sur le serveur cible avec cet autre nom.</p><p>Par exemple, un utilisateur peut avoir une valeur <b>source_name</b> <b>agarcia@company.com</b> et une valeur <b>target_name</b> <b>ashleygarcia@company.com</b>.</p><p>Vous ne pouvez mapper un utilisateur du site source que sur un seul nom d’utilisateur du site cible.</p></td></tr><tr><td><p>target_domain_name</p></td><td><p>Oui</p></td><td><p>Le type de magasin d’identités sur le site cible&nbsp;: soit <b>local</b> (pour un magasin d’identités local), soit un nom de domaine (pour un magasin d’identités externe Active Directory ou LDAP).</p></td></tr></tbody></table>

### Nom du fichier CSV : MappingsScheduleRecurrenceMapperWithAutoCreation

Ce fichier n’a pas besoin de mise à jour.