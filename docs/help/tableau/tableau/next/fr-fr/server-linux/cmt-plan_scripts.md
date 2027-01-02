---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7932f6a4cafa749263e5198149e2d49c8d56a0803712c85cb7bfde386df7fc0d
title: "Plans de migration : Scripts de migration"
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 712324b1064a2f4a846f9c8867e3a7774089cef446a20c91d73810f6b67992fd
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Plans de migration : Scripts de migration

L’étape suivante de création d’un plan de migration dans Tableau Content Migration Tool consiste à créer tous les scripts que vous souhaitez exécuter avec votre plan avant ou après la migration.

## Étape 1 : Avant la migration

La section Run Pre Migration de l’écran est dédiée aux scripts qui s’exécuteront avant la migration.

![Paramètres permettant d’activer l’exécution de la pré-migration.](/tableau/next/fr-fr/server-linux/fr-fr/Img/cmt-plan-script-pre.png)

Chaque zone comporte une icône d’aide qui vous permet d’obtenir des informations en déplaçant votre curseur dessus. Pour commencer avec vos scripts de pré-migration, sélectionnez Enable, ce qui activera ensuite les champs ci-dessous.

#### Working Directory

Il s’agit du répertoire de travail du script. Le répertoire par défaut est le même dossier que le plan de migration. Cliquez sur le bouton Parcourir pour sélectionner un autre dossier. Le bouton Reset restaure le dossier du plan de migration actuel en tant que répertoire de travail.

#### Run

Ce menu déroulant vous permet de choisir d’exécuter un script personnalisé ou un exécutable avec des paramètres.

#### Command Executable

Si vous avez sélectionné Executable with Parameters dans le menu Run , ce champ s’affiche. Il s’agit du chemin d’accès de l’exécutable de la commande à exécuter avant la migration. Tapez-le directement ou utilisez le bouton Parcourir pour trouver l’exécutable. Ce champ est obligatoire.

#### Command Parameters

Si vous avez sélectionné Executable with Parameters dans le menu déroulant Exécuter, ce champ apparaîtra. Entrez ici les paramètres de la ligne de commande à utiliser avec l’exécutable de la commande.

#### Script

Si vous avez sélectionné Custom script dans le menu Exécuter, saisissez ici votre script de pré-migration. Il sera exécuté sous la forme d’un fichier \*.cmd. Ce champ est obligatoire.

## Étape 2 : Après le déploiement

La moitié Run Post Migration de l’écran est dédiée aux scripts qui s’exécuteront après la migration.

![Interface de configuration de scripts post-migration avec des champs pour l’exécutable et les paramètres.](/tableau/next/fr-fr/server-linux/fr-fr/Img/cmt-plan-script-post.png)

Chaque zone comporte une icône d’aide qui vous permet d’obtenir des informations en déplaçant votre curseur dessus. Pour commencer avec vos scripts de post-migration, sélectionnez Enable, ce qui activera ensuite les champs ci-dessous.

#### Working Directory

Il s’agit du répertoire de travail du script. Le répertoire par défaut est le même dossier que le plan de migration. Cliquez sur le bouton Parcourir pour sélectionner un autre dossier. Le bouton Reset restaure le dossier du plan de migration actuel en tant que répertoire de travail.

#### Run

Ce menu déroulant vous permet de choisir d’exécuter un script personnalisé ou un exécutable avec des paramètres.

#### Command Executable

Si vous avez sélectionné Executable with Parameters dans le menu Run , ce champ s’affiche. Il s’agit du chemin d’accès de l’exécutable de la commande à exécuter avant la migration. Tapez-le directement ou utilisez le bouton Parcourir pour trouver l’exécutable. Ce champ est obligatoire.

#### Paramètres de commande

Si vous avez sélectionné Executable with Parameters dans le menu Run , ce champ s’affiche. Entrez ici les paramètres de la ligne de commande à utiliser avec l’exécutable de la commande.

#### Script

Si vous avez sélectionné Custom script dans le menu Run , saisissez ici votre script de post-migration. Il sera exécuté sous la forme d’un fichier \*.cmd. Ce champ est obligatoire.

## Étape 3 : Passage à l’étape suivante

Une fois que vous êtes prêt, cliquez sur Next.

![Une icône Next.](/tableau/next/fr-fr/server-linux/fr-fr/Img/cmt-icon-next.png)

## Qui peut le faire ?

Utilisateur de site Tableau avec un rôle Explorer ou supérieur. Pour migrer un contenu, vous devez disposer des fonctionnalités **Afficher** et **Télécharger/Enregistrer une copie** pour les classeurs du site source, et des fonctionnalités **Afficher** et **Publier** pour les projets cibles sur le site de destination. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/v0.0/server-linux/fr-fr/permissions.htm).