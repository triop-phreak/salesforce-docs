---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b684708b722149653f9ea3fc6c11e0b9a47843e0d5f68d9256a610f15202ad3
title: Définir les rôles sur le site des utilisateurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fc61ef4d537469441dfdd94e9e6292ff27fbe71567cfd5840853379e9d05fc1
description: Set users' site roles to determine their level of access on a site.
---
[Passer au contenu principal](#main-content)

# Définir les rôles sur le site des utilisateurs

Lorsque vous ajoutez des utilisateurs à un site sur Tableau Server, indépendamment de leur type de licence, vous devez leur appliquer un _rôle sur le site_. Les rôles sur le site correspondent au niveau maximum d’accès qu’un utilisateur peut avoir sur le site. Avec les autorisations de contenu, le rôle sur le site détermine qui peut publier, modifier ou uniquement afficher un contenu publié, ou qui peut gérer les utilisateurs du site et administrer le site lui-même.

Vous recherchez Tableau Server sur Windows? Consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server/fr-ca/users_site_roles.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

## Comment les licences d’utilisateur, les rôles sur le site et les autorisations de contenu fonctionnent ensemble

L’intersection d’un type de licence d’utilisateur, de rôle sur le site et d’autorisations de contenu détermine le niveau d’accès dont un utilisateur dispose sur le site Tableau.

**Remarque :** le nombre de niveaux de licence en haut de l’en-tête de l’onglet Utilisateurs du serveur peut être différent du nombre sous le filtre Rôle utilisateur max. car certains utilisateurs ont des rôles différents sur les sites.

1. Le type de licence est associé à l’utilisateur. Le rôle sur le site que vous souhaitez attribuer à l’utilisateur détermine le type de licence dont il a besoin.
    
    Dans un environnement multisite sur Tableau Server, une licence d’utilisateur s’applique à tous les sites dont l’utilisateur est membre.
2. Le rôle sur le site est également configuré au niveau de l’utilisateur. Dans un environnement multisite, vous attribuez des rôles sur le site à chaque site. Par exemple, le même utilisateur peut avoir le rôle sur le site Administrateur de site - Creator sur un site, et le rôle sur le site Viewer sur un autre site.
    
    Le rôle sur le site définit les capacités maximales que l’utilisateur peut avoir.
3. Les fonctionnalités maximum du rôle sur le site disponibles dépendent des autorisations définies sur les ressources de contenu (projets, sources de données, classeurs).

Par exemple, imaginons qu’un utilisateur dispose de l’accès suivant à un site :

- Licence Creator (en raison de son accès sur un autre site)
- Rôle sur le site Explorer (sur ce site)
- Enregistrer la fonctionnalité d’autorisation sur un projet (sur ce site)

Dans ce scénario, la licence permet de se connecter à de nouvelles sources de données et de les créer dans l’environnement d’édition Web ou dans Tableau Desktop, et une règle d’autorisation permet de les enregistrer dans un projet. Cependant, leur rôle sur le site empêche leur sauvegarde, de sorte que leurs autorisations effectives n’incluent pas la capacité de sauvegarde. Par conséquent, l’utilisateur ne peut pas publier le contenu sur le site.

Même si un utilisateur possède une licence Creator et un rôle sur le site Creator, s’il n’a pas la capacité d’enregistrer au moins un projet, il ne peut rien publier sur le site.

Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm).

## Modifier le rôle sur le site d’un utilisateur

1. Connectez-vous au site en tant qu’administrateur de serveur ou de site ou en tant qu’utilisateur disposant d’un profil d’administrateur et de fonctionnalités suffisantes, puis accédez à la zone Utilisateurs.
    
    Si vous êtes un administrateur de site et que vous ne voyez pas la zone Utilisateurs, adressez-vous à votre administrateur de serveur pour savoir s’il a refusé des fonctionnalités de gestion des utilisateurs aux administrateurs de site.
2. Sélectionnez les utilisateurs, puis sélectionnez Actions > Rôle sur le site.
    
    ![Un tableau des utilisateurs du site avec un menu déroulant ouvert affichant l’option permettant de supprimer des utilisateurs.](/tableau/current/fr-ca/server-linux/fr-ca/Img/users_siterole_change.png)
3. Sélectionnez le nouveau rôle sur le site, puis cliquez sur Modifier le rôle sur le site.
    
    ![Sélectionnez le nouveau rôle sur le site.](/tableau/current/fr-ca/server-linux/fr-ca/Img/users_siterole_change_select_new.png)
    
    Vous pouvez pointer sur le curseur au niveau de l’icône d’information pour afficher une matrice indiquant le niveau maximum des fonctionnalités générales autorisées par chaque rôle sur le site. Pour plus d’informations, continuez avec la section [Fonctionnalités générales autorisées avec chaque rôle sur le site](#site-role-capabilities-summary).

## Fonctionnalités générales autorisées avec chaque rôle sur le site

Le tableau suivant répertorie les types de licence ainsi que le plus haut niveau de rôle sur le site autorisé pour chacun et résume les fonctionnalités maximales autorisées par chaque rôle sur le site.

### Sujets traités dans cet article et où trouver les sujets non abordés ici

- Ces informations sont centrées sur les rôles sur le _site_ et sont plus générales. Pour une liste des tâches courantes spécifiques disponibles par rôle de _licence_, consultez la matrice dans l’onglet [Pour les équipes et les entreprises](https://www.tableau.com/fr-ca/pricing/teams-orgs "Dans une nouvelle fenêtre de navigateur, ouvrez la page de tarifs Tableau pour les licences basées sur les abonnements.") dans la plage des tarifs Tableau.
- Pour en savoir plus sur les relations entre les licences basées sur les cœurs et les licences basées sur les utilisateurs, sur les transferts de licences ou autres scénarios courants de transition de licences, commencez par les rubriques suivantes :
    
    [Migrer depuis des licences basées sur les cœurs vers des licences basées sur les utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/licensing_migrate_from_core.htm)
    
    [Résoudre les problèmes de licence](https://help.tableau.com/current/server-linux/fr-ca/unlicensed.htm)
    
    [Modèle de licences basées sur les cœurs](https://help.tableau.com/current/server-linux/fr-ca/license_product_keys.htm#Core-bas) (Comprendre les modèles de licence et les clés produit)

### Rôles sur le site Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Nom du rôle sur le site</th><th style="background-color:#ccc;">Fonctionnalités maximum autorisées par ce rôle sur le site</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Rôles sur le site utilisant une licence <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>—Les utilisateurs disposant de ces rôles sur le site ont accès aux clients Tableau tels que Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge et Tableau&nbsp;Mobile.</p></td></tr><tr><td><p>Administrateur de serveur</p></td><td><p>Disponible sur Tableau Server uniquement. Ne s’applique pas à Tableau Cloud.</p><p>Ce rôle sur le site occupe toujours la licence la plus élevée activée sur le serveur entre Creator et Explorer. Il autorise également un accès illimité aux paramètres de configuration pour l’environnement du navigateur Tableau Server, à tous les sites du serveur, aux utilisateurs et aux groupes, et à toutes les ressources de contenu, telles que les flux, les projets, les sources de données (y compris les informations de connexion) et les classeurs.</p><p>Connectez-vous à des sources de données publiées de Tableau ou à des données externes depuis le navigateur, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou Tableau Prep. Créez et publiez de nouvelles sources de données. Créez et publiez des classeurs.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Administrateur de site - Creator</span></p></td><td><p>Niveau d’accès le plus élevé pour Tableau Cloud.</p><p>Accès illimité au contenu comme décrit ci-dessus, mais au niveau du site. Connectez-vous à Tableau ou à des données externes dans le navigateur, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou Tableau Prep. Créez de nouvelles sources de données. Créez et publiez des contenus.</p><p>Dans Tableau Server, les administrateurs de serveur peuvent déterminer si les administrateurs de site sont autorisés ou non à gérer les utilisateurs et à attribuer des rôles sur le site et des membres de site. Par défaut, dans Tableau Server, et toujours dans Tableau Cloud, les administrateurs de site bénéficient de ces fonctionnalités.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Identique au précédent rôle sur le site Publicateur, mais avec de nouvelles fonctionnalités. Ce rôle sur le site offre aux non-administrateurs le niveau maximum d’accès au <em>contenu</em>.</p><p>Connectez-vous à Tableau ou à des données externes dans le navigateur, créez et publiez des flux, des sources de données et des classeurs, accédez à des Dashboard Starters, et utilisez les fonctions d’interaction sur les vues publiées. Peut également se connecter aux données depuis Tableau Prep ou <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publier (téléverser/enregistrer) et télécharger des flux, des classeurs et des sources de données.</p><p>Ce rôle sur le site peut être doté d’un profil d’administrateur qui accorde des fonctionnalités administratives spécifiques sans que l’utilisateur ait accès à tout le contenu.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Rôles sur le site utilisant une licence <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>—Les utilisateurs dotés de ces rôles sur le site peuvent accéder au serveur depuis le navigateur ou Tableau Mobile.</p></td></tr><tr><td><p>Administrateur de serveur</p></td><td><p>Tableau Server uniquement; ne s’applique pas à Tableau Cloud.</p><p>Lors de la création d’un nouvel utilisateur administrateur de serveur, si Explorer est activé en tant que type de licence le plus élevé, le rôle sur le site de l’utilisateur est Administrateur de serveur. Toutefois, l’utilisateur n’aura pas accès à toutes les fonctionnalités de connexion et de publication qui ne sont offertes que par la licence Creator.</p><p>Avec la licence Explorer, un administrateur de serveur dispose d’un accès sans restrictions aux paramètres de configuration pour l’environnement du navigateur Tableau Server, à tous les sites du serveur, aux utilisateurs et aux groupes, et à toutes les ressources de contenu, telles que les projets, les flux, les sources&nbsp;de données (y compris les données de connexion) et les classeurs.</p><p>Cependant, avec la licence Explorer, un administrateur de serveur ne peut pas se connecter à des données externes à partir du navigateur pour créer une nouvelle source de données. Il peut créer ou publier des classeurs et des sources de données à partir de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. En ce qui concerne la publication, il a accès aux mêmes fonctionnalités qu’avec le rôle sur le site Explorer (peut publier). Il ne peut pas publier de flux Tableau Prep.</p></td></tr><tr><td><p>Administrateur de site - Explorer</p></td><td><p>Même accès à la configuration du site et des utilisateurs que le rôle Administrateur de site - Creator, mais ne peut pas se connecter à des données externes ou des connexions virtuelles depuis l’environnement d’édition Web.</p><p>Peut se connecter à des sources de données publiées Tableau pour créer de nouveaux classeurs, et modifier et enregistrer des classeurs existants. Impossible de modifier et d’enregistrer les flux existants. Ne peut pas publier des flux Tableau Prep.</p></td></tr><tr><td><p>Explorer (peut publier)</p></td><td><p>Peut publier des classeurs depuis le Web en utilisant des sources de données existantes, parcourir et modifier des vues publiées et utiliser toutes les fonctionnalités d’interaction.</p><p>Dans l’environnement d’édition Web, peut modifier et enregistrer les classeurs existants. Ne peut pas enregistrer de nouvelles sources de données autonomes à partir des connexions de données intégrées dans les classeurs, et ne peut pas se connecter à des données externes ou des connexions virtuelles ou créer de nouvelles sources de données. Peut exécuter des flux si les autorisations<span class="uicontrol"> d’exécution de flux</span> lui sont accordées. Impossible de modifier et d’enregistrer les flux existants.</p><p>Ce rôle sur le site peut être doté d’un profil d’administrateur qui accorde des fonctionnalités administratives spécifiques sans que l’utilisateur ait accès à tout le contenu.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Peut parcourir et modifier des vues publiées. Peut s’abonner à des contenus, créer des alertes basées sur les données, se connecter à des sources de données publiées Tableau et ouvrir des classeurs dans l’environnement de création Web pour des requêtes ad-hoc, mais ne peut pas enregistrer son travail. Ne peut pas se connecter à une connexion virtuelle. Ne peut pas publier ou exécuter des flux Tableau Prep, même si les autorisations d’<span class="uicontrol">exécution des flux</span> lui ont été accordées. Impossible de modifier et d’enregistrer les flux existants.</p><p>Ce rôle sur le site peut être doté d’un profil d’administrateur qui accorde des fonctionnalités administratives spécifiques sans que l’utilisateur ait accès à tout le contenu.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Rôles sur le site utilisant une licence Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>Peut consulter les vues publiées créées par d’autres utilisateurs et utiliser la plupart des fonctionnalités d’interaction. Peut s’abonner à des vues et les télécharger en tant qu’images ou que données résumées. Impossible de se connecter aux données; créer, modifier ou publier du contenu; définir des alertes de données; ou se voir attribuer un profil d’administrateur.</p><p>Pour une liste des fonctionnalités spécifiques, consultez la colonne <strong>Viewer</strong> dans la matrice sur la <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/fr-ca/pricing/teams-orgs" target="_blank" title="Le lien ouvre la page de prix des licences Tableau dans un nouvel onglet de navigateur">page de prix Tableau </a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Autres rôles sur le site</p></th></tr><tr><td><p>Sans licence</p></td><td><p>Les utilisateurs sans licence ne peuvent pas se connecter à <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ni à <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. Ce rôle leur est attribué dans les circonstances suivantes&nbsp;:</p><ul><li><p>Vous importez des utilisateurs depuis un fichier CSV et leur niveau de licence est défini sur Sans licence.</p></li><li><p>Le nombre de licences disponibles est atteint au moment où vous ajoutez ou importez des utilisateurs.</p></li><li><p>Vous supprimez un utilisateur qui possède un contenu sur le site. L’utilisateur continue de posséder le contenu, mais ne peut rien faire avec lui.</p></li><li><p>Une ou plusieurs clés produit ont expiré. Consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/license_refresh.htm" class="xref">Actualiser la date d’expiration et les attributs pour la clé produit</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Qui peut publier du contenu?

Les rôles sur le site suivants permettent le niveau spécifié d’accès à la publication.

- Les rôles Administrateur de serveur (Tableau Server uniquement), Administrateur de site - Creator et Creator permettent un accès complet à la connexion et à la publication.
    
    Ceci inclut la connexion aux données et la publication de nouveaux flux, nouveaux classeurs et nouvelles sources de données depuis Tableau Desktop et l’environnement d’édition Web. Les rôles sur le site permettent également de modifier et d’enregistrer les classeurs publiés existants, ou de publier des mises à jour des sources de données existantes.
- Les rôles Explorer (peut publier) et Administrateur de site - Explorer disposent de fonctionnalités de publication limitées, comme décrit dans [Fonctionnalités générales autorisées avec chaque rôle sur le site](#site-role-capabilities-summary).
- Les rôles Explorer, Viewer, Lecture seule et Sans licence n’autorisent pas la publication.

## Rôles sur le site et importation/synchronisation Active Directory

Lorsque vous importez des utilisateurs depuis un répertoire externe comme Active Directory, vous pouvez spécifier le rôle sur le site. Si un utilisateur n’est pas encore membre d’un site sur le serveur, il est ajouté au site avec le rôle affecté. Lorsque vous synchronisez des groupes Active Directory, le rôle sur le site est appliqué via le paramètre Rôle sur le site minimum dans la page Groupes - Détails.

**Remarque :** dans le contexte de la synchronisation d’utilisateurs et de groupes, Tableau Server configuré avec un magasin d’identités LDAP est équivalent à Active Directory. Les fonctionnalités de synchronisation Active Directory dans Tableau Server fonctionnent sans problème avec des solutions de répertoire LDAP correctement configurées.

Si un utilisateur existe déjà sur le site de Tableau Server, le rôle sur le site affecté au cours du processus d’importation ou de synchronisation n’est appliqué que s’il fournit à l’utilisateur un accès élargi à un site. L’importation ou la synchronisation d’utilisateurs et de groupes AD peut promouvoir le rôle sur le site d’un utilisateur mais ne peut pas l’abaisser.

Si un utilisateur dispose déjà de l’autorisation de publier, celle-ci est toujours maintenue.

La matrice ci-dessous présente les règles qui s’appliquent aux rôles sur le site lors de l’importation.

**Remarque :** les en-têtes de ligne abrégés **Rôle sur le site d’importation** indiquent le rôle sur le site spécifié pour l’importation. Les en-têtes de colonne **Rôle sur le site actuel** représentent le rôle sur le site actuel de l’utilisateur. Les valeurs du tableau représentent le rôle sur le site abrégé résultant.

- Administrateur de site : SA
- Administrateur de site - Creator : SC
- Administrateur de site - Explorer : SE
- Creator : C
- Explorer : E
- Explorer (peut publier) : EP
- Viewer : V
- Sans licence : U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Rôle sur le site actuel</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Rôle sur le site d’importation</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Administrateur de site - Creator</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Administrateur de site - Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (peut publier)</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Sans licence</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>