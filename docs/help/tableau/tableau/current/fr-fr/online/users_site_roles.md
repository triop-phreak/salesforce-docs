---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff2ce79d046d2573570bb8677e0f89f35cb9913530753c462960520fdba4e621
title: Définir les rôles sur le site des utilisateurs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/fr-fr/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55ee2c11506f3d9377d9cb32c9c0b71bc8dbe2181cec306c3c3a1b37738303cc
description: Set users' site roles to determine their level of access on a site.
---
[Passer au contenu principal](#main-content)

# Définir les rôles sur le site des utilisateurs

Lorsque vous ajoutez des utilisateurs à un site sur Tableau Cloud, indépendamment de leur type de licence, vous devez leur appliquer un _rôle sur le site_. Ce rôle désigne le niveau d'accès maximal dont un utilisateur bénéficie sur votre site. Avec les autorisations de contenu, le rôle sur le site détermine qui peut publier, modifier ou uniquement afficher un contenu publié, ou qui peut gérer les utilisateurs du site et administrer le site lui-même.

## Comment les licences d’utilisateur, les rôles sur le site et les autorisations de contenu fonctionnent ensemble

L’intersection d’un type de licence d’utilisateur, de rôle sur le site et d’autorisations de contenu détermine le niveau d’accès dont un utilisateur dispose sur le site Tableau.

1. Le type de licence est associé à l’utilisateur. Le rôle sur le site que vous souhaitez attribuer à l’utilisateur détermine le type de licence dont il a besoin.
    
    Si un utilisateur est membre de plusieurs sites Tableau Cloud, il doit avoir une licence pour chaque site auquel il appartient.
2. Le rôle sur le site est également configuré au niveau de l’utilisateur. Si un utilisateur est membre de plusieurs sites Tableau Cloud, il aura des rôles sur le site indépendants. Par exemple, le même utilisateur peut avoir le rôle sur le site Administrateur de site - Creator sur un site, et le rôle sur le site Viewer sur un autre.
    
    Le rôle sur le site définit les capacités maximales que l’utilisateur peut avoir.
3. Les fonctionnalités maximum du rôle sur le site disponibles dépendent des autorisations définies sur les ressources de contenu (projets, sources de données, classeurs).

Par exemple, imaginons qu’un utilisateur dispose de l’accès suivant à un site :

- Licence Creator
- Rôle sur le site Explorer
- Fonctionnalité d’enregistrement de l’autorisation sur un projet

Dans ce scénario, la licence permet de se connecter à des sources de données et d’en créer de nouvelles dans l’environnement de modification sur le Web ou dans Tableau Desktop. Une règle d’autorisation leur permet ensuite d’enregistrer dans un projet. Cependant, leur rôle sur le site les empêche de pouvoir enregistrer, si bien que leurs autorisations effectives n’incluent pas la fonctionnalité d’enregistrement. L’utilisateur ne peut pas publier le contenu sur le site.

Même si un utilisateur possède une licence Creator et un rôle sur le site Creator, s’il n’a pas la capacité d’enregistrer au moins un projet, il ne peut rien publier sur le site.

Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm).

## Modifier le rôle sur le site d’un utilisateur

1. Connectez-vous au site en tant qu’administrateur de site puis accédez à la zone Utilisateurs.
2. Sélectionnez les utilisateurs, puis sélectionnez Actions > Rôle sur le site.
    
    ![Une table des utilisateurs du site avec un menu déroulant ouvert affichant l’option qui permet de supprimer des utilisateurs.](/tableau/current/fr-fr/online/fr-fr/Img/users_siterole_change.png)
3. Sélectionnez le nouveau rôle sur le site, puis cliquez sur Modifier le rôle sur le site.
    
    ![Sélectionnez le nouveau rôle sur le site.](/tableau/current/fr-fr/online/fr-fr/Img/users_siterole_change_select_new.png)
    
    Vous pouvez pointer sur le curseur au niveau de l’icône d’information pour afficher une matrice indiquant le niveau maximum des fonctionnalités générales autorisées par chaque rôle sur le site. Pour plus d’informations, continuez avec la section [Fonctionnalités générales autorisées avec chaque rôle sur le site](#site-role-capabilities-summary).

## Fonctionnalités générales autorisées avec chaque rôle sur le site

**Remarque :** ces informations sont centrées sur les rôles sur le _site_ et sont plus générales. Pour une liste des tâches courantes spécifiques disponibles par rôle de _licence_, consultez la matrice dans l’onglet [Pour les équipes et les entreprises](https://www.tableau.com/fr-fr/pricing/teams-orgs "Dans une nouvelle fenêtre de navigateur, ouvrez la page de tarifs Tableau pour les licences basées sur des abonnements.") dans la plage des tarifs Tableau.

### Rôles sur le site Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Nom du rôle sur le site</th><th style="background-color:#ccc;">Fonctionnalités maximum autorisées par ce rôle sur le site</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Rôles de locataire qui n’utilisent pas de licence</strong></p></td></tr><tr><td colspan="2">&nbsp;: les utilisateurs dotés de ce rôle ont accès à Tableau Cloud Manager.</td></tr><tr><td>Administrateur Cloud</td><td><p>Disponible sur Tableau Cloud Manager uniquement&nbsp;; ne peut pas être affecté sur les sites Tableau Cloud.</p><p>Ce rôle constitue le niveau d’administration le plus élevé au sein de Tableau Cloud. Il permet la création de sites, la gestion des utilisateurs et l’attribution de licences dans toute votre organisation au niveau du locataire.</p><p>Les administrateurs Cloud ne consomment pas de licences et n’ont accès qu’à Tableau Cloud Manager. Pour accéder au site, les administrateurs Cloud peuvent s’attribuer un rôle sur le site via Tableau Cloud Manager, accédant ainsi à n’importe quel site au sein du locataire. Pour plus d’informations, voir <a href="https://help.tableau.com/current/online/fr-fr/cloud_manager_intro.htm" class="xref">Utiliser Tableau Cloud Manager</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Rôles sur le site utilisant une licence <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>—Les utilisateurs disposant de ces rôles sur le site ont accès aux clients Tableau tels que Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge et Tableau&nbsp;Mobile.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Administrateur de site - Creator</span></p></td><td><p>Niveau d’accès le plus élevé pour un site Tableau Cloud.</p><p>Accès illimité au contenu comme décrit ci-dessus, mais au niveau du site. Connectez-vous à Tableau ou à des données externes dans le navigateur, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou Tableau Prep. Créez de nouvelles sources de données. Créez et publiez des contenus.</p><p>Dans Tableau Server, les administrateurs de serveur peuvent déterminer si les administrateurs de site sont autorisés ou non à gérer les utilisateurs et à attribuer des rôles sur le site et des membres de site. Par défaut, dans Tableau Server, et toujours dans Tableau Cloud, les administrateurs de site bénéficient de ces fonctionnalités.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Identique au précédent rôle sur le site Publicateur, mais avec de nouvelles fonctionnalités. Ce rôle sur le site offre aux non-administrateurs le niveau maximum d’accès au <em>contenu</em>.</p><p>Connectez-vous à Tableau ou à des données externes dans le navigateur, créez et publiez des flux, des sources de données et des classeurs, accédez à des Dashboard Starters, et utilisez les fonctions d’interaction sur les vues publiées. Peut également se connecter aux données depuis Tableau Prep ou <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publier (télécharger/enregistrer) et télécharger des flux, des classeurs et des sources de données.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Rôles sur le site utilisant une licence <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>—Les utilisateurs dotés de ces rôles sur le site peuvent accéder au serveur depuis le navigateur ou Tableau Mobile.</p></td></tr><tr><td><p>Administrateur de site - Explorer</p></td><td><p>Même accès à la configuration du site et des utilisateurs que le rôle Administrateur de site - Creator, mais ne peut pas se connecter à des données externes ni à des connexions virtuelles depuis l’environnement de modification sur le Web.</p><p>Peut se connecter à des sources de données publiées Tableau pour créer de nouveaux classeurs, et modifier et enregistrer des classeurs existants. Ne peut pas modifier ni enregistrer des flux existants. Ne peut pas publier des flux Tableau Prep.</p></td></tr><tr><td><p>Explorer (peut publier)</p></td><td><p>Peut publier des classeurs depuis le Web en utilisant des sources de données existantes, parcourir et modifier des vues publiées et utiliser toutes les fonctionnalités d’interaction.</p><p>Dans l’environnement de modification sur le Web, peut modifier et enregistrer les classeurs existants. Peut exécuter des flux Tableau Prep si les autorisations <span class="uicontrol">Exécuter des flux</span> lui sont accordées. Ne peut pas enregistrer de nouvelles sources de données autonomes à partir des connexions de données intégrées dans les classeurs, et ne peut pas se connecter à des données externes ou à des connexions virtuelles et créer de nouvelles sources de données. Ne peut pas modifier ni enregistrer des flux existants. Ne peut pas publier des flux Tableau Prep.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Peut parcourir et modifier des vues publiées. Peut s’abonner à des contenus, créer des alertes basées sur les données, se connecter à des sources de données publiées Tableau et ouvrir des classeurs dans l’environnement de création Web pour des requêtes ad-hoc, mais ne peut pas enregistrer son travail. Ne peut pas se connecter à une connexion virtuelle. Ne peut pas modifier ni enregistrer des flux existants. Ne peut pas publier ni exécuter des flux Tableau Prep.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Rôles sur le site utilisant une licence Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>Peut consulter les vues publiées créées par d’autres utilisateurs et utiliser la plupart des fonctionnalités d’interaction. Peut s’abonner à des vues et les télécharger en tant qu’images ou que données résumées. Ne peut pas se connecter aux données, ni créer, modifier ou publier un contenu, ni configurer des alertes de données.</p><p>Pour une liste des fonctionnalités spécifiques, consultez la colonne <strong>Viewer</strong> dans la matrice sur la <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/fr-fr/pricing/teams-orgs" target="_blank" title="Le lien ouvre la page de prix des licences Tableau dans un nouvel onglet de navigateur">page de prix Tableau</a>.</p><p><strong>Remarque :</strong>&nbsp;le rôle sur le site Viewer existait déjà dans les versions précédentes mais le nouveau rôle sur le site Viewer est doté de fonctionnalités supplémentaires.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Autres rôles sur le site</p></th></tr><tr><td><p>Sans licence</p></td><td><p>Les utilisateurs sans licence ne peuvent pas se connecter à Tableau Server ou Tableau Cloud. Ce rôle leur est attribué dans les circonstances suivantes :</p><ul><li><p>Vous importez des utilisateurs depuis un fichier CSV et leur niveau de licence est défini sur Sans licence.</p></li><li><p>Le nombre de licences disponibles est atteint au moment où vous ajoutez ou importez des utilisateurs.</p></li><li><p>Vous supprimez un utilisateur qui possède un contenu sur le site. L’utilisateur continue de posséder le contenu, mais ne peut rien faire avec lui.</p></li></ul><p></p></td></tr></tbody></table>

## Qui peut publier du contenu ?

Les rôles sur le site suivants permettent le niveau spécifié d’accès à la publication.

- Administrateur de site - Creator et Creator autorisent l’accès complet en matière de connexion et de publication.
    
    Ceci inclut la connexion aux données et la publication de nouveaux flux, nouveaux classeurs et nouvelles sources de données depuis Tableau Desktop et l’environnement de modification sur le Web. Les rôles sur le site permettent également de modifier et d’enregistrer les classeurs publiés existants, ou de publier des mises à jour des sources de données existantes.
- Les rôles Explorer (peut publier) et Administrateur de site - Explorer disposent de fonctionnalités de publication limitées, comme décrit dans [Fonctionnalités générales autorisées avec chaque rôle sur le site](#site-role-capabilities-summary).
- Les rôles Explorer, Viewer, Lecture seule et Sans licence n’autorisent pas la publication.