---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fd49fdeb9597260c1ae16e98200e286042dc0ddeb667a89b75ea0c60cffb517
title: Sécurité au niveau des lignes dans la base de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rls_datasource.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rls_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1536d55ceb9e01d4a29307d64aeaff0e69f36dba5e50ba2abaaace276319d0aa
description: Use existing database row-level security techniques with Tableau.
---
[Passer au contenu principal](#main-content)

# Sécurité au niveau des lignes dans la base de données

Si votre entreprise a déjà déployé des efforts pour mettre en place un système de sécurité au niveau des lignes (RLS) dans une base de données, vous pouvez utiliser l’une des techniques suivantes pour tirer parti de votre RLS existant. Pour pouvoir exploiter les modèles de sécurité de la base de données, des connexions en direct sont nécessaires. De plus, ces techniques ne sont probablement pas disponibles dans Tableau Cloud. Le nom d’utilisateur Tableau pour Tableau Cloud est une adresse de courriel unique qui n’est généralement pas l’identité de l’utilisateur côté base de données.

Il n’est pas nécessairement plus facile ou préférable de mettre en œuvre un modèle RLS intégré plutôt que de le construire spécifiquement pour Tableau. Ces techniques sont généralement mises à profit lorsqu’une entreprise a déjà investi dans ces technologies et qu’elle veut tirer parti de l’investissement.

**Remarque :** pour en savoir plus sur les alternatives que vous pouvez utiliser pour implémenter la sécurité au niveau des lignes dans Tableau, consultez une [Présentation des options de sécurité au niveau des lignes dans Tableau](https://help.tableau.com/current/server-linux/fr-ca/rls_options_overview.htm).

## Emprunt d’identité (Microsoft SQL Server)

Microsoft SQL Server (et quelques systèmes connexes) peut être configuré de sorte que les utilisateurs de la base de données n’aient accès qu’aux vues avec des filtres RLS intégrés, en utilisant des tables de jonction de sécurité ou des vues créées par le DBA. Tableau peut en tirer profit en utilisant un concept appelé « emprunt d’identité ».

Lors de la publication d’une source de données Tableau contenant une connexion MS SQL Server à Tableau Server, deux options d’authentification sont disponibles pour profiter de l’emprunt d’identité. Le menu qui s’affiche varie selon que vous êtes connecté à SQL Server en utilisant l’authentification réseau ou en entrant un nom d’utilisateur/mot de passe.

Pour activer le filtrage RLS pour tout utilisateur autorisé à accéder à la source de données publiée dans Tableau Server, le compte AD Run-As ou les identifiants intégrés SQL Server doivent disposer de l’autorisation EXECUTE AS pour tous les utilisateurs Tableau de la base de données qui auront accès au tableau de bord ou à la source de données. Tous les utilisateurs Tableau doivent exister dans le serveur de base de données en tant qu’utilisateurs, avec les droits SELECT pour les vues auxquelles vous essayez de vous connecter (et auxquelles RLS est appliqué). Voir [Exigences de simulation](https://help.tableau.com/current/server-linux/fr-ca/impers_requ.htm) pour la liste complète des exigences.

**Remarque :**Tableau Bridge ne prend pas en charge l’emprunt d’identité SQL à l’aide de SQL initial

## Kerberos et la délégation restreinte

La délégation restreinte au sein de Tableau Server à l’aide de Kerberos fonctionne de la même manière que l’emprunt d’identité en ce sens qu’elle permet à Tableau Server d’utiliser les identifiants Kerberos de la vue du classeur ou d’une vue pour exécuter une requête au nom de l’utilisateur Viewer. Ainsi, si RLS est configuré sur la base de données, l’utilisateur Viewer du classeur ne verra que ses données.

Pour voir la liste complète des bases de données où la délégation Kerberos est prise en charge, consultez [Activer la délégation Kerberos](https://help.tableau.com/current/server-linux/fr-ca/kerberos_delegation.htm). Active Directory est requis. L’ordinateur sur lequel Tableau Server est installé doit être lié au domaine Active Directory. La [méthode d’authentification](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm#kerberos-environments) spécifiée lors de la publication de la source de données doit être Identifiants de l’utilisateur Viewer.

Notez que Kerberos peut être utilisé pour RLS lorsque vous utilisez Microsoft Analysis Services.

### Cubes de traitement analytique en ligne

Les connexions de type cube de traitement analytique en ligne dans Tableau n’ont pas l’équivalent d’un filtre de source de données, ce qui est requis pour la méthode RLS basée sur la table des droits dans le Tableau, ou pour accéder à la fonction USERNAME(). Pour ces raisons, Kerberos et la délégation contrainte sont une approche recommandée pour RLS avec des base de données OLAP. Tableau peut ainsi exploiter le filtrage utilisateur qui a déjà été mis en œuvre du côté du serveur OLAP.

Si les utilisateurs visualisant le tableau de bord ne font pas partie du domaine, il est possible d’appliquer l’approche manuelle de création des filtres utilisateur. Toutefois, étant donné que l’ensemble de filtres utilisateur généré ne peut pas être ajouté en tant que filtre de source de données et qu’il existera plutôt sur l’étagère Filtres, il est important que la fonctionnalité d’édition Web et de téléchargement de classeurs ne soit autorisée pour aucune vue publiée utilisant cette méthode.

## Délégation SAML et SAP HANA

Si Tableau Server est configuré pour utiliser [Configuration de SSO SAP HANA](https://help.tableau.com/current/server-linux/fr-ca/config_sap_hana_sso.htm) afin de fournir une expérience d’authentification unique, les informations d’identification de l’utilisateur Viewer sont utilisées pour exécuter la requête en tant qu’utilisateur, laquelle s’exécutera avec la sécurité appliquée au niveau utilisateur. La [méthode d’authentification](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm#kerberos-environments) spécifiée lors de la publication de la source de données doit être Identifiants de l’utilisateur Viewer.

## SQL initial pour forcer une session spécifique à l’utilisateur (Oracle VPD)

SQL initial vous permet de spécifier une commande SQL qui est exécutée lorsque la connexion à la base de données vise à configurer les tables temporaires à utiliser pendant la session ou à configurer un environnement de données personnalisé.

Pour Oracle VPD, vous pouvez configurer une session spécifique à un utilisateur en exécutant une procédure stockée ou une fonction particulière afin de définir le contexte de la connexion à la base de données en fonction du nom d’utilisateur de l’utilisateur Tableau :

begin
DBMS\_SESSION.SET\_IDENTIFIER(\[TableauServerUser\]);
end;

Les exigences de haut niveau qui s’appliquent à l’utilisation de RLS sont les mêmes que pour l’emprunt d’identité. Le DBA doit configurer le VPD et tous les utilisateurs associés pour exister dans la base de données.

Sur MS SQL Server, vous pouvez forcer l’exécution d’une commande EXECUTE (cependant, ceci est similaire à ce que Tableau fait déjà avec l’emprunt d’identité)  :

EXECUTE AS USER = \[TableauServerUser\] WITH NO REVERT;

**Remarque :** Si la source de données est intégrée et qu’un utilisateur possède le droit d’édition Web ou de téléchargement du classeur, alors le RLS est inexistant puisque SQL initial qui l’applique peut facilement être supprimé. La source de données doit être publiée séparément plutôt que de rester intégrée au classeur.

## Matrice de comparaison pour les méthodes de sécurité au niveau des lignes

<table class="table--plain"><colgroup><col><col style="width: 28%;"><col style="width: 28%;"><col style="width: 28%;"></colgroup><tbody><tr><td>Méthode</td><td>Utile lorsque</td><td>Avantages</td><td>Inconvénients</td></tr><tr><td>Table des droits (recommandé)</td><td><ul><li>Il existe un concept des droits dans la base de données</li><li>L’entreprise met en place un système de sécurité au niveau des lignes pour la première fois</li></ul></td><td><ul><li>Facilité de test, de mise à jour, de maintenance et de mise à l’échelle</li><li>Fonctionne aussi bien pour les connexions en direct que pour les extraits dans la version 2018.3+</li></ul></td><td><ul><li>Nécessite la création et la maintenance d’une table des droits</li><li>Pourrait nécessiter la sélection et la création de clés appropriées afin d’optimiser les performances</li></ul></td></tr><tr><td>CONTAINS() avec des extraits</td><td><ul><li>Implémentation de RLS dans les extraits antérieurs à la version 2018.3</li></ul></td><td><ul><li>Permet de tirer profit de l’efficacité des extraits</li></ul></td><td><ul><li>Nécessite le mappage de tous les utilisateurs dans une seule colonne</li><li>Difficile de revenir à des connexions en direct en raison du calcul des chaînes</li></ul></td></tr><tr><td>Emprunt d’identité</td><td><ul><li>Chaque utilisateur accédant aux données existera en tant qu’utilisateur sur SQL Server (généralement, des déploiements internes)</li></ul></td><td><ul><li>La sécurité est gérée et maintenue en un seul endroit&nbsp;: la base de données</li></ul></td><td><ul><li>Nécessite que chaque personne accédant à la vue existe en tant qu’utilisateur dans SQL Server</li><li>Fonctionne uniquement pour Microsoft SQL Server</li></ul></td></tr><tr><td>Kerberos</td><td><ul><li>Toutes les bases de données nécessaires sont configurées pour la délégation Kerberos et RLS est configuré sur la base de données (généralement des déploiements internes)</li></ul></td><td><ul><li>Le nom du rôle Viewer apparaît dans les fichiers journaux d’accès de la base de données</li><li>La sécurité est gérée et maintenue dans la base de données</li></ul></td><td><ul><li>Tableau doit être configuré pour utiliser LDAP - Active Directory</li><li>Tableau Server doit être lié au domaine AD</li><li>Chaque utilisateur doit exister dans votre domaine AD</li></ul></td></tr><tr><td>SQL initial</td><td><ul><li>La base de données prend en charge SQL initial et RLS est configuré du côté de la base de données</li></ul></td><td><ul><li>Permet la transmission des paramètres Tableau au moment du chargement</li><li>Connexion dédiée qui ne peut pas être partagée avec d’autres utilisateurs</li><li>Les utilisateurs doivent exister dans la base de données pour exécuter une requête en tant qu’utilisateur</li></ul></td><td><ul><li>Toutes les bases de données ne prennent pas en charge SQL initial</li><li>Incidence possible sur les performances en raison des limitations de partage de la mémoire cache</li></ul></td></tr></tbody></table>