---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bac9f38f00db5377f5698b8d394e5561c33848c9d7bf2f1a349791d77e7d0c7
title: Installer et configurer Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/fr-fr/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e84fddfea952807392af4257ced902bc927e9c6b6778313b232698edb6533a5
description: Install and configure Tableau Server, including the initial node setup.
---
[Passer au contenu principal](#main-content)

# Installer et configurer Tableau Server

Les rubriques référencées au bas de cette page décrivent les étapes d’installation et de configuration de Tableau Server. Si vous installez un déploiement distribué (cluster), utilisez les étapes de cette rubrique pour installer le nœud initial. Ensuite, pour installer des nœuds supplémentaires, consultez [Installations Tableau Server distribuées et à haute disponibilité](https://help.tableau.com/current/server/fr-fr/distrib_ha.htm).

Après avoir exécuté l’installation, vous devez poursuivre la configuration en activant une licence, en enregistrant Tableau Server et en configurant divers paramètres tels que l’authentification.

## Quelle version pour l’installation ou la mise à niveau ?

Depuis la version 2019.4.0 de Tableau Server sous Windows, un nouveau programme d’installation est utilisé pour installer et mettre à niveau Tableau Server. Si vous installez ou mettez à niveau **à** la version 2019.3.x ou une version antérieure, consultez l’Aide de Tableau Server 2019.3 pour obtenir des instructions.

## Autres méthodes d’installation

Il existe plusieurs méthodes alternatives que vous pouvez utiliser pour installer Tableau Server.

- Si vous souhaitez une procédure de démarrage rapide pour installer Tableau Server dans un environnement qui ne soit pas un environnement de production, consultez [Lancer l’installation](https://help.tableau.com/current/server/fr-fr/jumpstart.htm).
- Les rubriques décrites dans cette section d’installation décrivent comment installer Tableau Server sur Windows en utilisant le programme d’installation interactif. Si vous souhaitez installer Tableau Server en utilisant une ligne de commande, consultez [Installation automatisée de Tableau Server](https://help.tableau.com/current/server/fr-fr/automated_install_windows.htm).
- Si vous installez Tableau Server dans un environnement sans connexion à Internet, consultez [Installation de Tableau Server dans un environnement déconnecté (air gap)](https://help.tableau.com/current/server/fr-fr/install_air_gapped.htm).
- Vous pouvez également installer Tableau Server sur diverses plates-formes de cloud. Consultez [Auto-héberger Tableau Server dans un service de cloud public](https://help.tableau.com/current/server/fr-fr/ts_tableau_server_cloud_overview.htm).

## Validation du plan de déploiement de votre serveur

Avant de valider l’installation d’un nouveau déploiement de Tableau Server dans votre organisation, veillez à évaluer vos options avec soin. Pour la plupart des organisations, Tableau Cloud fournit une solution analytique plus fiable, plus performante et plus économique par rapport à une instance auto-hébergée de Tableau Server. Pour des informations sur la viabilité de Tableau Cloud pour votre organisation, consultez ce billet de blog, [Devrais-je déplacer mon analytique vers le cloud ?](https://www.tableau.com/fr-fr/blog/should-i-move-my-analytics-cloud)

Vous utilisez déjà Tableau Server et vous souhaitez migrer vers Tableau Cloud ? Consultez le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm).

## Avant de commencer

Pour installer Tableau Server, vous devez avoir un ordinateur remplissant les critères de configuration matérielle minimale. Vous recevez un message d’information si votre ordinateur possède la configuration matérielle minimale requise, mais ne remplit pas les critères de configuration minimale recommandée. Dans ce cas, votre équipement informatique peut gérer une installation d’évaluation de Tableau mais ne convient pas à un environnement de production. Pour plus d’informations, consultez [Avant l’installation...](https://help.tableau.com/current/server/fr-fr/requ.htm).

## Procédure d’installation

La procédure suivante décrit comment installer Tableau Server sur un seul ordinateur. Utilisez cette procédure pour installer Tableau Server dans un déploiement sur un seul serveur. Utilisez cette procédure pour installer le nœud initial dans un déploiement multinœud de Tableau Server. Exécutez les étapes dans l’ordre séquentiel.

1. [Installer TSM](https://help.tableau.com/current/server/fr-fr/setup.htm)
2. [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server/fr-fr/activate.htm)
3. [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server/fr-fr/config_general.htm)
4. [Ajouter un compte Administrateur](https://help.tableau.com/current/server/fr-fr/startup.htm)

## Autres articles de cette section