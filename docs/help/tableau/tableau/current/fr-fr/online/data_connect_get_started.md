---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2b60b03d0a5816af1cf29a847e79a1e060abd1aeade71a29b67f71b05feb488
title: Programmer votre déploiement Data Connect
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/fr-fr/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3827bc6d7066aeba99d177641ab9779e4c672f6c1002c7c0ee091a7cf9af8e97
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Programmer votre déploiement Data Connect

Depuis septembre 2025, Tableau Data Connect n’est plus disponible pour les nouveaux déploiements. Nous recommandons aux clients existants de migrer leur déploiement Data Connect vers [Connexion privée](https://help.tableau.com/current/online/fr-fr/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/fr-fr/data_fresh_sync_section.htm). Data Connect sera supprimé prochainement.

Data Connect est un service d’abonnement payant disponible pour les clients Tableau Cloud Enterprise et Tableau+. Une fois que vous aurez acheté Data Connect, l’administrateur de site pourra configurer le service dans la page des paramètres de Tableau Cloud.

### Spécifications de l’infrastructure

- **Calculs** : un emplacement pour héberger Data Connect. Il peut s’agir d’un système nu ou d’une machine virtuel et se trouver dans un réseau privé ou dans le cloud.
- **Système d’exploitation (SE)** : une installation à jour, avec les correctifs appliqués, d’une distribution Linux prise en charge.
- **Stockage** : un espace de stockage alloué pour héberger le système d’exploitation, Data Connect et les extraits créés lors des actualisations.
- **Réseau** : le moteur de calcul doit pouvoir se connecter à votre source de données et à deux emplacements sur l’Internet public.

### Spécifications du nœud

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Nombre de nœuds</td><td><p>Charge de travail de production minimum&nbsp;: trois nœuds par réseau</p><p>Charge de travail de développement/test minimum&nbsp;: un nœud par réseau</p></td></tr><tr><td>vCPU</td><td>Minimum&nbsp;: 8&nbsp;processeurs virtuels<br>Recommandé&nbsp;: 16&nbsp;processeurs virtuels ou plus</td></tr><tr><td>Mémoire</td><td>Minimum&nbsp;: 16&nbsp;Go<br>Recommandé&nbsp;: 64&nbsp;Go ou plus</td></tr><tr><td>Volume racine</td><td><p>Minimum&nbsp;: 100&nbsp;Go</p><p>Recommandé&nbsp;: 200&nbsp;Go</p></td></tr><tr><td>Volume variable</td><td><p>Minimum&nbsp;: 100&nbsp;Go</p><p>Recommandé&nbsp;: 200&nbsp;Go</p></td></tr><tr><td><p>Stockage (deux disques)</p><p><b>Important&nbsp;</b>: le disque secondaire doit être brut et non formaté.</p></td><td><p>Disque racine <br>Minimum&nbsp;: 200&nbsp;Go d’espace disque <br>Recommandé&nbsp;: supérieur à 300&nbsp;Go</p><p>Disque secondaire<br>Minimum&nbsp;: 200&nbsp;Go<br>Recommandé&nbsp;: supérieur à 500&nbsp;Go</p></td></tr><tr><td>Autorisation</td><td>Accès root à l’hôte</td></tr></tbody></table>

### Système d’exploitation Linux

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Distributions prises en charge</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Spécifications réseau

Pour plus d’informations sur les relations du composant Data Connect, consultez [Architecture](https://help.tableau.com/current/online/fr-fr/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Filtrage proxy</td><td>Consultez <a href="https://help.tableau.com/current/online/fr-fr/to_bridge_security.htm">Filtrage facultatif du proxy de transfert</a>.</td></tr><tr><td>Communication bidirectionnelle avec Tableau Cloud sur le port 443 (couche Application)</td><td rowspan="2">La plage d’adresses IP est unique pour chaque pod Tableau Cloud. Pour déterminer l’adresse IP, consultez <a href="https://help.tableau.com/current/pro/desktop/fr-fr/publish_tableau_online_ip_authorization.htm" target="_blank">Autoriser l’accès aux données cloud publiées sur Tableau Cloud</a>.</td></tr><tr><td>Demandes sortantes de validation de certification sur le port 80 (couche Application)</td></tr><tr><td>Authentification client TLS sortante sur le port 443 avec authentification TLS mutuelle <br>(Couche d’orchestration)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Liste sortante des noms de domaines qualifiés complets (FQDN)<br>(Couche d’orchestration)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registre.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Réseau interne</p></td><td><p>Les nœuds du cluster auront besoin du même accès réseau à la source de données que celui requis par <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td></tr><tr><td><p>Règles de trafic entrant</p><p>Pour activer la communication entre les nœuds de votre environnement, configurez les règles réseau sur les nœuds de ces ports.<br></p></td><td><p>Plages de ports&nbsp;:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Autorisations Tableau Cloud</td><td>Rôle d’administrateur de site et informations d’identification pour accéder à la source de données.</td></tr><tr><td>Source de données</td><td>Méthode d’authentification pour la source de données actuellement prise en charge par Data Connect et accessible via le réseau depuis le cluster.</td></tr></tbody></table>

### Accès aux bases de données

Data Connect utilise des connecteurs Tableau pour se connecter à différentes bases de données afin que les données soient toujours à jour. Certains de ces connecteurs nécessitent que les pilotes communiquent avec les bases de données. Pour obtenir les pilotes d’autres connecteurs pris en charge par Data Connect, accédez à la page [Téléchargement de pilotes](http://www.tableau.com/fr-fr/support/drivers) et filtrez sur Linux. Data Connect prend uniquement en charge les pilotes Linux. Veillez suivre les instructions répertoriées pour chaque base de données.

### Authentification de la base de données

Les données sous-jacentes auxquelles une source de données, un flux Prep Conductor ou une connexion virtuelle se connecte exigent souvent une authentification. Si l’authentification est requise, le publicateur ou le propriétaire peut configurer le mode d’obtention des informations d’identification pour la base de données.

#### Sources de données

Les options de configuration de l’authentification pour les sources de données sont _Inviter l’utilisateur_ ou _Mot de passe intégré_.

- Si la source de données est définie sur « Inviter l’utilisateur », les informations d’identification pour la base de données ne sont pas stockées avec la connexion. Cela signifie qu’un utilisateur qui ouvre la source de données (ou le classeur utilisant la source de données) doit entrer ses propres informations d’identification pour la base de données afin d’accéder aux données.
- Si une source de données est configurée avec le mot de passe intégré, les informations d’identification pour la base de données sont enregistrées avec la connexion et utilisées par toute personne qui accède à la source de données (ou l’actualise).

Pour plus d’informations, consultez [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-fr/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor et connexions virtuelles

Les informations d’identification pour la base de données sont stockées dans un flux Prep ou une connexion virtuelle. Pour les flux Prep, les informations d’identification sont utilisées lors de l’exécution d’un flux Prep Conductor. Pour les connexions virtuelles, ces informations d’identification sont utilisées par toute personne qui accède à la connexion virtuelle.

Pour plus d’informations sur la gestion des informations d’identification pour les sources de données, veuillez consulter [Sécurité de Data Connect](https://help.tableau.com/current/online/fr-fr/data_connect_security.htm).

## Planification de la capacité

Plusieurs outils sont à la disposition des administrateurs pour gérer la capacité de leurs charges de travail sur Data Connect.

![Les composants du service Data Connect incluent un réseau privé, des pools, des clusters et des nœuds.](/tableau/current/fr-fr/online/fr-fr/Img/data_connect_object_relationship.png)

### Gestion des clusters

Les clusters Data Connect sont un cluster de nœuds qui accèdent aux données au sein d’un réseau privé spécifié. Ces nœuds peuvent accéder à toutes les bases de données du réseau auxquelles leur configuration leur permet d’accéder. Tous les clients Bridge sur tous les nœuds de ce cluster peuvent gérer les charges de travail de tous les sites ayant accès au cluster. Pour accroître la capacité d’un cluster, vous pouvez ajouter des nœuds au cluster afin d’améliorer le débit ou augmenter la taille de l’ordinateur (CPU, mémoire, etc.).

### Équilibrage de charge avec des pools

Chaque cluster utilise un pool pour équilibrer la charge du trafic sur tous les clients Bridge du cluster. En disposant de plusieurs nœuds dans chaque cluster, vous avez l’assurance que plusieurs clients Bridge sont disponibles pour gérer le trafic associé au pool. Pour chaque domaine ajouté à un pool, toute la charge du trafic vers ce domaine est équilibré à l’échelle du cluster. Les domaines ne peuvent pas être ajoutés à plusieurs pools sur un site. Cette conception garantit que le trafic est acheminé de manière appropriée.

### Limites de site

Des limites de site s’appliquent aux travaux effectués par Data Connect afin d’assurer une expérience satisfaisante à tous les clients sur Tableau Cloud. Les limites appliquées sont les mêmes que celles en vigueur pour Tableau Bridge, car Data Connect déploie Tableau Bridge en votre nom pour traiter les requêtes de base de données. Pour plus d’informations sur ces limites, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_site_capacity.htm).

Pour plus d’informations sur la planification de la capacité, téléchargez le livre blanc [Accéder aux données de votre réseau privé avec Tableau Cloud](https://www.tableau.com/fr-fr/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).