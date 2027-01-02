---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e509bbd4b9ffa4cc44f780deccd511d7160b81434d91b918e55f0b1688947e38
title: Configurer l’intégration du flux de travail des actions externes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3e70b78b990f0bea2b49fb8ca3a89b673359c90e51a027c51624c1ded797eee
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer l’intégration du workflow Actions externes

**Remarque :** les actions externes dans Tableau s’appuient sur des fonctionnalités fournies par Salesforce Flow.La fonctionnalité envoie les données que vous avez sélectionnées à Salesforce Flow, lequel s’exécute sur une infrastructure Salesforce distincte.L’utilisation de Salesforce Flow et d’autres produits et services Salesforce est soumise au contrat que vous avez conclu avec Salesforce.

Pour plus d’informations sur l’utilisation de Actions externes, consultez [Intégrer Actions externes](https://help.tableau.com/current/pro/desktop/fr-fr/external_actions.htm).

## Exigences relatives aux éditions, aux rôles sur le site et aux autorisations

Pour configurer et utiliser les workflows Actions externes, vous-même et toute personne appelée à utiliser des workflows devez disposer de certains rôles sur le site et autorisations dans les éditions de Salesforce et Tableau qui prennent en charge Actions externes.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Produit</th><th>Éditions</th><th>Rôles sur le site et autorisations</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/fr-fr/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/fr-fr/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> ou <a href="https://www.tableau.com/fr-fr/products/server" target="_blank">Tableau Server</a> versions 2022.3 ou ultérieures</td><td><p><b>Pour créer ou modifier un workflow&nbsp;:</b> le rôle sur le site <a href="https://help.tableau.com/current/blueprint/fr-fr/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> ou <a href="https://help.tableau.com/current/blueprint/fr-fr/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (peut publier) et autorisations pour modifier et enregistrer des classeurs (<a href="https://help.tableau.com/current/server-linux/fr-fr/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/fr-fr/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>Pour envoyer des données&nbsp;</b>: capacité d’autorisation Télécharger les données résumées <img src="https://help.tableau.com/current/server-linux/fr-fr/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>Pour utiliser un workflow&nbsp;:</b> tout rôle sur le site</p></td></tr><tr><td>Salesforce</td><td>Édition Essentials, Professional, Enterprise, Performance, Unlimited ou Developer (voir <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Éditions Salesforce</a>)</td><td><p><b>Pour créer ou modifier un flux&nbsp;:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Autorisation Gérer les flux</a></p><p><b>Pour utiliser un flux&nbsp;:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Autorisation Exécuter les flux</a> ou <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">Paramètre Utilisateur du flux dans la page de détails de l’utilisateur</a> ou <i>Remplacer le comportement par défaut et restreindre l’accès aux profils activés ou au paramètre des ensembles d’autorisations</i> dans le nœud de flux (consultez <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">Comment fonctionne la sécurité du flux&nbsp;?</a>)</p></td></tr></tbody></table>

## Exigences de déploiement pour Actions externes

Pour utiliser l’extension Actions externes de workflow, l’administrateur Salesforce doit [créer une application connectée](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) dans Salesforce pour Tableau Server.

De plus, le domaine du site Tableau Server ou Tableau Cloud où l’extension sera déployée doit être ajouté à la [Liste d’autorisations CORS Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Activer ou désactiver Actions externes

Dans Tableau 2022.3 et versions ultérieures, la fonctionnalité Actions externes de Tableau est activée par défaut.Pour désactiver la fonctionnalité, vous pouvez utiliser l’interface en ligne de commande (CLI) de Tableau Services Manager (TSM) ou configurer des paramètres au niveau du site.

### Utiliser l’interface en ligne de commande TSM

[Utilisez l’interface de ligne de commande TSM](https://help.tableau.com/current/server/fr-fr/tsm.htm) pour définir la valeur de la clé de configuration `vizqlserver.workflow_objects_enabled` sur `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

Après avoir modifié la valeur de la clé de configuration, assurez-vous d’appliquer la modification à l’aide de la commande `tsm pending-changes apply`.Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu.Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage.Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage.Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite.Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-fr/cli_pending-changes.htm#pending-changes-apply).

### Modifier les paramètres au niveau du site

Pour plus d’informations sur la personnalisation des paramètres au niveau du site dans Tableau Server, consultez [Référence des paramètres de site](https://help.tableau.com/current/server/fr-fr/sites_add.htm).