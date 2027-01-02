---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7de4e996f0d9e019797f4407aff1889392326ac70d374d4a3659b3b460ca1f8a
title: À propos de Advanced Management
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb46ab668cfecaba38184a20115f187ec574db67fc1b2820c7cf533de7864ad0
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Advanced Management sur Tableau Server

**Important :** À compter du 16 septembre 2024, Advanced Management ne sera plus vendu en tant qu’option complémentaire indépendante. Les fonctionnalités Advanced Management sont disponibles uniquement si vous avez déjà acheté Advanced Management ou si vous achetez certaines éditions de licence : Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+ (disponible pour Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Tableau Advanced Management est un ensemble de fonctionnalités pour Tableau Server qui fournit des capacités améliorées de sécurité, de gestion et d’évolutivité. Les fonctionnalités d’Advanced Management sont disponibles si vous avez Tableau Enterprise.

Remarque : Tableau Advanced Management comprend plusieurs fonctionnalités de Tableau Server et deux outils installés séparément : Tableau Content Migration Tool et Tableau Resource Monitoring Tool. Pour plus d’informations, consultez le [tableau des fonctionnalités](#feature_table) plus loin dans cette rubrique.

## Licences requises Advanced Management

Advanced Management est concédé sous licence pour chaque déploiement sur Tableau Server, qui peut être basé sur les utilisateurs ou sur les cœurs. Un déploiement comprend une installation Tableau Server de production sous licence et deux installations Tableau Server hors production sous licence qui prennent en charge l’installation de production. Pour plus d’informations sur le déploiement, consultez la [Documentation du CLUF](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172).

- Vous ne pouvez activer Advanced Management que sur un déploiement sous licence de Tableau Server. Cela signifie que Tableau Server doit d’abord être activé avec une clé valide basée sur les utilisateurs ou sur les cœurs, avant d’appliquer la clé produit Advanced Management. Pour plus d’informations sur l’acquisition des fonctionnalités de Advanced Management et l’obtention de la clé produit, contactez votre gestionnaire de compte.
- Lorsque la clé produit est active et activée, vous pouvez utiliser toutes les fonctionnalités incluses dans Advanced Management.
- Lorsque la clé produit Advanced Management est supprimée ou désactivée, vous ne pouvez plus utiliser les fonctionnalités qui nécessitent une licence Advanced Management valide. Les données associées ne seront pas effacées. Chaque fonctionnalité peut présenter de légères différences de comportement au moment de l’expiration de la licence. Pour plus d’informations sur les caractéristiques individuelles, utilisez les liens dans le tableau ci-dessous.

Le tableau suivant énumère les fonctionnalités qui sont incluses et qui nécessitent une licence Advanced Management valide :

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Fonctionnalité</th><th>Description</th><th>Conditions d’utilisation de la fonctionnalité</th><th>Version</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-intro.htm" class="xref">À propos de Tableau Resource Monitoring Tool</a></td><td>Fournit un aperçu complet de l’intégrité de <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. L’<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> vous permet d’identifier les problèmes à l’origine des temps de chargement lents, des échecs d’extraits et d’autres problèmes critiques, et vous aide à résoudre de manière proactive les problèmes qui ont un impact sur l’expérience de l’utilisateur final.</td><td>L’installation de <span class="mc-variable Variables.ProductName variable">Tableau Server</span> que vous surveillez doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponible dans la version 2019.3 et ultérieure.</p><p>La prise en charge Linux a été introduite dans la version 2020.4.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/cmt-intro.htm" class="xref">À propos de Tableau Content Migration Tool</a></td><td>L’<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> permet de copier ou de migrer facilement du contenu entre des projets, les sites et les déploiements Tableau Server. Vous pouvez le faire entre des projets sur des installations Tableau Server séparées (par exemple, entre une instance de développement de Tableau Server et une instance de Tableau Server), ou entre des projets sur une seule installation Tableau Server.</td><td><ul><li>L’instance Tableau Server source (serveur depuis lequel vous déplacez le contenu) et l’instance Tableau Server cible (serveur vers lequel vous déplacez le contenu) doivent tous deux posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</li><li>Content Migration Tool doit être installé sur une version de Microsoft Windows prenant en charge NET 4.6.1 (Windows 7 ou supérieur, Windows Server 2008R2 ou supérieur).</li></ul></td><td>Disponible dans la version 2019.3 et ultérieure.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/activity_log_overview.htm" class="xref">Journal d’activité</a></td><td>Le journal d’activité enregistre les événements dans le dossier vizportal logs sur le disque dur local pour une analyse et un audit ultérieurs.</td><td><p>Tableau Server doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</p></td><td>Disponible dans la version 2022.3 et ultérieure.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/server_external_repo.htm" class="xref">Référentiel externe Tableau Server</a></td><td>Vous permet de déployer le référentiel Tableau Server externe sur Tableau Server. Le référentiel Tableau Server est une base de données PostgreSQL qui stocke des données sur l’ensemble des interactions utilisateur, des actualisations d’extraits et autre.</td><td>L’instance Tableau Server qui utilise un référentiel externe doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponible dans la version 2019.3 et ultérieure.</p><p>- AWS pris en charge sur Tableau Server version 2019.3 et ultérieure.</p><p>- Azure pris en charge sur Tableau Server version 2020.4 et ultérieure.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/server_node_roles.htm" class="xref">Gestion de la charge de travail via les rôles de nœuds</a></td><td>En utilisant les rôles de nœuds, vous pouvez configurer l’emplacement où certains types de charges de travail sont traités dans votre installation Tableau Server. Les fonctions de rôles de nœuds vous permettent de dédier et d’adapter les ressources à des charges de travail spécifiques, par exemple des actualisations d’extraits, des abonnements, etc.</td><td>Tableau Server doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</td><td>Disponible dans la version 2019.3 et ultérieure.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/security_kms.htm" class="xref">Système de gestion de clés Tableau Server</a></td><td>Vous fournit des fonctionnalités supplémentaires pour configurer Tableau Server afin d’utiliser AWS comme KMS pour le chiffrement des extraits.</td><td>Tableau Server doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</td><td><p>Disponible dans la version 2019.3 et ultérieure.</p><p>- AWS pris en charge sur Tableau Server version 2019.3 et ultérieure.</p><p>- Azure pris en charge sur Tableau Server version 2021.1 et ultérieure.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage.htm" class="xref">Stockage de fichiers externe Tableau Server</a></td><td>Vous permet d’utiliser un stockage SAN comme stockage de fichiers. Ceci vous évite d’avoir à exécuter le stockage de fichiers localement sur Tableau Server</td><td>Tableau Server doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</td><td>Disponible dans la version 2020.1 et ultérieure.</td></tr><tr><td>Limites des ressources du gestionnaire de processus en arrière-plan Tableau</td><td>Le gestionnaire des limites de ressources de Tableau&nbsp;Server suit l’utilisation des ressources par le gestionnaire de processus en arrière-plan par rapport aux limites de ressources définies de manière à s’assurer que les limites de ressources sont appliquées correctement.</td><td>Tableau Server doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</td><td>Disponible dans la version 2022.1 et ultérieure.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/server_tsig_overview.htm" class="xref">Passerelle indépendante de Tableau&nbsp;Server</a></td><td>La passerelle indépendante de Tableau Server vous permet d’installer un proxy inverse géré par Tableau Server sur un ordinateur distinct. Installez la passerelle indépendante dans votre DMZ pour sécuriser l’installation de votre serveur et toutes vos données. La passerelle indépendante peut être utilisée dans une variété de configurations et peut être mise à l’échelle pour répondre aux demandes de connexion de vos clients.</td><td>Tableau Server doit posséder une licence <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valide.</td><td>Disponible dans la version 2022.1 et ultérieure.</td></tr></tbody></table>

## Activation de la clé produit Advanced Management

La licence Advanced Management s’applique à une installation de Tableau Server et peut être utilisée à la fois pour les installations basées sur les utilisateurs et les installations basées sur les cœurs.

Voici un bref aperçu de la manière dont vous pouvez activer Advanced Management sur votre installation Tableau Server.

Utiliser l’interface Web TSM

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850
2. Cliquez sur **Octroi de licences** dans l’onglet **Configuration**. Cliquez sur **Activer la licence**.
3. Entrez ou collez votre clé produit Advanced Management, puis cliquez sur **Activer**.
4. Dans la page **S’enregistrer**, entrez vos données d’enregistrement dans les champs et cliquez sur **S’enregistrer**.
5. Suivez les invites et redémarrez Tableau Server une fois l’enregistrement terminé.
    
    **Remarque :** s’il s’agit d’une nouvelle installation de Tableau Server, et que vous appliquez la clé du Advanced Management avant d’appliquer la clé produit Tableau Server, vous verrez une erreur. Vous pouvez cependant continuer l’installation et appliquer la clé produit Tableau Server en suivant les étapes décrites ci-dessus.

Utiliser l’interface en ligne de commande TSM

1. Ouvrez une invite de commande en tant qu’administrateur sur un nœud du groupement Tableau Server.
2. Exécutez la commande suivante avec votre clé produit Advanced Management pour activer la licence :
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Remarque :** s’il s’agit d’une nouvelle installation de Tableau Server, exécutez la commande deux fois, d’abord avec la clé produit Tableau Server, puis avec la clé produit Advanced Management.
3. Appliquez les modifications et redémarrez le serveur :
    
    `tsm pending-changes apply`

### Qui peut le faire?

Seuls les administrateurs de serveur peuvent activer les clés produit Advanced Management.

## Autres articles de cette section