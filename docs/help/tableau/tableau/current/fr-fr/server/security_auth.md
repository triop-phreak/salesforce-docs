---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06d4d3ae2b2e420c71b5a8e30c508e5c874dc07a3fab045810952c5edae43e79
title: Authentification
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/security_auth.md
canonical_url: https://help.tableau.com/current/server/fr-fr/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 371c8edd17414f603a36135584f0e4311d27f3c94bccad4d01e352437d7907bc
description: Understand authentication options for signing in to Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Authentification

L’authentification vérifie l’identité d’un utilisateur. Tous ceux qui doivent disposer d’un accès à Tableau Server, que ce soit pour gérer le serveur, publier, explorer ou administrer du contenu, doivent être ajoutés en tant qu’utilisateurs dans le référentiel Tableau Server. La méthode d’authentification peut être effectuée par Tableau Server (« authentification locale »), ou l’authentification peut être effectuée par un processus externe. Dans ce dernier cas, vous devez configurer Tableau Server pour des technologies d’authentification externe telles que Kerberos, SSPI, SAML ou OpenID. Dans tous les cas, que l’authentification se fasse de manière locale ou externe, chaque identité d’utilisateur doit être représentée dans le référentiel Tableau Server. Le référentiel gère les métadonnées d’autorisation pour les identités d’utilisateurs.

Vous recherchez Tableau Server sur Linux ? Consultez [Authentification](https://help.tableau.com/current/server-linux/fr-fr/security_auth.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Bien que toutes les identités d’utilisateurs soient au bout du compte représentées et stockées dans le référentiel Tableau Server, vous devez gérer les comptes utilisateur pour Tableau Server dans un magasin d’identités. On distingue deux options de magasins d’identités mutuellement exclusives : LDAP et local. Tableau Server prend en charge les répertoires LDAP arbitraires, mais a été optimisé pour l’implémentation Active Directory LDAP. Alternativement, si vous n’exécutez pas un répertoire LDAP, vous pouvez utiliser le magasin d’identités local Tableau Server. Pour plus d’informations, consultez [Magasin d’identités](https://help.tableau.com/current/server/fr-fr/plan_identity_store.htm).

Comme montré sur la table suivante, le type de magasin d’identités que vous implémentez déterminera en partie vos options d’authentification.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Magasin&nbsp;</p><p rowspan="2">d’identités</p></th><th colspan="9">Mécanisme d’authentification</th></tr><tr><td>SAML</td><td>de base</td><td>SAML pour le site</td><td>Kerberos</td><td>(Windows uniquement)<p>Connexion</p><p>automatique</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connect</p></td><td>Applications connectées</td><td>Authentification<p>de confiance</p></td><td>SSL<p>mutuel</p></td></tr><tr><td>Local</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Active<p>Directory</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>LDAP</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr></tbody></table>

Les autorisations d’accès et de gestion sont implémentées via des rôles sur le site. Les rôles sur le site définissent quels utilisateurs sont des administrateurs, et quels utilisateurs sont des consommateurs de contenu et effectuent des publications sur le serveur. Pour plus d’informations sur les administrateurs, rôles sur le site, groupes, utilisateur invité et tâches administratives liées aux utilisateurs, voir [Utilisateurs](https://help.tableau.com/current/server/fr-fr/users.htm) et [Rôles sur le site pour les utilisateurs](https://help.tableau.com/current/server/fr-fr/users_site_roles.htm).

**Remarque** : dans le contexte d’authentification, il est important de comprendre que les utilisateurs ne sont pas autorisés à accéder aux sources de données externes via Tableau Server du fait qu’ils possèdent un compte sur le serveur. En d’autres termes, dans la configuration par défaut, Tableau Server ne joue pas le rôle de proxy pour les sources de données externes. Un accès de ce type nécessite une configuration supplémentaire de la source de données sur Tableau Server ou l’authentification au niveau de la source de données lorsque l’utilisateur se connecte depuis Tableau Desktop.

## Compatibilité de l’authentification supplémentaire

Certaines méthodes d’authentification peuvent être utilisées ensemble. Le tableau suivant présente les méthodes d’authentification qui peuvent être combinées. Les cellules marquées d’un « X » indiquent un ensemble d’authentification compatible. Les cellules vides indiquent des ensembles d’authentification incompatibles.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"></colgroup><tbody><tr><th>&nbsp;</th><td>Applications connectées</td><td>Authentification de confiance</td><td>SAML&nbsp;à l’échelle du serveur</td><td>SAML pour le site</td><td>Kerberos</td><td>(Windows uniquement)<p>Connexion automatique (Microsoft</p><p>SSPI)</p></td><td>SSL mutuel</td><td>OpenID Connect</td></tr><tr><td>Applications connectées à Tableau</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Authentification de confiance</td><td>&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>SAML&nbsp;à l’échelle du serveur</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">N/A</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>SAML pour le site</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Kerberos</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Connexion automatique (Microsoft SSPI)</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>SSL mutuel</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>OpenID Connect</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td></tr><tr><td>Jeton d’accès personnel (PAT)</td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td></tr></tbody></table>

**\*** Les PAT, du fait de leur conception, ne fonctionnent pas directement avec le mécanisme d’authentification répertorié dans ces colonnes pour l’authentifier auprès de l’API REST. Au lieu de cela, les PAT utilisent les informations d’identification du compte utilisateur Tableau Server pour s’authentifier auprès de l’API REST.

## Compatibilité de l’authentification client

### Authentification gérée via une interface utilisateur (UI)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Clients</p></th><th colspan="9">Mécanisme d’authentification</th><td>&nbsp;</td></tr><tr><td>SAML</td><td>de base</td><td>SAML pour le site</td><td>Kerberos</td><td>(Windows uniquement)<p>Connexion</p><p>automatique</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connect</p></td><td>Applications connectées</td><td>Authentification<p>de confiance</p></td><td>SSL<p>mutuel</p></td><td>Jeton d’accès personnel (PAT)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td><p>Tableau Prep Builder</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Tableau Mobile</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p>(iOS uniquement<b>*</b>)</p></td><td style="text-align: center;">X<p><b>**</b></p></td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Navigateurs Web</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p><b>***</b></p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr></tbody></table>

**\*** Kerberos SSO n’est pas pris en charge pour Android, mais un recours au nom d’utilisateur et au mot de passe est possible. Pour plus d’informations, consultez [Remarque 5 : plate-forme Android](https://help.tableau.com/current/server/fr-fr/kerberos_browser.htm#note5).

**\*\*** SSPI n’est pas compatible avec la version Workspace ONE de l’application Tableau Mobile.

**\*\*\*** Dans les workflows d’intégration uniquement.

### Authentification gérée par programmation

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Clients</p></th><th colspan="9">Mécanisme d’authentification</th><td>&nbsp;</td></tr><tr><td>SAML</td><td>de base</td><td>SAML pour le site</td><td>Kerberos</td><td>(Windows uniquement)<p>Connexion</p><p>automatique</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connect</p></td><td>Applications connectées</td><td>Authentification<p>de confiance</p></td><td>SSL<p>mutuel</p></td><td>Jeton d’accès personnel (PAT)</td></tr><tr><td>API REST</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd 2.0</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr></tbody></table>

## Authentification locale

Si le serveur est configuré pour utiliser l’authentification locale, Tableau Server authentifie les utilisateurs. Lorsque les utilisateurs se connectent et saisissent leurs informations d’identification, via Tableau Desktop, tabcmd, l’API ou un client Web, Tableau Server vérifie les informations d’identification.

Pour activer ce scénario, vous devez d’abord créer une identité pour chaque utilisateur. Pour créer une identité, vous spécifiez un nom d’utilisateur et un mot de passe. Pour accéder à un contenu sur le serveur ou interagir avec ce contenu, les utilisateurs doivent également se voir attribuer un rôle sur le site. Les identités de l’utilisateur peuvent être ajoutées à Tableau Server dans l’interface du serveur à l’aide de [Commandes tabcmd](https://help.tableau.com/current/server/fr-fr/tabcmd_cmd.htm) ou de l’[API REST](https://help.tableau.com/current/api/rest_api/fr-fr/help.htm#REST/rest_api.htm).

Vous pouvez également créer des groupes dans Tableau Server pour vous aider à gérer et à attribuer des rôles à des ensembles importants de groupes d’utilisateurs connexes (par exemple "Marketing").

Lorsque vous configurez Tableau Server pour l’authentification locale, vous pouvez définir des stratégies de mot de passe et configurer le verrouillage des comptes en cas de tentatives de mot de passe infructueuses. Consultez [Authentification locale](https://help.tableau.com/current/server/fr-fr/local_auth.htm).

**Remarque :** Tableau avec authentification multifacteur (MFA) est disponible uniquement pour Tableau Cloud.

## Solutions d’authentification externe

Tableau Server peut être configuré pour utiliser diverses solutions d’authentification externe.

### NTLM et SSPI

Si vous configurez Tableau Server pour utiliser Active Directory lors de l’installation, NTLM sera la méthode d’authentification utilisateur par défaut.

Lorsqu’un utilisateur se connecte à Tableau Server depuis Tableau Desktop ou un client Web, les informations d’identification sont transmises à Active Directory, qui les vérifie puis envoie un jeton d’accès à Tableau Server. Tableau Server gère ensuite l’accès utilisateur aux ressources Tableau en fonction des rôles sur le site enregistrés dans le référentiel.

Si Tableau Server est installé sur un ordinateur Windows dans Active Directory, vous avez la possibilité d’activer la connexion automatique. Dans le scénario, Tableau Server utilisera Microsoft SSPI pour connecter automatiquement vos utilisateurs avec leurs nom d’utilisateur et mot de passe Windows. Cette expérience s’apparente à celle d’une signature unique (SSO).

N’activez pas SSPI si vous comptez configurer Tableau Server pour SAML, l’authentification de confiance, un équilibreur de charge ou un serveur proxy. SSPI n’est pas pris en charge dans ces scénarios. Consultez [tsm authentication sspi <commands>](https://help.tableau.com/current/server/fr-fr/cli_authentication_tsm.htm#TSMSspi).

### Kerberos

Vous pouvez configurer Tableau Server en vue de l’utilisation de Kerberos pour Active Directory. Consultez [Kerberos](https://help.tableau.com/current/server/fr-fr/kerberos.htm).

### SAML

Vous pouvez configurer Tableau Server de manière à utiliser l’authentification SAML (Security Assertion Markup Language). Avec SAML, un fournisseur d’identité externe (IdP) authentifie les informations d’authentification de l’utilisateur et envoie une assertion de sécurité à Tableau Server qui fournit des informations sur l’identité de l’utilisateur.

Pour plus d’informations, consultez [SAML](https://help.tableau.com/current/server/fr-fr/saml.htm).

### OpenID Connect

OpenID Connect (OIDC) est un protocole d’authentification standard qui permet aux utilisateurs de s’authentifier auprès d’un fournisseur d’identité (IdP) tel que Google. Après s’être correctement authentifiés auprès de leur IdP, ils sont automatiquement authentifiés auprès de Tableau Server. Pour utiliser OIDC sur Tableau Server, le serveur doit être configuré pour utiliser le magasin d’identités local. Les magasins d’identités Active Directory ou LDAP ne sont pas pris en charge avec OIDC. Pour plus d’informations, voir [OpenID Connect](https://help.tableau.com/current/server/fr-fr/openid_auth.htm).

### SSL mutuel

Avec SSL mutuel, vous pouvez offrir aux utilisateurs de Tableau Desktop, Tableau Mobile et d’autres clients Tableau approuvés une expérience d’accès direct et sécurisé à Tableau Server. Avec SSL mutuel, lorsqu’un client possédant un certificat SSL valide se connecte à Tableau Server, Tableau Server confirme l’existence du certificat client et authentifie l’utilisateur, d’après le nom d’utilisateur figurant sur le certificat client. Si le client ne possède pas un certificat SSL valide, Tableau Server peut refuser la connexion. Pour plus d’informations, consultez [Configurer l’authentification SSL mutuel](https://help.tableau.com/current/server/fr-fr/ssl_config_mutual.htm).

### Applications connectées

#### Approbation directe

Les applications connectées à Tableau permettent une expérience d’authentification transparente et sécurisée en facilitant une relation de confiance explicite entre votre site Tableau Server et les applications externes dans lesquelles le contenu Tableau est intégré. L’utilisation d’applications connectées permet également d’autoriser, par programmation, l’accès à l’API REST de Tableau à l’aide de jetons Web JSON (JWT). Pour plus d’informations, consultez [Utiliser les applications connectées à Tableau pour l’intégration d’applications](https://help.tableau.com/current/server/fr-fr/connected_apps.htm).

#### Approbation EAS ou OAuth 2.0

Vous pouvez enregistrer un serveur d’autorisation externe (EAS) avec Tableau Server pour établir une relation de confiance entre votre Tableau Server et EAS en utilisant le protocole de la norme OAuth 2.0. La relation de confiance offre à vos utilisateurs une expérience d’authentification unique, via votre IdP, pour accéder au contenu Tableau intégré. De plus, l’enregistrement d’un EAS permet d’autoriser, par programmation, l’accès à l’API REST de Tableau à l’aide de jetons Web JSON (JWT). Pour plus d’informations, consultez [Configurer les applications connectées avec la confiance OAuth 2.0](https://help.tableau.com/current/server/fr-fr/connected_apps_eas.htm).

### Authentification de confiance

L’authentification de confiance (également appelée « Tickets de confiance ») vous permet de configurer une relation de confiance entre Tableau Server et un ou plusieurs serveurs Web. Lorsque Tableau Server reçoit des demandes d’un serveur Web de confiance, il suppose que le serveur Web a vérifié toutes les authentifications nécessaires. Tableau Server reçoit la demande avec un jeton ou ticket échangeable, et offre à l’utilisateur une vue personnalisée qui prend en compte son rôle et ses autorisations. Pour plus d’informations, consultez [Authentification de confiance](https://help.tableau.com/current/server/fr-fr/trusted_auth.htm).

### LDAP

Vous pouvez également configurer Tableau Server de manière à ce qu’il utilise LDAP pour l’authentification utilisateur. Les utilisateurs sont authentifiés en soumettant leurs informations d’identification à Tableau Server, qui tente ensuite d’effectuer la liaison à l’instance LDAP à l’aide des informations d’identification de l’utilisateur. Si la liaison fonctionne, les informations d’identification sont valides et Tableau Server accorde une session à l’utilisateur.

Une « liaison » est l’étape de poignée de main/d’authentification qui a lieu lorsqu’un client tente d’accéder à un serveur LDAP. Tableau Server effectue cette opération pour lui-même lorsqu’il émet diverses requêtes de non-authentification associées (par exemple l’importation d’utilisateurs et de groupes).

Vous pouvez configurer le type de liaison que Tableau Server doit utiliser lorsque vous vérifiez les informations d’identification de l’utilisateur. Tableau Server prend en charge GSSAPI et la liaison simple. La liaison simple transmet les informations d’identification directement à l’instance LDAP. Nous vous recommandons de configurer SSL pour crypter la communication de liaison. L’authentification dans ce scénario peut être fournie par la solution LDAP native ou avec un processus externe, par exemple SAML.

Pour des informations sur la planification et la configuration de LDAP, consultez [Magasin d’identités](https://help.tableau.com/current/server/fr-fr/plan_identity_store.htm#plan) et [Référence de configuration du magasin d’identités externe](https://help.tableau.com/current/server/fr-fr/ldap_config.htm).

### SCIM

System for Cross-domain Identity Management (SCIM) dans Tableau Server est une norme d’automatisation du provisionnement et de la gestion des utilisateurs et groupes à partir de fournisseurs d’identité (IdP) externes basés dans le cloud. Bien que SCIM ne soit pas une méthode d’authentification, il permet de provisionner les utilisateurs qui s’authentifient ensuite à l’aide des méthodes configurées pour votre Tableau Server. Pour plus d’informations, voir [SCIM](https://help.tableau.com/current/server/fr-fr/scim_config_online.htm).

## Autres scénarios d’authentification

- API REST : [Connexion et déconnexion (Authentification)](https://help.tableau.com/current/api/rest_api/fr-fr/help.htm#REST/rest_api_concepts_auth.htm)
    
    **Remarque :** l’API REST et tabcmd ne prennent pas en charge l’authentification unique (SSO) SAML.
- Authentification des appareils mobiles : [Authentification unique pour Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_sso.htm)
- Certificat de confiance pour les clients TSM : [Connexion des clients TSM](https://help.tableau.com/current/server/fr-fr/tsm_overview.htm#Connecti)

## Accès aux données et authentification de la source

Vous pouvez configurer Tableau Server de manière à ce qu’il prenne en charge plusieurs protocoles d’authentification différents sur plusieurs sources de données différentes. L’authentification de la connexion de données peut être indépendante de l’authentification Tableau Server.

Par exemple, vous pouvez configurer l’authentification utilisateur pour Tableau Server avec l’authentification locale, tout en configurant l’authentification OAuth ou SAML pour des sources de données spécifiques. Consultez [Authentification de la connexion de données](https://help.tableau.com/current/server/fr-fr/security_data_connection_auth.htm).

## Autres articles de cette section