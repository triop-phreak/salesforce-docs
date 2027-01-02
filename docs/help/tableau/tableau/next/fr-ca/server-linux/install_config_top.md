---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a7f6869a2c3abcef43fd09d00dda88746eb7b2be6af4f7a55034dfac60727ea
title: Installer et configurer Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdf93b782270b1790a9a5e111769f27189ed2e79ba46ded8e04424bff283f2af
description: Install and configure Tableau Server, including the initial node setup.
---
[Passer au contenu principal](#main-content)

# Installer et configurer Tableau Server

Les rubriques référencées au bas de cette page décrivent les étapes d’installation et de configuration de Tableau Server. Si vous installez un déploiement distribué (groupement), utilisez les étapes de cette rubrique pour installer le nœud initial. Ensuite, pour installer des nœuds supplémentaires, consultez [Installations Tableau Server distribuées et à haute disponibilité](https://help.tableau.com/v0.0/server-linux/fr-ca/distrib_ha.htm).

Après avoir exécuté l’installation, vous devez poursuivre la configuration en activant une licence, en enregistrant Tableau Server et en configurant divers paramètres tels que l’authentification.

## Autres méthodes d’installation

Il existe plusieurs méthodes alternatives que vous pouvez utiliser pour installer Tableau Server.

- Si vous souhaitez une procédure de démarrage rapide pour installer Tableau Server dans un environnement qui ne soit pas un environnement de production, consultez [Lancer l’installation](https://help.tableau.com/v0.0/server-linux/fr-ca/jumpstart.htm).
- Pour une procédure de bout en bout décrivant comment déployer une architecture de référence à quatre nœuds prête pour l’entreprise dans un centre de données à plusieurs niveaux, consultez le [Guide de déploiement de Tableau Server en entreprise](https://help.tableau.com/current/guides/enterprise-deployment/fr-ca/edg_intro.htm).
- Si vous installez Tableau Server dans un environnement sans connexion à Internet, consultez [Installation de Tableau Server dans un environnement déconnecté (air gap)](https://help.tableau.com/v0.0/server-linux/fr-ca/install_air_gapped.htm).
- Vous pouvez également installer Tableau Server sur diverses plates-formes de nuage. Consultez [Hébergement autonome du serveur Tableau dans un service de nuage public](https://help.tableau.com/v0.0/server-linux/fr-ca/ts_tableau_server_cloud_overview.htm).

## Validation de votre plan de déploiement de serveur

Avant de vous engager à installer un nouveau déploiement Tableau Server dans votre organisation, assurez-vous d’évaluer soigneusement vos options. Pour la plupart des organisations, Tableau Cloud fournira une solution d’analyse plus fiable, performante et rentable par rapport à l’auto-hébergement de Tableau Server. Pour plus d’informations sur la viabilité de Tableau Cloud pour votre organisation, consultez ce billet de blogue : [Should I move my analytics to the cloud?](https://www.tableau.com/fr-ca/blog/should-i-move-my-analytics-cloud)

Vous utilisez déjà Tableau Server et souhaitez migrer vers Tableau Cloud? Consultez [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm).

## Avant de commencer

Pour installer Tableau Server, vous devez avoir un ordinateur remplissant les critères de configuration matérielle minimale. Vous recevez un message d’information si votre ordinateur possède la configuration matérielle minimale requise, mais ne remplit pas les critères de configuration minimale recommandée. Dans ce cas, votre équipement informatique peut gérer une installation d’évaluation de Tableau mais ne convient pas à un environnement de production. Pour plus d’informations, consultez [Avant l’installation...](https://help.tableau.com/v0.0/server-linux/fr-ca/requ.htm).

## Procédure d’installation

La procédure suivante décrit comment installer Tableau Server sur un seul ordinateur. Utilisez cette procédure pour installer Tableau Server dans un déploiement sur un seul serveur. Utilisez cette procédure pour installer le nœud initial dans un déploiement multinœud de Tableau Server. Exécutez les étapes dans l’ordre séquentiel.

1. [Installer et initialiser TSM](https://help.tableau.com/v0.0/server-linux/fr-ca/setup.htm)
2. [Activer et enregistrer Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-ca/activate.htm)
3. [Configurer les paramètres du nœud initial](https://help.tableau.com/v0.0/server-linux/fr-ca/config_general.htm)
4. [Ajouter un compte Administrateur](https://help.tableau.com/v0.0/server-linux/fr-ca/startup.htm)
5. [Valider l’installation](https://help.tableau.com/v0.0/server-linux/fr-ca/validate_install_linux.htm)

## Autres articles de cette section