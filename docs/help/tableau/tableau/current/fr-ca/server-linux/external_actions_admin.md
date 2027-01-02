---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 118d16cb3096681fb01cdc6a29539f46edbba13585ae4035533cf65bc92c39b6
title: Configurer l’intégration du flux de travail des actions externes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05c1fb3417534751bf42d024397c1833e0c158cb46c299273bdc0f7a5d62533a
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer l’intégration du flux de travail Actions externes

**Remarque :** les actions externes dans Tableau s’appuient sur les fonctionnalités fournies par Salesforce Flow. La fonctionnalité envoie vos données sélectionnées à Salesforce Flow, qui s’exécute sur une infrastructure Salesforce distincte. L’utilisation de Salesforce Flow et d’autres produits et services Salesforce est soumise à votre accord avec Salesforce.

Pour plus d’informations sur l’utilisation de Actions externes, consultez [Intégrer Actions externes](https://help.tableau.com/current/pro/desktop/fr-ca/external_actions.htm).

## Éditions, rôles sur le site et autorisations requises

Pour configurer et utiliser des flux de travail Actions externes, vous et toute personne qui utilisera des flux de travail devez disposer de certains rôles et autorisations sur le site dans les éditions de Salesforce et Tableau qui prennent en charge Actions externes.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Produit</th><th>Éditions</th><th>Rôles sur le site et autorisations</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/fr-ca/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/fr-ca/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> ou <a href="https://www.tableau.com/fr-ca/products/server" target="_blank">Tableau Server</a>, version&nbsp;2022.3 ou une version ultérieure.</td><td><p><b>Pour créer ou modifier un flux de travail&nbsp;:</b> <a href="https://help.tableau.com/current/blueprint/fr-ca/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> or <a href="https://help.tableau.com/current/blueprint/fr-ca/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (can publish) site role, and permissions to edit and save workbooks (<a href="https://help.tableau.com/current/server-linux/fr-ca/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/fr-ca/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>Pour envoyer des données</b>&nbsp;:&nbsp;Fonctionnalité d’autorisation <img src="https://help.tableau.com/current/server-linux/fr-ca/Img/perms_downloadsumdata_icon.png" alt=""> Télécharger les données résumées</p><p><b>Pour utiliser un flux de travail&nbsp;:</b> N’importe quel rôle sur le site</p></td></tr><tr><td>Salesforce</td><td>Éditions Essentials, Professional, Enterprise, Performance, Unlimited ou Developer (consultez <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Éditions Salesforce</a>)</td><td><p><b>Pour créer ou modifier un flux de travail&nbsp;:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Gérer les autorisations de flux</a></p><p><b>Pour utiliser un flux</b>&nbsp;: <a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Exécuter l’autorisation de flux</a> ou le <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">paramètre Utilisateur du flux sur la page de détails de l’utilisateur</a> ou le paramètre <i>Remplacer le comportement par défaut et restreindre l’accès aux profils activés ou aux ensembles d’autorisations</i> dans le nœud Flux (voir <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">Comment fonctionne la sécurité du flux?</a>)</p></td></tr></tbody></table>

## Exigences de déploiement pour Actions externes

Pour utiliser l’extension de flux de travail Actions externes, l’administrateur Salesforce doit [créer une application connectée](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) dans Salesforce pour Tableau Server.

De plus, le domaine du site Tableau Server ou Tableau Cloud où l’extension sera déployée doit être ajouté à la [liste d’autorisations Salesforce Cross-Origin Resource Sharing (CORS)](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Activer ou désactiver Actions externes

Dans Tableau 2022.3 et versions ultérieures, la fonctionnalité Actions externes de Tableau est activée par défaut. Pour désactiver la fonctionnalité, vous pouvez utiliser l’interface de ligne de commande (CLI) de Tableau Services Manager (TSM) ou configurer les paramètres au niveau du site.

### Utiliser l’interface en ligne de commande TSM

[Utilisez l’interface en ligne de commande de TSM](https://help.tableau.com/current/server/fr-ca/tsm.htm) pour définir une valeur pour la clé de configuration `vizqlserver.workflow_objects_enabled` pour `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

Après avoir modifié la valeur de la clé de configuration, assurez-vous d’appliquer la modification à l’aide de la commande `tsm pending-changes apply`. Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cette option ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-ca/cli_pending-changes.htm#pending-changes-apply).

### Modifier les paramètres au niveau du site

Pour plus d’informations sur la personnalisation des paramètres au niveau du site dans Tableau Server, consultez [Référence des paramètres du site](https://help.tableau.com/current/server/fr-ca/sites_add.htm).