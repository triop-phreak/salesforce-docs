---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94894acee573c71d48917c35b39c7bd04aaefa3fcd0305b8e8f4a5b33e2b3d21
title: Création de flux Tableau Prep
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7910c585085a53de5d7f859bfda9b6e418c933732882e8922d1cdd4f20c53d11
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Passer au contenu principal](#main-content)

# Création de flux Tableau Prep

Le processus Création de flux Tableau Prep fournit l’expérience interactive de flux Prep dans le navigateur, permettant aux utilisateurs de créer et de modifier des flux sur Tableau Server afin de nettoyer et préparer des données. Pour plus d’informations, consultez [Créer et modifier des flux publiés sur le Web](https://help.tableau.com/current/server-linux/fr-ca/web_author_flows.htm). Ce processus a été ajouté dans la version 2020.4.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus Tableau Prep Flow Authoring est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus Tableau Prep Flow Authoring se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Le processus Création de flux Tableau Prep est activé par défaut. Il utilise ces composants :

- **Service Tableau Prep Minerva :** utilisé par le processus Création de flux Tableau Prep pour interroger les sources de données. Par défaut, il est activé automatiquement sur un nœud où le processus Création de flux Tableau Prep est activé.
- **Moteur de données :** le moteur de données crée les extraits de données et traite les requêtes. Par défaut, il est activé automatiquement sur un nœud où le processus Création de flux Tableau Prep est activé.
- **Passerelle :** le processus de passerelle gère toutes les requêtes adressées à Tableau Server à partir des navigateurs, de Tableau Desktop et d’autres clients. Par défaut, il est activé automatiquement sur un nœud où le processus Création de flux Tableau Prep est activé.

## Recommandations relatives aux performances et à l’évolutivité

La création de flux Tableau Prep peut exiger beaucoup de ressources de processeur et de mémoire. Il est recommandé de surveiller le serveur et d’ajuster votre déploiement au besoin en isolant la création de flux sur un nœud distinct ou en ajoutant des ressources serveur.

### Isoler le flux de création sur un nœud distinct

L’exécution du processus Création de flux Tableau Prep sur un nœud distinct isole les flux de travail de création de flux des autres charges de travail Tableau. Si vous avez un serveur occupé par de nombreuses actualisations d’extraits, et par de nombreuses modifications et consultations de visualisations, et que vous ne voulez pas perturber cette charge de travail, il est recommandé d’isoler la création de flux Prep sur son propre nœud serveur. Cela signifie que toutes les modifications de flux sont dirigées vers un nœud dédié. Pour plus d’informations, consultez [Configurer les nœuds](https://help.tableau.com/current/server-linux/fr-ca/config_nodes.htm).

**Remarque :** la création Web Prep utilise des services partagés tels que le serveur d’applications (VizPortal), le référentiel PostgreSQL, le serveur de cache et Hyper. Si ces services sont déjà à pleine capacité, ils peuvent également avoir besoin de ressources supplémentaires en raison de la charge supplémentaire de la création Web Prep. Pour que la création Web Prep fonctionne, le serveur de cache doit être exécuté sur son nœud de configuration portant le plus petit numéro. Par exemple, si le serveur de cache est configuré sur les nœuds 2, 3 et 4, mais est indisponible sur le nœud 2, la création Web Prep ne fonctionnera pas. Pour plus de détails, consultez [Le serveur de cache ne fonctionne pas dans le nœud portant le plus petit numéro](https://help.salesforce.com/s/articleView?id=003962421&type=1) dans la base de connaissances.

Si vous exécutez Tableau Server sur un groupement multinœuds, vous pouvez dédier un ou plusieurs nœuds à l’exécution du gestionnaire de processus en arrière-plan. À l’aide du gestionnaire de processus en arrière-plan, vous pouvez isoler les charges de travail d’arrière-plan telles que Tableau Prep Conductor de toutes vos charges de travail interactives telles que la création de flux Prep et VizQL Server. Pour plus d’informations, consultez [Processus du gestionnaire de processus en arrière-plan Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_process_backgrounder.htm) et [Gestion de la charge de travail via les rôles de nœuds](https://help.tableau.com/current/server-linux/fr-ca/server_node_roles.htm).

Pour les déploiements principaux et basés sur les utilisateurs, il est fortement recommandé qu’au moins un nœud soit dédié aux flux pour de meilleures performances. Bien que vous puissiez exécuter des flux sur n’importe quel cœur de serveur sous licence, les achats de cœurs de ressources supplémentaires doivent uniquement exécuter Tableau Prep Conductor, et non extraire des actualisations ou des processus VizQL.

### Ajouter des ressources

À mesure que vous avez besoin de ressources supplémentaires, nous vous recommandons d’ajouter d’autres nœuds à votre environnement serveur. Lors de la programmation de vos nœuds, plusieurs facteurs peuvent influencer votre décision sur la quantité de matériel supplémentaire que vous devez allouer.

 Les principaux facteurs à considérer lors de la programmation de vos nœuds sont :

- Le nombre d’utilisateurs simultanés ou de sessions simultanées que vous anticipez pendant les heures de pointe. Le nombre de sessions simultanées par utilisateur peut être défini à l’aide de l’option TSM `maestro.sessionmanagement.maxConcurrentSessionPerUser`. Consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm) pour plus d’informations.
- Le nombre de nœuds des données entrantes que vos flux ont en moyenne et la quantité de données qu’ils gèrent. La limite maximale d’échantillonnage des lignes peut être définie à l’aide de l’option TSM `maestro.app_settings.sampling_max_row_limit`. Consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm) pour plus d’informations.
- La complexité des flux en cours de création et le nombre de nœuds. Les types de nœuds tels que les jointures, les unions, les agrégations et les permutations auront, en général, besoin de davantage de ressources.

### Offres de licences supplémentaires

Des licences supplémentaires pour Gestion des données et Advanced Management sont requises pour la configuration des nœuds.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>OFFRE</th><th>Vous permet de&nbsp;:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Gestion des données</span></td><td><p>Configurez un nœud pour exécuter uniquement des flux ou configurez un nœud pour exécuter tous les travaux à l’exception des flux. Tableau Prep Conductor doit être exécuté sur le nœud.</p><p>La licence <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> inclut Tableau Prep Conductor, qui vous permet de planifier et de suivre les flux. La licence est destinée à un seul déploiement de Tableau Server, qui peut être basé sur les rôles ou sur le cœur.</p><p>Avec le rôle Creator, <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> n’est pas requis pour créer et modifier des flux directement sur votre serveur.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Configurez où les différents types de charges de travail sont traités via des règles de nœud. Par exemple, vous pouvez exécuter des flux sur un nœud et des abonnements et des alertes sur un autre nœud.</td></tr></tbody></table>

## Topologie et configuration

Pour assurer la haute disponibilité lors de la création de flux Tableau Prep, configurez deux instances du processus Création de flux Tableau Prep sur les nœuds lors de son activation.

Voici un exemple de configuration à deux nœuds :

![Exemple de configuration à deux nœuds](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_flow_authoring_config2.png)

Voici un exemple de page d’état pour une configuration à deux nœuds :

![Exemple de page d’état pour une configuration à deux nœuds](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_flow_authoring_status2.png)

Voici un exemple de configuration à quatre nœuds :

![Exemple de configuration à deux nœuds](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_flow_authoring_config4.png)

Voici un exemple de page d’état pour une configuration à quatre nœuds :

![Exemple de page d’état pour une configuration à deux nœuds](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_flow_authoring_status4.png)