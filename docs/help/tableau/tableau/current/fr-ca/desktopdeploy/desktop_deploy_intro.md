---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee40583a042e7bbb6d0535a52a102c305e3a8bb8fa6e93126b92af51baec6cf0
title: Avant l’installation
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddf35a4be60659f80be3a23187cbaa86ce4b475531f6eaf7d475886575e1c4d7
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Avant l’installation

Cet article présente les informations que vous devez connaître avant d’installer Tableau Desktop, Tableau Prep Builder, Tableau Reader, ou Tableau Public pour vous-même ou d’autres utilisateurs de votre entreprise.

> [!IMPORTANT]
> 
> **Important :** n’installez pas Tableau Prep Builder et Tableau Server sur le même ordinateur. Cependant, nous vous recommandons d’installer Tableau Prep Builder sur le même ordinateur que Tableau Desktop.

## Configuration système requise

Vous pouvez installer Tableau Desktop, Tableau Prep Builder, Tableau Reader ou Tableau Public sur un ordinateur Windows ou un ordinateur Mac. Tous les ordinateurs sur lesquels vous déployez les produits Tableau doivent répondre à la configuration système minimale requise, notamment les systèmes d’exploitation pris en charge, la capacité mémoire requise et les environnements virtuels pris en charge.

Voir les spécifications techniques pour :

- [Tableau Desktop](https://www.tableau.com/fr-ca/products/techspecs#desktop)
- [Tableau Prep](https://www.tableau.com/fr-ca/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/fr-ca/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/fr-ca/products/techspecs#reader)

### Prise en charge d’Apple Silicon

Depuis la version 2024.2, Tableau Desktop et Tableau Prep Builder prennent en charge le format natif d’Apple Silicon. Avant de déployer les packages d’installation de Tableau Desktop ou Tableau Prep Builder pour Apple Silicon, consultez les articles suivants de la base de connaissances :

- [Prise en charge du format natif d’Apple Silicon pour Tableau Desktop, Prep, Reader et Public](https://help.salesforce.com/s/articleView?id=002234045&type=1)
- [Certains connecteurs de base de données sont manquants dans la version Apple Silicon de Tableau Desktop et dans Prep Builder](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [Les versions Apple Silicon (ARM) et Intel Mac de Tableau Prep Builder ne peuvent pas s’exécuter simultanément](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**Remarque** : Les programmes d’installation Apple Silicon pour Tableau Desktop et Tableau Prep Builder ne prennent pas en charge l’activation hors ligne pour le moment. Cette fonctionnalité est prévue dans une prochaine version. Si vous devez effectuer l’activation hors ligne, utilisez les programmes d’installation compatibles Intel.

## Clés de produit et gestion des licences

Pour déployer Tableau Desktop ou Tableau Prep Builder, vous devez acheter une licence Creator ou disposer d’un rôle Creator existant sur Tableau Server et Tableau Cloud. Pour acheter une licence de créateur, consultez [Acheter Tableau](https://buy.tableau.com/fr-ca/).

Lorsque vous achetez une licence Creator, elle active à la fois Tableau Desktop et Tableau Prep Builder et inclut une licence Creator pour Tableau Server ou Tableau Cloud. Après votre achat, vous recevez un courriel de bienvenue qui détaille la procédure de téléchargement et d’installation du logiciel.

Si vous êtes dans un environnement avec Tableau Cloud ou Tableau Server où Gestion des licences basée sur la connexion est utilisé, consultez [Trouver votre clé de produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_product_key.htm).[](https://help.tableau.com/current/server/fr-ca/license_lblm.htm)

Tableau fournit les outils suivants pour vous aider à suivre et à gérer les licences et leur utilisation dans votre entreprise. Selon que vous utilisiez des clés produit ou Gestion des licences basée sur la connexion, vous devez choisir l’outil approprié fourni par Tableau pour vous aider à suivre et gérer l’attribution des licences. Pour plus d’informations sur la gestion des licences, reportez-vous à [Gérer l’utilisation des licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_reporting_admin.htm).

Si vous étudiant ou enseignant, vous pouvez demander une licence gratuite d’un an. Pour plus d’informations, rendez-vous sur la page [Programmes académiques](https://www.tableau.com/fr-ca/academic).

Tableau Reader, Tableau Desktop Free Edition et Tableau Desktop Public Edition sont gratuits et leur utilisation ne nécessite pas de licence.

## Ports et accès Internet

Tableau Desktop, Tableau Reader, Tableau Desktop Public Edition et Tableau Prep Builder ont été conçus pour fonctionner avec un accès Internet et utilisent des ports communs (80 et 443). Par exemple, Tableau Desktop a besoin d’un accès Internet pour charger les vues cartographiques, les pages Web dans les tableaux de bord, et pour traiter les demandes de licence.

Si Tableau n’a pas d’accès Internet direct, assurez-vous que les domaines requis sont accessibles et que les paramètres du pare-feu sur cet ordinateur ainsi que sur le réseau de votre organisation sont configurés pour autoriser cet accès Internet. Votre administrateur réseau devra peut-être configurer les paramètres de pare-feu et de proxy.

Si le domaine d’octroi de licences est bloqué, le processus d’activation de la licence vous invite à une activation hors ligne, ce qui nécessite un accès à Internet à l’aide d’un autre ordinateur personnel. Si Tableau Desktop a été activé hors ligne, le processus de mise à niveau nécessite une clé produit mise à jour. Pour plus d’informations, consultez la section « Activer Tableau Desktop hors ligne (si nécessaire) » dans [Installer depuis l’interface utilisateur](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_download_and_install.htm).

Pour plus de détails, consultez [Adresses, proxy et ports requis](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_proxy.htm).

## Environnements proxy

Tableau Prep Builder ne prend pas en charge un proxy avec une authentification proxy directe ou manuelle. Consultez [Prise en charge de l’environnement proxy](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_proxy.htm#proxy).

## Nombre de versions installées

Plusieurs versions de Tableau Desktop et Tableau Prep Builder peuvent être installées côte à côte.

Les éléments installés qui sont partagés par chaque version, tels que les actions de types de fichiers, les entrées de registre, etc., ne sont pas classés par version, ils sont donc affectés à la dernière version du produit qui a été installée.

Vous ne pouvez installer qu’une seule version de Tableau Public à la fois.

### Résolution des problèmes d’installation de Tableau Desktop Free Edition

Si vous tentez d’installer Tableau Desktop Free Edition sur un ordinateur qui disposait précédemment d’une version sous licence utilisant la gestion des licences basée sur la connexion (LBLM), il se peut que vous ne voyiez pas l’option d’installation de la version Free Edition. Dans ce cas, vous devez désactiver la LBLM sur votre ordinateur avant d’installer Tableau Desktop Free Edition.

## Configuration de SSL

Tableau Desktop et Prep Builder nécessitent un fichier de chaîne pour se connecter à une instance de Tableau Server compatible SSL. Pour vous connecter à un serveur qui utilise SSL, vous devez vous assurer que le certificat racine requis est installé sur l’ordinateur où Tableau Desktop et Prep Builder sont installés.

Pour plus d’informations, consultez [Configurer SSL](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_ssl.htm).

## Pilotes de base de données

> [!IMPORTANT]
> 
> **Important :** Tableau Prep Builder n’est disponible qu’en 64 bits. Si vous avez déjà installé des pilotes 32 bits, vous devrez installer la version 64 bits de ces pilotes pour vous connecter à vos données avec Tableau Prep Builder.

Tableau utilise des connecteurs pour se connecter à différentes bases de donnes, et certains connecteurs ont besoin de pilotes pour communiquer avec ces bases de données. En matière de pilotes, l’approche la plus simple consiste à installer Tableau puis à essayer de se connecter aux données.

Tableau vous informe lors de votre première tentative de connexion en affichant une boîte de dialogue de ce type :

![Alerte indiquant que l’utilisateur doit télécharger un pilote pour utiliser le connecteur.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/NeedDriver.PNG)

Si cette erreur apparaît, cliquez sur le bouton Téléchargement de pilotes pour accéder à la page [Téléchargements de pilotes](http://www.tableau.com/fr-ca/support/drivers) sur le site Web de Tableau. Suivez les instructions pour que votre connecteur obtienne le pilote nécessaire.

Tableau Prep Builder nécessite un pilote spécifique pour se connecter à une base de données Oracle. Pour télécharger le pilote correct, dans la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers#oracle), faites défiler jusqu’au bas de la page et localisez le pilote pour **Tableau Prep Builder : <_version_\>** afin de l’installer.

Pour plus d’informations sur les différents connecteurs pris en charge par Tableau Desktop, consultez [Exemples de connecteurs](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#exampleconnections_overview.htm) dans l’aide.

## Compatibilité

Vous pouvez rencontrer des problèmes de compatibilité de fichiers lorsque vous essayez de partager des fichiers entre différentes versions de Tableau Desktop et entre Tableau Desktop et Tableau Server et Tableau Cloud. Assurez-vous que la version de Tableau Desktop que vous installez ainsi que les mises à jour suivantes sont compatibles avec la version de Tableau Server utilisée. Par exemple, vous ne pouvez pas publier sur Tableau Server à partir de Tableau Desktop si votre version de Tableau Desktop est plus récente que votre version de Tableau Server.

Pour plus d’informations, consultez la section [Compatibilité des versions de Tableau](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_version_compat_top.htm).

## Gestion des mises à jour (Tableau Desktop uniquement)

Par défaut, Tableau Desktop installe les versions mineures (versions de maintenance) lorsqu’elles deviennent disponibles.

Pour mieux contrôler la version de Tableau Desktop installée pour les utilisateurs, vous pouvez désactiver la fonction de mise à jour de produits pour vos utilisateurs. Vous pouvez également contrôler la version de Tableau Desktop vers laquelle vos utilisateurs effectueront la mise à jour.

Vous pouvez désactiver les mises à jour de produits pour chaque instance de Tableau Desktop pendant le processus d’installation depuis la page de personnalisation sur le programme d’installation (Windows) ou en incluant une option de ligne de commande. Ceci désactive également la fonctionnalité Rechercher les mises à jour de produits qui permet aux utilisateurs de rechercher et d’installer les mises à jour de maintenance de Tableau Desktop les plus récentes sur leur ordinateur à tout moment. Si Tableau Desktop est déjà installé, vous pouvez déployer une mise à jour de registre (ou une mise à jour du fichier .plist pour Mac) sur les clients Tableau Desktop existants pour gérer les mises à jour.

Pour plus d’informations sur le contrôle des mises à jour de produits pour vos utilisateurs, consultez [Contrôler les mises à jour des produits pour Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_product_updates_admin.htm).

## Gestion de la récupération de fichiers

En cas de panne, Tableau Desktop et Tableau Prep Builder créent et enregistrent automatiquement une version récupérée de votre travail en cours.

Tableau Desktop enregistre automatiquement les classeurs de votre utilisateur à des intervalles de quelques minutes et enregistre la version récupérée du classeur au même emplacement que le fichier d’origine ou dans le dossier Mon référentiel Tableau /Classeurs de l’utilisateur en tant que fichier de récupération de classeur Tableau (.twbr). Les nouveaux classeurs sont enregistrés sous le nom « Book1 » suivi d’un ID numérique.

Tableau Prep Builder (version 2020.3.3 et versions ultérieures) enregistre automatiquement votre fichier de flux chaque fois qu’il est modifié. En cas de panne ou d’arrêt inattendu, la version récupérée du fichier est stockée dans le dossier Mon référentiel Tableau Prep/Flux récupérés de l’utilisateur sous le même nom, en tant que fichier Tableau Flow Recovery (.tflr). Les nouveaux flux sont enregistrés sous le nom « Flow1 ».

La fonctionnalité de récupération de fichiers est activée par défaut. Les utilisateurs de Tableau Desktop peuvent activer et désactiver cette option depuis le menu Aide sous Paramètres et performances > Activer l’enregistrement automatique. Si vous souhaitez désactiver cette fonction pendant l’installation, vous pouvez modifier le paramètre de la propriété `AUTOSAVE`. Dans ce cas, l’option de menu Activer l’enregistrement automatique ne sera pas disponible pour l’utilisateur.

Les utilisateurs de Tableau Prep Builder ne peuvent pas désactiver et activer cette fonctionnalité. Au lieu de cela, les administrateurs peuvent désactiver la fonctionnalité pendant l’installation en modifiant le paramètre de la propriété `AUTOSAVE`.

Cette fonctionnalité peut également être désactivée pour Tableau Desktop et Tableau Prep Builderpar un administrateur après l’installation. Pour plus d’informations, consultez [Désactiver la récupération de fichiers](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_setting_changes.htm#autosave_off).

## Autres articles de cette section