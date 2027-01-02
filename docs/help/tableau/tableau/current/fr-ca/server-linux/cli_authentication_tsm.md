---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c98f092adcd349e627deebf467f161bb96904803f6406c378ece02b0b261f9b5
title: tsm authentication
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_authentication_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_authentication_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f945758b860078359e29d8b2ddb89e19e275afd3b780cf634f87e606625c1c1
description: Reference for tsm authentication commands to enable and configure Tableau Server user authentication.
---
[Passer au contenu principal](#main-content)

# tsm authentication

Vous pouvez utiliser les commandes `tsm authentication` pour activer, désactiver et configurer les options d’authentification utilisateur pour Tableau Server.

- [identity-migration](#tsm_identity_mig_config)
- [kerberos](#TSMKerb)
    - configure
    - disable
    - enable
- [legacy-identity-mode](#tsm_identity_mig_legacy)
    - enable
    - disable
- [list](#TSMAuthList)
- [mutual-ssl](#TSMMutualSSL)
    - configure
    - disable
    - enable
- [openid](#TSMOIDC)
    - configure
    - disable
    - enable
    - get-redirect-url
    - map-claims
- [pat-impersonation](#TSMpat)
    - disable
    - enable
- [saml](#TSMsaml)
    - configure
    - disable
    - enable
    - export-metadata
    - map-assertions
- [sitesaml](#TSMsitesaml)
    - disable
    - enable
- [sspi](#TSMSspi)
    - disable
    - enable
- [trusted](#TSMTrusted)

## tsm authentication identity-migration configure

Modifiez les paramètres de tâche par défaut pour la migration d’identité. Pour plus d’informations, consultez [Gérer la migration des identités](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_manage.htm).

### Synopsis

`tsm authentication identity-migration configure –job-run-time`

`tsm authentication identity-migration configure –rate`

### Options

\-j,--job-run-time <number>

Facultatif.

Détermine la durée maximale autorisée, en minutes, pendant laquelle la tâche de migration planifiée peut s’exécuter. La valeur par défaut est 120 minutes.

\-r,--rate <number>

Facultatif.

Détermine le nombre de requêtes au cours d’une tâche de migration pouvant s’exécuter par seconde. La valeur par défaut est de 5 requêtes par seconde.

## tsm authentication kerberos <commands>

Activez, désactivez et configurez l’authentification utilisateur Kerberos sur Tableau Server. Consultez [Configurer Kerberos](https://help.tableau.com/current/server-linux/fr-ca/config_kerberos.htm).

### Synopsis

`tsm authentication kerberos configure --keytab-file <keytab_file.keytab> [global options]`

`tsm authentication kerberos enable [global options]`

`tsm authentication kerberos disable [global options]`

### Options pour kerberos configure

\-kt, --keytab-file <keytab\_file.keytab>

Obligatoire.

Spécifie le fichier .keytab de service utilisé pour les demandes à KDC.

## tsm authentication legacy-identity-mode <commands>

Activez ou désactivez le mode de magasin d’identités hérité qui peut être requis lors de la migration des identités. Consultez la section [Impossible de restaurer la sauvegarde](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_troubleshoot.htm#restore) pour déterminer quand utiliser cette commande.

Pour plus d’informations, consultez [À propos de la migration d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_migration.htm).

### Synopsis

`tsm authentication legacy-identity-mode enable`

`tsm authentication legacy-identity-mode disable`

## tsm authentication list

Répertoriez les paramètres de configuration associés à l’authentification existante du serveur.

### Synopsis

`tsm authentication list [--verbose][global options]`

### Options

v, --verbose

Facultatif.

Affichez tous les paramètres configurés.

## tsm authentication mutual-ssl <commands>

Activez, désactivez et configurez SSL mutuel pour l’authentification utilisateur sur Tableau Server. Pour en savoir plus sur SSL mutuel, consultez [Configurer l’authentification SSL mutuel](https://help.tableau.com/current/server-linux/fr-ca/ssl_config_mutual.htm).

Avant d’activer SSL mutuel, vous devez activer et configurer SSL pour la communication externe. Pour plus d’informations, consultez [Configurer SSL pour le trafic HTTP externe vers et depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/ssl_config.htm).

### Synopsis

`tsm authentication mutual-ssl configure [options] [global options]`

`tsm authentication mutual-ssl disable [global options]`

`tsm authentication mutual-ssl enable [global options]`

### Options

\-cf, --ca-cert <certificate-file.crt>

Facultatif.

Spécifie l’emplacement et le nom du fichier pour le fichier de certificat. Le fichier doit être un certificat de confiance valide émis par une autorité de certification (par exemple Verisign).

\-fb, --fallback-to-basic <true | false\>

Facultatif.

Spécifie si Tableau Server doit accepter le nom d’utilisateur et le mot de passe pour l’authentification en cas d’échec de l’authentification SSL.

La valeur par défaut est « false », pour indiquer que, configuré pour SSL mutuel, Tableau Server n’autorise pas la connexion en cas d’échec de l’authentification SSL. Par contre, Tableau Server accepte l’authentification par nom d’utilisateur et mot de passe depuis les clients d’API REST, même si cette option est définie sur `false`.

\-m, --user-name-mapping <upn | ldap | cn>

Facultatif.

Spécifie la syntaxe du nom d’utilisateur (UPN, LDAP ou CN) à récupérer depuis le magasin d’identités ou le répertoire. La syntaxe doit correspondre au format du sujet ou au nom alternatif du sujet sur le certificat utilisateur.

\-rf, --revocation-file <revoke-file.pem\>

Facultatif.

Spécifie l’emplacement et le nom du fichier pour le fichier de liste de révocation du certificat. Ce fichier peut être un fichier .pem ou .der.

## tsm authentication openid <commandes>

Activez, désactivez et configurez l’authentification utilisateur OpenID Connect (OIDC) sur Tableau Server.

### Synopsis

`tsm authentication openid configure [options] [global options]`

`tsm authentication openid disable [global options]`

`tsm authentication openid enable [global options]`

`tsm authentication openid get-redirect-url [global options]`

`tsm authentication openid map-claims [options] [global options]`

`tsm authentication openid enable-slo [options][global options]`

`tsm authentication openid disable-slo [options][global options]`

`tsm authentication openid get-slo-redirect-url [options][global options]`

### Remarques

- Les commandes `tsm authentication openid enable-slo`, `tsm authentication openid disable-slo` et `tsm authentication get-slo-redirect-url` ont été ajoutées dans Tableau Server 2025.3

### Options pour openid configure

**Remarque :** Les options doivent être définies lors de la configuration initiale ou lors de la reconfiguration. Les options individuelles ne peuvent pas être définies séparément.

\-a, --client-authentication <string\>

Obligatoire.

Spécifie la méthode d’authentification clients personnalisée pour OpenID Connect.

Pour configurer Tableau Server de manière à utiliser le fournisseur d’identités Salesforce, définissez cette valeur sur `client_secret_post`.

\-cs, --client-secret <string>

Obligatoire.

Spécifie le secret du client du fournisseur. Il s’agit d’un jeton utilisé par Tableau pour vérifier l’authenticité de la réponse du fournisseur d’identités. Cette valeur est un secret et doit être protégée.

\-cu, --config-url <url>

Obligatoire.

Spécifie l’emplacement du document de découverte de configuration du fournisseur qui contient les métadonnées du fournisseur OpenID. Si le fournisseur héberge un fichier JSON public, utilisez --config-url. Sinon, spécifiez un chemin sur l’ordinateur local et un nom de fichier en utilisant plutôt --metadata-file.

\-mf, --metadata-file <file-path>, --config-file <config-file.json>

Facultatif.

Spécifie le chemin d’accès local au document JSON de découverte OIDC statique.

\-i, --client-id <client-id>

Obligatoire.

Spécifie l’identificateur du client du fournisseur que le fournisseur d’identités a affecté à votre application.

\-id, --ignore-domain <true | false>

Facultatif. Par défaut : `false`

Définissez cette valeur sur `true` si les conditions suivantes sont remplies :

- Vous utilisez des adresses de courriel comme noms d’utilisateur dans Tableau Server
- Vous avez configuré des utilisateurs dans le fournisseur d’identités avec plusieurs noms de domaine
- Vous souhaitez ignorer la partie nom de domaine de la revendication `email` du fournisseur d’identités

Avant de poursuivre, examinez les noms d’utilisateurs qui seront utilisés en définissant cette option sur `true`. Des conflits de nom d’utilisateur peuvent se produire. Dans de tels cas, le risque de divulgation d’informations est élevé. Voir [Configuration requise pour utiliser OpenID Connect](https://help.tableau.com/current/server-linux/fr-ca/openid_auth_requirements.htm).

\-if, --iframed-idp-enabled <true | false>

Facultatif. Par défaut : `false`

Spécifie si le fournisseur d’identités est autorisé au sein d’un iFrame. Le fournisseur d’identités doit désactiver la protection contre les détournements de clics pour autoriser la présentation iFrame.

\-ij, --ignore-jwk <true | false>

Facultatif. Par défaut : `false`

Définissez cette valeur sur `true` si votre fournisseur d’identités ne prend pas en charge la validation JWK. Dans ce cas, nous vous recommandons d’authentifier la communication avec votre fournisseur d’identités en utilisant TLS mutuel ou un autre protocole de sécurité de couche réseau.

\-r, --return-url <return-url>

URL de votre serveur. Il s’agit généralement du nom public de votre serveur, par exemple `"http://example.tableau.com"`.

\-sn, --custom-scope-name <string>

Facultatif.

Spécifie une valeur d’étendue personnalisée liée à l’utilisateur que vous pouvez utiliser pour interroger le fournisseur d’identités. Voir [Configuration requise pour utiliser OpenID Connect](https://help.tableau.com/current/server-linux/fr-ca/openid_auth_requirements.htm).

### Options pour openid map-claims

Utilisez ces options pour modifier les revendications OIDC par défaut que Tableau Server utilisera pour communiquer avec votre fournisseur d’identités. Voir [Configuration requise pour utiliser OpenID Connect](https://help.tableau.com/current/server-linux/fr-ca/openid_auth_requirements.htm).

\-i, --id <string>

Facultatif. Par défaut : `sub`

Modifiez cette valeur si votre fournisseur d’identités n’utilise pas la revendication `sub` pour identifier de manière unique les utilisateurs dans le jeton d’ID. La revendication du fournisseur d’identités que vous spécifiez doit contenir une seule chaîne unique.

\-un, --user-name <string>

Facultatif. Par défaut : `email`

Redéfinissez cette valeur sur la revendication du fournisseur d’identités que votre organisation utilisera pour mapper les noms d’utilisateur stockés dans Tableau Server.

### Remarques

- Les commandes `tsm authentication openid enable-slo`, `tsm authentication openid disable-slo` et `tsm authentication get-slo-redirect-url` ont été ajoutées dans Tableau Server 2025.3.

## tsm authentication pat-impersonation <commands>

Vous pouvez activer et désactiver l’emprunt d’identité des jetons d’accès personnels pour les administrateurs sur Tableau Server.

pour plus d’informations sur les jetons d’accès personnels, consultez [Jetons d’accès personnels](https://help.tableau.com/current/server-linux/fr-ca/security_personal_access_tokens.htm).

### Synopsis

`tsm authentication pat-impersonation disable [global options]`

`tsm authentication pat-impersonation enable [global options]`

Pour voir si l’emprunt d’identité par jeton d’accès personnel est activé, exécutez la commande suivante :

`tsm authentication list`

## tsm authentication saml <commands>

Configurez Tableau Server pour qu’il prenne en charge l’authentification unique à l’aide de SAML 2.0 standard, activez ou désactivez SAML pour un site, mappez les noms d’attribut d’assertion entre Tableau Server et le fournisseur d’identités (IdP).

### Commandes disponibles

`tsm authentication saml configure [options] [global options]`

`tsm authentication saml disable [options] [global options]`

`tsm authentication saml enable [options] [global options]`

`tsm authentication saml export-metadata [options] [global options]`

`tsm authentication saml map-assertions [options]`

## tsm authentication saml configure

Configurez les paramètres SAML pour le serveur. Spécifiez les fichiers de métadonnées et de certificat SAML, fournissez l’information supplémentaire requise, définissez des options supplémentaires.

Si vous configurez SAML pour la première fois ou que vous l’avez précédemment désactivé, vous devez exécuter cette commande avec `tsm authentication saml enable`. Pour plus d’informations, consultez [Configurer SAML à l’échelle du serveur](https://help.tableau.com/current/server-linux/fr-ca/config_saml.htm).

### Synopsis

`tsm authentication saml configure [options] [global options]`

### Options

\-e, --idp-entity-id <id>

Requis pour la configuration SMTP initiale. Sinon, facultatif. Valeur d’ID de l’entité du fournisseur d’identités.

Généralement cette valeur est la même que l’URL de renvoi de Tableau Server (spécifiée dans le paramètre `--idp-return-url`). L’ID d’entité que vous entrez sert de base à la génération d’ID d’entités spécifiques à des sites. Par exemple, si vous entrez ce qui suit :

http://tableau-server

Un site configuré pour SAML peut afficher l’ID d’entité suivante :

http://tableau-server/samlservice/public/sp/metadata?alias=48957410-9396-430a-967c-75bdb6e002a0

Pour trouver l’ID d’entité d’un site, accédez à la page Paramètres du site et sélectionnez l’onglet Authentification. Lorsque SAML est activé, l’ID d’entité est affiché dans la première étape de la configuration de SAML spécifique à un site, l’exportation des métadonnées.

\-r, --idp-return-url <idp-return-url>

Requis pour la configuration SMTP initiale. Sinon, facultatif. URL de renvoi de SAML configurée dans le fournisseur d’identités. Il s’agit généralement de l’URL externe de Tableau Server, par exemple https://tableau-server.

**Remarques**

- http://localhost ne fonctionne pas avec un serveur externe.
- L’ajout d’une barre oblique de fin à l’URL (par exemple https://tableau\_server/) n’est pas pris en charge.

\-i, --idp-metadata <idp-metadata.xml>

Requis pour la configuration SMTP initiale. Sinon, facultatif. Indiquez l’emplacement et le nom du fichier de métadonnées XML que vous avez exporté depuis les paramètres du fournisseur d’identités.

Par exemple, `/var/opt/tableau/tableau_server/data/saml/<metadata-file.xml>`

\-cf, --cert-file <certificate.crt>

Requis pour la configuration SMTP initiale. Sinon, facultatif. Emplacement et nom du fichier pour le fichier de certificat x509 pour SAML. Pour connaître la configuration requise pour le fichier de certificat, consultez [Exigences en matière d’authentification SAML](https://help.tableau.com/current/server-linux/fr-ca/saml_requ.htm).

Par exemple, `/var/opt/tableau/tableau_server/data/saml/<file.crt>`

\-kf, --key-file <certificate.key>

Requis pour la configuration SMTP initiale. Sinon, facultatif. Emplacement et nom du fichier de la clé accompagnant le certificat.

Par exemple, `/var/opt/tableau/tableau_server/data/saml/<file.key>`

Requis pour la configuration SAML initiale lors de l’utilisation de FIPS. Sinon, facultatif. L’emplacement et le nom du fichier pour le fichier de certificat de chiffrement. Pour connaître la configuration requise pour le fichier de certificat, consultez [Exigences en matière d’authentification SAML](https://help.tableau.com/current/server-linux/fr-ca/saml_requ.htm).

Par exemple, `/var/opt/tableau/tableau_server/data/saml/<file.crt>`

Par exemple, `C:\ProgramData\Tableau\Tableau Server\data\saml\<file.crt>`

\-ekf, --fichier-clé-de-chiffrement <FILE-PATH>

Requis pour la configuration SAML initiale lors de l’utilisation de FIPS. Sinon, facultatif. Emplacement et nom du fichier de la clé de chiffrement associée au certificat de chiffrement.

Par exemple, `/var/opt/tableau/tableau_server/data/saml/<file.key>`

Par exemple, `C:\ProgramData\Tableau\Tableau Server\data\saml\<file.key>`

\-a, --max-auth-age <max-auth-age>

Facultatif. La valeur par défaut est -1 (à partir des versions 2020.4.15, 2021.1.12, 2021.2.9,2021.3.8, 20214.4, 2022 et ultérieures de Tableau Server). La valeur par défaut antérieure était 7200 (2 heures).

Nombre maximal de secondes autorisées entre l’authentification de l’utilisateur et le traitement du message AuthNResponse.

Nous vous recommandons de conserver cette valeur par défaut, qui désactive la vérification de la durée maximale d’authentification. Si cette valeur est différente de votre IdP, un message d’erreur de connexion est affiché pour les utilisateurs se connectant à Tableau Server. Pour en savoir plus sur cette erreur, consultez l’article [Intermittent Error "Unable to Sign In" with SAML SSO on Tableau Server](https://kb.tableau.com/articles/issue/intermittent-error-unable-to-sign-in-with-saml-sso-on-tableau-server?lang=fr-ca) dans la base de connaissances Tableau.

\-d, --desktop-access <enable | disable>

Facultatif. La valeur par défaut est « enable ».

Cette option s’applique uniquement au SAML à l’échelle du serveur. Utilisez SAML pour vous connecter au serveur depuis Tableau Desktop. Si l’authentification unique depuis les applications du client Tableau ne fonctionne pas avec votre fournisseur d’identités, vous pouvez définir cette option sur `disable`.

\-m, --mobile-access <enable | disable>

Facultatif. La valeur par défaut est « enable ».

Autorisez l’utilisation de SAML pour la connexion depuis des versions antérieures de l’application Tableau Mobile. Les appareils exécutant l’application Tableau Mobile version 19.225.1731 et supérieure ignorent cette option. Pour désactiver les appareils exécutant l’application Tableau Mobile version 19.225.1731 et supérieure, désactivez SAML comme option de connexion client sur Tableau Server.

\-so, --signout <enable | disable>

Facultatif. Activé par défaut.

Activez ou désactivez la déconnexion SAML pour Tableau Server.

\-su, --signout-url <url>

Facultatif. Entrez l’URL de redirection après que les utilisateurs se sont déconnectés du serveur. Par défaut, il s’agit de la page de connexion de Tableau Server. Vous pouvez spécifier une URL absolue ou relative.

### Exemple

`tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata /var/opt/tableau/tableau_server/data/saml/<metadata.xml> --idp-return-url https://tableau-server --cert-file /var/opt/tableau/tableau_server/data/saml/<file.crt> --key-file /var/opt/tableau/tableau_server/data/saml/<file.key>`

## tsm authentication saml enable et saml disable

Activez ou désactivez l’authentification SAML au niveau du serveur. Dans ce contexte, tous les sites et utilisateurs que vous activez pour SAML ont affaire à un seul fournisseur d’identités.

### Synopsis

`tsm authentication saml enable [global options]`

`tsm authentication saml disable [global options]`

## tsm authentication saml export-metadata

Exportez le fichier de métadonnées .xml Tableau Server que vous utiliserez pour configurer le fournisseur d’identités SAML.

### Synopsis

`tsm authentication saml export-metadata [options] [global options]`

### Options

\-f, --file \[/path/to/file.xml\]

Facultatif.

Spécifie l’emplacement et le nom de fichier où les métadonnées seront écrites. Si vous n’incluez pas cette option, `export-metadata` enregistre le fichier sur le répertoire actuel et le nomme `samlmetadata.xml`.

\-o, --overwrite

Facultatif.

Écrase un fichier existant du même nom que celui spécifié dans `-f`, ou du nom par défaut si `-f` n’est pas inclus. Si un fichier spécifié dans `-f` existe et que `-o` n’est pas inclus, la commande ne remplace pas le fichier existant.

## tsm authentication saml map-assertions

Mappe les attributs entre le fournisseur d’identités et Tableau Server. Fournissez le nom que le fournisseur d’identités utilise pour l’attribut spécifié dans chaque argument.

### Synopsis

`tsm authentication saml map-assertions --user-name <user-name> [global options]`

### Options

\-r, --user-name <user-name-attribute>

Facultatif. L’attribut dans lequel le fournisseur d’identités stocke le nom d’utilisateur. Sur Tableau Server, il s’agit du nom d’affichage.

\-e, --email <email-name-attribute>

Ne pas utiliser. Cette option n’est pas prise en charge par Tableau.

\-o, --domain <domain-name-attribute>

Facultatif. L’attribut dans lequel le fournisseur d’identités stocke le nom de domaine. Utilisez cette option si vous ajoutez des utilisateurs d’un domaine différent du domaine de l’ordinateur Tableau Server. Pour plus d’informations, consultez [Exécution de plusieurs domaines](https://help.tableau.com/current/server-linux/fr-ca/saml_requ.htm#multiple_domains).

\-d --display-name <display-name-attribute>

Ne pas utiliser. Cette option n’est pas prise en charge par Tableau.

### Exemple pour saml map-assertions

`tsm authentication saml map-assertions --user-name=<sAMAccountName> --domain=<FQDM>` ou `tsm authentication saml map-assertions --user-name=jnguyen --domain=example.myco.com`

## tsm authentication sitesaml enable et sitesaml disable

Configurez le serveur de manière à activer ou désactiver l’authentification SAML au niveau du site. L’activation de l’authentification SAML spécifique à un site vous permet d’accéder à Paramètres > onglet Authentification dans l’interface Web de Tableau Server. L’onglet Authentification contient les paramètres de configuration SAML spécifique à un site.

Utilisez la commande `sitesaml enable` avec `saml configure` si vous n’avez pas encore configuré le serveur de manière à autoriser SAML spécifique à un site. Pour plus d’informations, consultez [Configurer SAML spécifique à un site](https://help.tableau.com/current/server-linux/fr-ca/saml_site_specific.htm).

### Synopsis

`tsm authentication sitesaml enable [global options]`

`tsm authentication sitesaml disable [global options]`

## tsm authentication sspi <commands>

Cette commande fonctionnera uniquement dans Tableau Server sur Windows. Si vous tentez d’activer SSPI dans Tableau Server sur Linux, vous verrez s’afficher une erreur.

Activez ou désactivez la connexion automatique à l’aide de Microsoft SSPI.

Si vous utilisez Active Directory pour l’authentification, vous avez la possibilité d’activer l’ouverture de session automatique, qui utilise Microsoft SSPI pour connecter automatiquement vos utilisateurs avec leurs nom d’utilisateur et mot de passe Windows. Cette expérience s’apparente à celle d’une authentification unique (SSO).

N’activez pas SSPI si vous comptez configurer Tableau Server pour SAML, l’authentification de confiance, un équilibreur de charge ou un serveur proxy. SSPI n’est pas pris en charge dans ces scénarios.

### Synopsis

`tsm authentication sspi disable [global options]`

`tsm authentication sspi enable [global options]`

Comme pour toutes les commandes d’authentification, vous devez exécuter `tsm pending-changes apply` après avoir exécuté cette commande.

## tsm authentication trusted <commands>

Configurez l’authentification de confiance (billets approuvés) pour l’authentification utilisateur sur Tableau Server.

### Synopsis

`tsm authentication trusted configure [options] [global options]`

### Options

\-th, --hosts <string>

Facultatif.

Spécifie les noms d’hôte de confiance (ou les adresses IPv4) des serveurs Web qui hébergeront les pages avec contenu Tableau.

S’il y a plusieurs valeurs, entrez les noms dans une liste de valeurs séparée par des virgules où chaque valeur est encapsulée dans des guillemets doubles.

Par exemple :

tsm authentication trusted configure -th "192.168.1.101", "192.168.1.102", "192.168.1.103" 

ou

tsm authentication trusted configure -th "webserv1", "webserv2", "webserv3" 

\-t, --token-length <integer>

Facultatif.

Détermine le nombre de caractères de chaque billet de confiance. La valeur par défaut de 24 caractères fournit 144 bits de caractère aléatoire. Elle peut être remplacée par un nombre entier compris entre 9 et 255 inclus.

## Options globales

\-h, --help

Facultatif.

Affichez l’aide de la commande.

\-p, --password <password>

Requis, en même temps que `-u` ou `--username` si aucune session n’est active.

Spécifiez le mot de passe de l’utilisateur spécifié dans `-u` ou `--username`.

Si le mot de passe inclut des espaces ou des caractères spéciaux, mettez-le entre guillemets :

`--password 'my password'`

\-s, --serveur https://<hostname>:8850</hostname>

Facultatif.

Utilisez l’adresse spécifiée pour Tableau Services Manager. L’URL doit commencer par `https`, inclure le port 8850 et utiliser le nom de serveur, et non l’adresse IP. Par exemple, `https://<tsm_hostname>:8850`. Si aucun serveur n’est spécifié, `https://<localhost | dnsname>:8850` est présupposé.

\--trust-admin-controller-cert

Facultatif.

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server-linux/fr-ca/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.