---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e12ed7c3a9a2fcd8bf24389744219339abc55f872a275fc6dcfd9f5944b6cacc
title: Planification de votre déploiement Data Connect
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/fr-ca/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af130685d8fbee843c2ff8b19a771e647b9683b530202ed60b746ad7992d6a3c
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Planification de votre déploiement Data Connect

Depuis septembre 2025, Tableau Data Connect n’est plus disponible pour les nouveaux déploiements. Nous recommandons aux clients existants de migrer leur déploiement Data Connect vers [Private Connect](https://help.tableau.com/current/online/fr-ca/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/fr-ca/data_fresh_sync_section.htm). Data Connect sera retiré prochainement.

Data Connect est un service d’abonnement payant disponible pour les clients Tableau Cloud Enterprise et Tableau+. Après avoir acheté Data Connect, l’administrateur de site pourra configurer le service dans la page des paramètres de Tableau Cloud.

### Spécifications de l’infrastructure

- **Ressource informatique** : Emplacement pour l’hébergement de Data Connect. Il peut s’agir d’une machine sans système d’exploitation ou d’une machine virtuelle située dans un réseau privé ou dans le nuage.
- **Système d’exploitation** : Installation à jour et corrigée d’une distribution Linux prise en charge.
- **Stockage** : Espace de stockage réservé pour l’hébergement du système d’exploitation, de Data Connect et des extraits qu’il crée lors des actualisations.
- **Réseau** : La ressource informatique doit pouvoir se connecter à votre source de données et à deux emplacements sur l’Internet public.

### Spécifications du nœud

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Nombre de nœuds</td><td><p>Charge de travail de production minimale&nbsp;: trois nœuds par réseau</p><p>Charge de travail de développement/test minimale&nbsp;: un nœud par réseau</p></td></tr><tr><td>vCPU</td><td>Minimum&nbsp;: 8&nbsp;vCPU<br>Recommandé&nbsp;: 16&nbsp;vCPU ou plus</td></tr><tr><td>Mémoire</td><td>Minimum&nbsp;: 16&nbsp;Go<br>Recommandé&nbsp;: 64&nbsp;Go ou plus</td></tr><tr><td>Volume racine</td><td><p>Minimum&nbsp;: 100&nbsp;Go</p><p>Recommandé&nbsp;: 200&nbsp;Go</p></td></tr><tr><td>Volume variable</td><td><p>Minimum&nbsp;: 100&nbsp;Go</p><p>Recommandé&nbsp;: 200&nbsp;Go</p></td></tr><tr><td><p>Stockage (deux disques)</p><p><b>Important</b>&nbsp;: Le disque secondaire doit être brut et non formaté.</p></td><td><p>Disque de démarrage <br>Minimum&nbsp;: 200&nbsp;Go d’espace disque <br>Recommandé&nbsp;: Plus de 300&nbsp;Go</p><p>Disque secondaire<br>Minimum&nbsp;: 200&nbsp;Go<br>Recommandé&nbsp;: Plus de 500&nbsp;Go</p></td></tr><tr><td>Autorisation</td><td>Accès root à l’hôte</td></tr></tbody></table>

### Système d’exploitation Linux

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Distributions prises en charge</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Caractéristiques de mise en réseau

Pour plus d’informations sur les relations des composants de Data Connect, consultez [Architecture](https://help.tableau.com/current/online/fr-ca/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Filtrage proxy</td><td>Consultez <a href="https://help.tableau.com/current/online/fr-ca/to_bridge_security.htm">Filtrage facultatif du proxy de transfert</a>.</td></tr><tr><td>Communication bidirectionnelle avec Tableau Cloud sur le port&nbsp;443 (couche application)</td><td rowspan="2">La plage d’adresses IP est unique pour chaque pod Tableau Cloud. Pour déterminer votre plage d’adresses IP, consultez <a href="https://help.tableau.com/current/pro/desktop/fr-ca/publish_tableau_online_ip_authorization.htm" target="_blank">Autoriser l’accès aux données dans le nuage publiées sur Tableau Cloud</a>.</td></tr><tr><td>Demandes sortantes de validation de certification sur le port&nbsp;80 (couche application)</td></tr><tr><td>Authentification du client à l’aide du protocole TLS sortant sur le port&nbsp;443 avec authentification TLS mutuelle <br>(Couche d’orchestration)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Liste sortante de noms de domaine complets (FQDN)<br>(Couche d’orchestration)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Réseau interne</p></td><td><p>Les nœuds du groupement ont besoin du même accès réseau à la source de données que celui requis par <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td></tr><tr><td><p>Règles de réseau entrant</p><p>Pour activer la communication entre les nœuds de votre environnement, configurez les règles de réseau sur les nœuds de ces ports.<br></p></td><td><p>Plages de port&nbsp;:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Autorisations de Tableau&nbsp;Cloud</td><td>Rôle d’administrateur de site et identifiants pour accéder à la source de données.</td></tr><tr><td>Source de données</td><td>Méthode d’authentification de la source de données qui est actuellement prise en charge par Data&nbsp;Connect et disponible sur le réseau depuis le groupement.</td></tr></tbody></table>

### Accès à la base de données

Data Connect utilise des connecteurs Tableau pour se connecter à différentes bases de données afin que les données soient toujours à jour. Certains de ces connecteurs nécessitent que les pilotes communiquent avec les bases de données. Pour obtenir les pilotes des connecteurs pris en charge par Data Connect, accédez à la page [Téléchargement de pilotes](http://www.tableau.com/fr-ca/support/drivers) de Tableau et filtrez les pilotes Linux. Data Connect prend uniquement en charge les pilotes Linux. Assurez-vous d’utiliser les instructions énumérées pour chaque base de données.

### Authentification de la base de données

Les données sous-jacentes auxquelles une source de données, un flux Prep Conductor ou une connexion virtuelle se connecte exigent souvent une authentification. Si l’authentification est requise, le publicateur ou le propriétaire peut configurer le mode d’obtention des identifiants pour la base de données.

#### Sources de données

Les options de configuration d’authentification pour les sources de données sont _Inviter l’utilisateur_ ou _Mot de passe intégré_.

- Si la source de données est définie sur « Inviter l’utilisateur », les identifiants pour la base de données ne sont pas stockés avec la connexion. Cela signifie qu’un utilisateur qui ouvre la source de données (ou le classeur utilisant la source de données) doit entrer ses propres identifiants pour la base de données afin d’accéder aux données.
- Si une source de données est configurée avec le mot de passe intégré, les identifiants pour la base de données sont enregistrés avec la connexion et utilisés par toute personne qui accède à la source de données (ou qui actualise la source de données).

Pour plus d’informations, consultez [Définir les identifiants pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor et connexions virtuelles

Les identifiants pour la base de données sont stockées dans un flux Prep ou une connexion virtuelle. Pour les flux Prep, les identifiants sont utilisés lors de l’exécution d’un flux Prep Conductor. Pour les connexions virtuelles, ces identifiants sont utilisées par toute personne qui accède à la connexion virtuelle.

Pour plus d’informations sur la gestion des identifiants de la source de données, veuillez consulter [Sécurité de Data Connect](https://help.tableau.com/current/online/fr-ca/data_connect_security.htm).

## Planification de la capacité

Les administrateurs ont accès à plusieurs outils pour gérer la capacité de leurs charges de travail dans Data Connect.

![Les composants du service Data Connect incluent un réseau privé, des pools, des groupements et des nœuds.](/tableau/current/fr-ca/online/fr-ca/Img/data_connect_object_relationship.png)

### Gestion des groupements

Les groupements Data Connect sont un groupement de nœuds qui accèdent aux données dans un réseau privé spécifique. Ces nœuds peuvent accéder à toutes les bases de données de leur réseau que leur configuration leur permet d’accéder. Tous les clients Bridge sur tous les nœuds de ce groupement peuvent gérer les charges de travail de tous les sites qui ont accès au groupement. Pour augmenter la capacité d’un groupement, vous pouvez ajouter des nœuds au groupement pour augmenter le débit ou optimiser la taille de l’ordinateur (UCT, mémoire, etc.)

### Équilibrage de charge avec des pools

Chaque groupe utilise un pool pour équilibrer la charge du trafic entre tous les clients Bridge du groupement. Avoir plusieurs nœuds dans chaque groupement permet d’accéder à plusieurs clients Bridge pour gérer le trafic associé au pool. Pour chaque domaine ajouté à un pool, tout le trafic vers ce domaine est soumis à un équilibrage de charge sur le groupement. Les domaines ne peuvent pas être ajoutés à plus d’un pool sur un site. Cette conception garantit que le trafic est correctement acheminé.

### Limites de site

Des limites de site sont appliquées aux tâches fournies par Data Connect pour assurer une bonne expérience à tous les clients sur Tableau Cloud. Les limites appliquées sont les mêmes que celles appliquées pour Tableau Bridge, car Data Connect déploie Tableau Bridge en votre nom pour traiter les requêtes de la base de données. Pour plus d’informations sur ces limites, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_site_capacity.htm).

Pour plus d’informations sur la planification de la capacité, téléchargez le document technique [Accéder aux données de votre réseau privé avec Tableau Cloud](https://www.tableau.com/fr-ca/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).