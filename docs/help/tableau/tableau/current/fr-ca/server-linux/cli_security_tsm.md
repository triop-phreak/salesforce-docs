---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62a2ce74af46cc6c59e79ccbf4d22706bf171d18d9694c2c9fe96e5b1c2c18b1
title: tsm security
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_security_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3cc581b92ee5c8e1b493cf2ea44f1f12db72b80d7d20abd56696d031723fb6a
description: Reference for tsm security commands to configure external gateway SSL and repository (Postgres) SSL.
---
[Passer au contenu principal](#main-content)

# tsm security

Utilisez les commandes `tsm security` pour configurer la prise en charge de Tableau Server pour SSL externe (passerelle) ou SSL du référentiel (Postgres). La configuration de SSL pour le référentiel inclut l’option d’activation de SSL sur les connexions directes depuis les clients Tableau (y compris Tableau Desktop, Tableau Mobile et les navigateurs Web) vers le référentiel.

- [tsm security authorize-credential-migration](#authorize-credential-migration)
- [tsm security cancel-credential-migrations](#cancel-credential-migrations)

- tsm security coordination-service-internal-cert
    - [tsm security coordination-service-internal-cert set](#coordination-service-internal-cert-set)
    - [tsm security coordination-service-internal-cert reset](#coordination-service-internal-cert-reset)
    - [tsm security coordination-service-internal-cert list](#coordination-service-internal-cert-list)
- tsm security custom-cert
    - [tsm security custom-cert add](#custom-cert-add)
    - [tsm security custom-cert delete](#custom-cert-delete)
    - [tsm security custom-cert list](#custom-cert-list)

- tsm security custom-indexandsearch-ssl
    - [tsm security custom-indexandsearch-ssl add](#custom-indexsearch-add)
    - [tsm security custom-indexandsearch-ssl list](#custom-indexsearch-list)

- tsm security custom-tsm-ssl
    - [tsm security custom-tsm-ssl disable](#custom-tsm-ssl-disable)
    - [tsm security custom-tsm-ssl enable](#custom-tsm-ssl-enable)
    - [tsm security custom-tsm-ssl list](#custom-tsm-ssl-list)

- tsm security external-ssl
    - [tsm security external-ssl disable](#external-ssl-disable)
    - [tsm security external-ssl enable](#external-ssl-enable)
    - [tsm security external-ssl list](#external-ssl-list)
- tsm security internal-cert
    - [tsm security internal-cert list](#internal-cert-list)
    - [tsm security internal-cert reset](#internal-cert-reset)
    - [tsm security internal-cert reset-all](#internal-cert-reset-all)
    - [tsm security internal-cert set](#internal-cert-set)
    - [tsm security internal-cert set-all](#internal-cert-set-all)
- tsm security
    - [tsm security kms set-mode aws](#kms-set-aws)
    - [tsm security kms set-mode azure](#kms-set-azure)
    - [tsm security kms set-mode local](#kms-set-local)
    - [tsm security kms status](#kms-status)
- tsm security vizql-extsvc-ssl
    - [tsm security maestro-rserve-ssl disable](#maestro-rserve-ssl-disable)
    - [tsm security maestro-rserve-ssl enable](#maestro-rserve-ssl-enable)
- tsm security maestro-tabpy-ssl
    - [tsm security maestro-tabpy-ssl disable](#maestro-tabpy-ssl-disable)
    - [tsm security maestro-tabpy-ssl enable](#maestro-tabpy-ssl-enable)
- [tsm security regenerate-internal-tokens](#regenerate-tokens)
- tsm security repository-ssl
    - [tsm security repository-ssl disable](#postgres-ssl-disable)
    - [tsm security repository-ssl enable](#postres-ssl-enable)
    - [tsm security repository-ssl get-certificate-file](#postgres-ssl-cert)
    - [tsm security repository-ssl list](#postgres-ssl-list)
- [tsm security rotate-coordination-service-secrets](#tsm_security_rotate-coordination-service-secrets)
- Depuis la version 2020.2, pour configurer les extensions d’analytiques Rserve et TabPy, utilisez les pages d’administration de Tableau Server. Consultez [Configurer les connexions avec les extensions d’analytique](https://help.tableau.com/current/server-linux/fr-ca/config_r_tabpy.htm).

## Conditions préalables

Avant de configurer SSL, vous devez acquérir des certificats, puis les copier sur l’ordinateur exécutant le processus de passerelle Tableau Server. Une préparation supplémentaire est requise pour activer les connexions directes depuis les clients. Pour en savoir plus, consultez les articles suivants :

[Configurer SSL pour le trafic HTTP externe vers et depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/ssl_config.htm)

[Configurer SSL pour la communication Postgres interne](https://help.tableau.com/current/server-linux/fr-ca/ssl_config_postgres.htm)

 Pour en savoir plus sur SSL mutuel (réciproque), consultez [Configurer l’authentification SSL mutuel](https://help.tableau.com/current/server-linux/fr-ca/ssl_config_mutual.htm) et [Commandes tsm authentication mutual-ssl](https://help.tableau.com/current/server-linux/fr-ca/cli_authentication_tsm.htm#TSMMutualSSL).

## tsm security authorize-credential-migration

Autorise un utilisateur Tableau à migrer les informations d’identification intégrées à partir d’une installation Tableau Server vers un site Tableau Cloud à l’aide de Content Migration Tool. Tableau Server et Tableau Cloud doivent disposer d’une licence Advanced Management valide pour migrer le contenu. Pour plus d’informations, consultez [Migrer des classeurs et des sources de données avec des informations d’identification intégrées](https://help.tableau.com/current/server-linux/fr-ca/cmt-migration_embedded_credentials.htm).

Vous pouvez annuler l’autorisation à l’aide de la commande [`tsm security cancel-credential-migrations`](#cancel-credential-migrations).

### Synopsis

`tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`

### Options

\--source-site-url-namespace

Obligatoire. L’ID de site du site Tableau Server. L’ID de site est utilisé dans l’URL pour identifier le site de manière unique.

Par exemple, un site nommé West Coast Sales peut disposer d’un ID de site west-coast-sales.

\--destination-site-url-namespace

Obligatoire. L’ID de site du site Tableau Cloud. L’ID de site est utilisé dans l’URL pour identifier le site de manière unique.

\--destination-server-url

Obligatoire. URL du pod sur lequel votre site Tableau Cloud est déployé. L’URL que vous spécifiez doit inclure une barre oblique finale (`/`).

Votre module s’affiche dans la première partie de l’URL du site après que vous vous êtes connecté à Tableau Cloud. Par exemple, `https://10az.online.tableau.com/` est le pod États-Unis - Ouest (10AZ). Pour plus d’informations sur les modules, consultez la page [Salesforce Trust](https://status.salesforce.com/products/tableau).

\--authorized-migration-runner

Obligatoire. Nom d’utilisateur de l’utilisateur Tableau Server autorisé à migrer les informations d’identification intégrées.

\--destination-public-encryption-key

Obligatoire. Spécifiez la clé publique générée sur le site Tableau Cloud.

\--expiration-time-in-days

Facultatif. Nombre de jours avant l’expiration de l’autorisation. La valeur par défaut est 7 jours.

**Version :** retiré dans la version 2023.1. Depuis la version 2023.1.0, cette option n’est plus valide et génère une erreur si elle est utilisée. La valeur d’expiration est codée en dur sur 7 jours.

### Exemple

L’exemple suivant autorise l’utilisateur « admin » à migrer des classeurs et des sources de données publiées avec des informations d’identification intégrées du site Tableau Server « ExempleA » vers le site Tableau Cloud « ExempleB ». L’autorisation expirera dans 9 jours.

`tsm security authorize-credential-migration --source-site-url-namespace ExampleA --destination-site-url-namespace ExampleB --destinationServerUrl https://10ay.online.tableau.com/ --authorized-migration-runner admin --destination-public-encryption-key <public key> --expiration-time-in-days 9`

## tsm security cancel-credential-migrations

Annule les autorisations accordées pour la migration des informations d’identification intégrées à l’aide de Content Migration Tool. Pour plus d’informations, consultez Migration de classeurs et de sources de données avec des informations d’identification intégrées.

### Synopsis

`tsm security cancel-credential-migrations --source-site-url-namespace <Tableau Server site ID>`

### Options

\--source-site-url-namespace

Obligatoire. L’ID de site du site Tableau Server. L’ID de site est utilisé dans l’URL pour identifier le site de manière unique.

Par exemple, un site nommé West Coast Sales peut disposer d’un ID de site west-coast-sales.

## tsm security coordination-service-internal-cert list

**Version :** ajouté dans la version 2026.3.0.

Répertoriez le certificat de service de coordination (ZooKeeper) configuré.

### Synopsis

`tsm security coordination-service-internal-cert list [global options]`

## tsm security coordination-service-internal-cert reset

**Version :** ajouté dans la version 2026.3.0.

Rétablissez le service de coordination (ZooKeeper) sur un certificat auto-signé, généré par TSM. Comme lors de la configuration du certificat, déclenche une rotation continue à l’échelle du groupement.

### Synopsis

`tsm security coordination-service-internal-cert reset [global options]`

## tsm security coordination-service-internal-cert set

**Version :** ajouté dans la version 2026.3.0.

Définissez un certificat mTLS personnalisé pour le service de coordination (ZooKeeper). Étant donné que le service de coordination utilise un espace de nom ZooKeeper distinct ainsi qu’une rotation sur trois phases, il est configuré avec sa propre commande plutôt qu’avec `[tsm security internal-cert set](#internal-cert-set)`.

La configuration de ce certificat déclenche une rotation continue en trois phases (double confiance) à l’échelle du groupement, qui prend environ de 10 à 15 minutes.

**Attention** : en raison d’une dépendance circulaire, une rotation défaillante du service de coordination peut être difficile à récupérer, et le chemin de récupération dédié nécessite un temps d’arrêt. En raison des enjeux élevés de ce déploiement, nous vous recommandons de valider au préalable la compatibilité de ce certificat de service dans un environnement hors production. Pour les étapes de récupération, consultez [Configuration de certificats internes personnalisés pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/internal-certs-server.htm#recover-coordination-service-cert).

### Synopsis

`tsm security coordination-service-internal-cert set --server-cert <file.crt> --server-key <file.key> --client-cert <file.crt> --client-key <file.key> [--server-chain <file.crt>] [--client-chain <file.crt>] [--server-passphrase <passphrase>] [--client-passphrase <passphrase>] [global options]`

### Options

\--server-cert <file.crt>

Obligatoire. Spécifiez le chemin vers un fichier de certificat serveur X.509 valide codé au format PEM.

\-- server-key <file.key>

Obligatoire. Spécifiez le chemin vers un fichier de clé privée serveur RSA ou ECC valide (PKCS#1 ou PKCS#8).

\--client-cert <file.crt>

Obligatoire. Spécifiez le chemin vers un fichier de certificat client X.509 valide codé au format PEM.

\--client-key <file.key>

Obligatoire. Spécifiez le chemin vers un fichier de clé privée client RSA ou EDC valide (PKCS#1 ou PKCS#8).

\--server-chain <file.crt>

Facultatif. Spécifiez le chemin vers le fichier de chaîne de certificats serveur.

\--client-chain <file.crt>

Facultatif. Spécifiez le chemin vers le fichier de chaîne de certificats client.

\--server-passphrase <passphrase>

Facultatif. La phrase de passe pour un fichier de clé privée serveur chiffrée.

\--client-passphrase <passphrase>

Facultatif. La phrase de passe pour un fichier de clé privée client chiffrée.

## tsm security custom-cert add

Cette commande est spécifique aux connexions entre un serveur SMTP et Tableau Server.

Ajoute un certificat CA personnalisé à Tableau Server. Ce certificat est utilisé en option pour établir une communication TLS de confiance entre un serveur SMTP et Tableau Server.

S’il existe déjà un certificat personnalisé, cette commande échouera. Vous pouvez supprimer le certificat personnalisé existant à l’aide de la commande `tsm security custom-cert delete`.

**Remarque :** le certificat que vous ajoutez avec cette commande peut être utilisé par d’autres services Tableau Server pour les connexions TLS.

Dans le cadre de votre plan de récupération après sinistre, nous vous recommandons de conserver une sauvegarde du fichier de certificat dans un emplacement sûr hors de Tableau Server. Le fichier de certificat que vous ajoutez à Tableau Server sera stocké et distribué à d’autres nœuds par le service des fichiers client. Toutefois, le fichier n’est pas stocké dans un format récupérable. Consultez [Service des fichiers client Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_process_cfs.htm).

### Synopsis

`tsm security custom-cert add --cert-file <file.crt> [global options]`

### Options

\-cf, --cert-file <file.crt>

Obligatoire. Spécifiez le nom d’un fichier de certificat au format PEM ou DER valide.

## tsm security custom-cert delete

Cette commande est spécifique aux connexions entre un serveur SMTP et Tableau Server.

Supprime le certificat personnalisé existant du serveur. Ceci vous permet d’ajouter un nouveau certificat personnalisé.

### Synopsis

`tsm security custom-cert delete[global options]`

## tsm security custom-cert list

Cette commande est spécifique aux connexions entre un serveur SMTP et Tableau Server.

Répertoriez les détails du certificat personnalisé utilisé pour les connexions entre un serveur SMTP et Tableau Server.

### Synopsis

`tsm security custom-cert list[global options]`

## tsm security custom-indexandsearch-ssl add

Ajoutez des certificats personnalisés pour Index et Serveur de recherche pour Tableau Server 2023.1 et versions ultérieures. La mise en œuvre SSL est basée sur la mise en œuvre Opensearch.org TLS. Consultez [Configuration des certificats TLS](https://opensearch.org/docs/latest/security/configuration/tls/) pour plus d’informations.

\--admin <file.crt>

Obligatoire.

Fichier de certificat Admin. Spécifiez le chemin vers un certificat x509 valide codé au format PEM possédant une extension .crt.

\--admin-key <file.key>

Obligatoire.

Spécifiez le chemin vers un fichier de clé privée RSA ou DSA valide, avec l’extension .key par convention.

\-- ca <file.crt>

Obligatoire.

Fichier CA de confiance. Spécifiez le chemin vers un certificat x509 valide codé au format PEM possédant une extension .crt.

\--node <file.crt>

Obligatoire.

Fichier de certificat de nœud. Spécifiez le chemin vers un certificat x509 valide codé au format PEM possédant une extension .crt. Cette commande distribuera ce certificat à chaque nœud du regroupement. Utilisez un certificat générique pour autoriser le tableau complet de noms distinctifs (DN) de nœud dans un seul certificat.

\-- node-key <file.key>

Obligatoire.

Spécifiez le chemin vers un fichier de clé privée RSA ou DSA valide, avec l’extension .key par convention.

### Synopsis

`tsm security custom-indexandsearch-ssl add --node <file.crt> --admin <file.crt> --node-key <file.key> --admin-key <file.key> --ca <file.crt> [parameters] [global options]`

## tsm security custom-indexandsearch-ssl list

Répertoriez les détails de la configuration des certificats personnalisés SSL Index et Serveur de recherche.

### Synopsis

`tsm security custom-indexandsearch-ssl list[global options]`

## tsm security custom-tsm-ssl disable

Désactivez le certificat SSL personnalisé pour les connexions au contrôleur TSM. Revenez à un certificat auto-signé et géré automatiquement.

### Synopsis

`tsm security custom-tsm-ssl disable [global options]`

## tsm security custom-tsm-ssl enable

Activez le certificat SSL personnalisé pour les connexions au contrôleur TSM pour Tableau Server 2023.1 et versions ultérieures. Si vous avez déjà activé SSL et devez mettre à jour un certificat expiré, utilisez la commande suivante.

\-cf,--cert-file <file.crt>

Obligatoire.

Spécifiez le chemin vers un certificat x509 valide codé au format PEM possédant une extension .crt. Le nom du sujet sur le certificat doit correspondre au nom d’hôte ou à l’adresse IP de l’ordinateur Tableau sur lequel le contrôleur d’administration est exécuté. Par défaut, le contrôleur d’administration s’exécute sur le premier nœud d’un déploiement de Tableau Server.

\-kf,--key-file <file.key>

Obligatoire.

Spécifiez le chemin vers un fichier de clé privée RSA ou DSA valide (PKCS#8), avec l’extension .key par convention. Cette clé ne peut pas être protégée par une phrase de passe.

\--chain-file <file.crt>

Facultatif.

Spécifiez le chemin vers le fichier de chaîne de certificats (.crt)

Le fichier de chaîne est une concaténation de tous les certificats constituant la chaîne de certificats du certificat du serveur.

Tous les certificats présents dans le fichier doivent être de type x509 PEM et l’extension du fichier doit être .crt (et non .pem).

\--skip-validation

Facultatif

Passez cette option pour ignorer la vérification de la racine de l’autorité de certification.

### Synopsis

`tsm security custom-tsm-ssl enable --key-file <file.key> --cert-file <file.crt> [global options]`

## tsm security custom-tsm-ssl list

Répertoriez les détails de la configuration du certificat personnalisé.

### Synopsis

`tsm security custom-tsm-ssl list[global options]`

## tsm security external-ssl disable

Supprime les paramètres de configuration SSL existants du serveur et arrête le chiffrement du trafic entre les clients externes et le serveur.

### Synopsis

`tsm security external-ssl disable [global options]`

## tsm security external-ssl enable

Activez et spécifiez les fichiers de certificat et de clé pour SSL sur une communication HTTP externe.

### Synopsis

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key> [options] [global options]`

### Options

\--cert-file <file.crt>

Obligatoire. Spécifiez le nom d’un certificat x509 valide codé au format PEM possédant une extension .crt.

\--key-file <file.key>

Obligatoire. Spécifiez un fichier de la clé privée RSA ou DSA valide (avec l’extension .key par convention).

\--chain-file <chainfile.crt>

Spécifiez le fichier de chaîne de certificats (.crt)

Un fichier de chaîne de certificats est requis pour Tableau Desktop sur le Mac. Dans certains cas, il peut aussi être requis pour Tableau Mobile.

Certains fournisseurs de certificats émettent deux certificats pour Apache. Le deuxième certificat est un fichier de chaîne, une concaténation de tous les certificats constituant la chaîne de certificats du certificat du serveur.

Tous les certificats présents dans le fichier doivent être de type x509 PEM et l’extension du fichier doit être .crt (et non .pem).

\--passphrase

Facultatif. Phrase de passe pour le fichier de certificat. La phrase de passe que vous entrez sera chiffrée en période d’inactivité.

**Remarque :** si vous créez un fichier de clé de certificat avec une phrase de passe, vous ne pouvez pas réutiliser la clé de certificat SSL pour SAML.

\--protocols <liste des protocoles>

Facultatif. Spécifiez les versions du protocole TLS (Transport Layer Security) que vous souhaitez autoriser ou interdire.

TLS est une version améliorée de SSL. Tableau Server utilise TLS pour authentifier et chiffrer les connexions. Les valeurs acceptées incluent les versions de protocole prises en charge par Apache. Pour désactiver un protocole, ajoutez le caractère moins (-) devant la version du protocole.

Paramètre par défaut : `"all, -SSLv2, -SSLv3"`

Ce paramètre par défaut n’autorise pas explicitement les clients à utiliser les protocoles SSL v2 ou SSL v3 pour se connecter à Tableau Server. Nous recommandons toutefois d’interdire également les protocoles TLS v1 et TLS v1.1.

Avant d’interdire une version spécifique de TLS, vérifiez que les navigateurs depuis lesquels vos utilisateurs se connectent à Tableau Server prennent en charge TLS v1.2. Il se peut que vous deviez conserver la prise en charge de TLSv1.1 jusqu’à ce que les navigateurs soient mis à jour.

Si vous n’avez pas besoin de prendre en charge TLS v1 ou v1.1, utilisez la commande suivante pour autoriser TLS v1.2 (à l’aide de la valeur `all`), et interdire explicitement SSL v2, SSL v3, TLS v1 et TLS v1.1.

`tsm security external-ssl enable --cert-file file.crt --key-file file.key --protocols "all -SSLv2 -SSLv3 -TLSv1 -TLSv1.1"`

## tsm security external-ssl list

Affiche une liste des paramètres liés à la configuration de SSL externe de la passerelle. La liste inclut les noms des fichiers de certificat utilisés, mais non leur emplacement.

### Synopsis

`tsm security external-ssl list [global options]`

## tsm security internal-cert list

**Version :** ajouté dans la version 2026.3.0.

Répertoriez les certificats internes configurés. Exécutez la commande sans l’option `--name` pour afficher les noms des services disponibles. Spécifiez `--name` pour afficher la configuration d’un seul service.

### Synopsis

`tsm security internal-cert list [--name <service>] [global options]`

### Options

\--name <service>

Facultatif. Le nom d’un service interne unique. S’il n’est pas renseigné, la commande répertorie les noms des services disponibles.

## tsm security internal-cert reset

**Version :** ajouté dans la version 2026.3.0.

Rétablissez un service interne unique sur un certificat auto-signé, généré par TSM. Dans la plupart des cas d’échec, l’exécution de cette commande est suffisante pour ramener le service à un état de certificat auto-signé propre.

Cette commande reporte une modification en attente. Pour l’appliquer, exécutez `tsm pending-changes apply`.

### Synopsis

`tsm security internal-cert reset --name <service> [global options]`

### Options

\--name <service>

Obligatoire. Le nom du service interne à réinitialiser. Pour voir les noms des services disponibles, exécutez `tsm security internal-cert list`.

## tsm security internal-cert reset-all

**Version :** ajouté dans la version 2026.3.0.

Rétablissez tous les services internes sur des certificats auto-signés générés par TSM. Dans la plupart des cas d’échec, l’exécution de cette commande est suffisante pour ramener tous les services à un état de certificat auto-signé propre.

Comme [`tsm security internal-cert set-all`](#internal-cert-set-all), cette commande s’exécute immédiatement et redémarre Tableau Server. Vous n’exécutez pas une instance `tsm pending-changes apply` distincte. Utilisez `--ignore-prompt` pour ignorer la confirmation de redémarrage.

### Synopsis

`tsm security internal-cert reset-all [--exclude <targets>] [--ignore-prompt] [global options]`

### Options

\--exclude <targets>

Facultatif. Une liste de cibles à exclure de la réinitialisation. Les cibles valides sont `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService`, ou tout nom de service individuel renvoyé par `tsm security internal-cert list`.

\--ignore-prompt

Facultatif. Effectuez le redémarrage (si nécessaire) sans demander de confirmation.

## tsm security internal-cert set

**Version :** ajouté dans la version 2026.3.0.

Définissez un certificat personnalisé pour un service interne unique. Pour les services mTLS, vous devez également fournir le certificat client et la clé à l’aide des options `--client-cert-file` et `--client-key-file`.

Cette commande reporte une modification en attente. Pour l’appliquer, exécutez `tsm pending-changes apply`.

**Remarque** : Cette commande utilise l’option `--chain` pour spécifier le fichier de chaîne de certificats. La commande en lot [`tsm security internal-cert set-all`](#internal-cert-set-all) utilise `--chain-file` dans le même but.

### Synopsis

`tsm security internal-cert set --name <service> --cert-file <file.crt> --key-file <file.key> [--chain <file.crt>] [--passphrase <passphrase>] [--client-cert-file <file.crt>] [--client-key-file <file.key>] [--client-chain <file.crt>] [--client-passphrase <passphrase>] [global options]`

### Options

\--name <service>

Obligatoire. Le nom du service interne à configurer. Pour voir les noms des services disponibles, exécutez `tsm security internal-cert list`.

\--cert-file <file.crt>

Obligatoire. Spécifiez le chemin vers un fichier de certificat serveur X.509 valide codé au format PEM.

\--key-file <file.key>

Obligatoire. Spécifiez le chemin vers un fichier de clé privée RSA ou ECC valide (PKCS#1 ou PKCS#8).

\--chain <file.crt>

Facultatif. Spécifiez le chemin vers le fichier de chaîne de certificats. Consultez les [tsm security](#internal-cert-prerequisites) pour connaître les exigences de chaîne.

\--passphrase <passphrase>

Facultatif. La phrase de passe pour un fichier de clé privée chiffrée.

\--client-cert-file <file.crt>

Requis pour les services mTLS. Spécifiez le chemin vers un fichier de certificat client X.509 valide codé au format PEM.

\--client-key-file <file.key>

Requis pour les services mTLS. Spécifiez le chemin vers un fichier de clé privée client RSA ou EDC valide (PKCS#1 ou PKCS#8).

\--client-chain <file.crt>

Facultatif. Pour les services mTLS, spécifiez le chemin d’accès du fichier de chaîne de certificats client.

\--client-passphrase <passphrase>

Facultatif. Pour les services mTLS, la phrase de passe pour un fichier de clé privée client chiffrée.

### Exemple

L’exemple suivant définit un certificat personnalisé pour le service `hyper`, puis applique la modification en attente :

`tsm security internal-cert set --name hyper --cert-file server.crt --key-file server.key --chain chain.crt`

`tsm pending-changes apply`

## tsm security internal-cert set-all

**Version :** ajouté dans la version 2026.3.0.

Appliquez un seul jeu de certificats à tous les services internes en même temps. Configure les 12 types de certificats internes avec les trois sous-systèmes préexistants (Repository SSL, TSM Controller SSL et OpenSearch), pour un total de 15 certificats internes.

**Remarque** : La commande `set-all` est une commodité qui applique le même matériel de certificat à tous les services. Définir chaque certificat individuellement avec [`tsm security internal-cert set`](#internal-cert-set) est plus sécuritaire.

Contrairement à `tsm security internal-cert set`, cette commande s’exécute immédiatement : elle arrête, reconfigure et redémarre Tableau Server par elle-même. Vous n’exécutez pas une instance `tsm pending-changes apply` distincte. Utilisez `--ignore-prompt` pour ignorer la confirmation de redémarrage.

Le déploiement se produit dans approximativement trois groupes : services d’entreprise, contrôleur TSM et service de coordination. Si une erreur survient en cours de route, le déploiement s’arrête à ce point. Utilisez [`tsm security internal-cert reset-all`](#internal-cert-reset-all) pour retourner à un état propre, ou pour résoudre le problème et réappliquer.

**Remarque** : Cette commande utilise l’option `--chain-file` pour spécifier le fichier de chaîne de certificats. La commande à service unique [`tsm security internal-cert set`](#internal-cert-set) utilise `--chain` dans le même but.

### Synopsis

`tsm security internal-cert set-all --cert-file <file.crt> --key-file <file.key> --client-cert-file <file.crt> --client-key-file <file.key> [--chain-file <file.crt>] [--passphrase <passphrase>] [--client-passphrase <passphrase>] [--exclude <targets>] [--ignore-prompt] [global options]`

### Options

\--cert-file <file.crt>

Obligatoire. Spécifiez le chemin vers un fichier de certificat serveur X.509 valide codé au format PEM. Ce certificat est mappé aux certificats de nœud et de service.

\--key-file <file.key>

Obligatoire. Spécifiez le chemin vers un fichier de clé privée serveur RSA ou ECC valide (PKCS#1 ou PKCS#8).

\--client-cert-file <file.crt>

Obligatoire. Spécifiez le chemin vers un fichier de certificat client X.509 valide codé au format PEM. Ce certificat est mappé au client ActiveMQ et à l’administrateur OpenSearch.

\--client-key-file <file.key>

Obligatoire. Spécifiez le chemin vers un fichier de clé privée client RSA ou EDC valide (PKCS#1 ou PKCS#8).

\--chain-file <file.crt>

Facultatif. Spécifiez le chemin vers le fichier de chaîne de certificats. Cette chaîne est mappée à l’autorité de certification (CA) OpenSearch. Consultez les [tsm security](#internal-cert-prerequisites) pour connaître les exigences de chaîne.

\--passphrase <passphrase>

Facultatif. La phrase de passe pour un fichier de clé privée serveur chiffrée.

\--client-passphrase <passphrase>

Facultatif. La phrase de passe pour un fichier de clé privée client chiffrée.

\--exclude <targets>

Facultatif. Une liste de cibles à exclure de l’opération. Les cibles valides sont `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService`, ou tout nom de service individuel renvoyé par `tsm security internal-cert list`.

Pour utiliser le certificat partagé pour tous les services sauf un, excluez ce service ici, puis remplacez-le par la commande `tsm security internal-cert set` du service. La dernière commande appliquée détermine le certificat qui est utilisé.

\--ignore-prompt

Facultatif. Effectuez le redémarrage (si nécessaire) sans demander de confirmation. Cette option supprime uniquement l’invite. le comportement de redémarrage reste le même.

### Exemple

L’exemple suivant applique un seul jeu de certificats à tous les services internes à l’exception du contrôleur TSM, sans demander de redémarrage :

`tsm security internal-cert set-all --cert-file server.crt --key-file server.key --client-cert-file client.crt --client-key-file client.key --chain-file chain.crt --exclude controllerSSL --ignore-prompt`

## tsm security kms set-mode aws  

Réglez le mode KMS sur AWS.

Vous aurez besoin de la chaîne ARN complète d’AWS KMS. Cette chaîne se trouve dans la section « Configuration générale » des pages de gestion d’AWS KMS. L’ARN se présente au format suivant : arn:aws:kms:<region>:<account>:key/<CMK\_ID>, par exemple, `arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567`.

Pour plus d’informations, consultez [Système de gestion de clés AWS](https://help.tableau.com/current/server-linux/fr-ca/security_kms_aws.htm).

### Synopsis

`tsm security kms set-mode aws --key-arn "<arn>" --aws-region "<region>" [global options]`

### Options

\--key-arn

Obligatoire. L’option `--key-arn` effectue une copie directe de la chaîne de caractères de l’ARN dans la section « Configuration générale » des pages de gestion d’AWS KMS.

\--aws-region

Obligatoire. Spécifiez une région comme indiqué dans la colonne Région de la [table Amazon API Gateway](https://docs.aws.amazon.com/general/latest/gr/rande.html).

### Exemple

Par exemple, si votre instance AWS KMS s’exécute dans la région `us-west-2` , que votre numéro de compte est `867530990073` et que votre clé CMK est `1abc23de-fg45-6hij-7k89-1l0mn1234567`, la commande utilisée est :

`tsm security kms set-mode aws --aws-region "us-west-2" --key-arn "arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567"`

## tsm security kms set-mode azure  

Définissez le mode KMS sur Azure Key Vault.

**Remarque :** le mode KMS s’affiche sous le nom « Azure Key Vault » lorsque vous exécutez `tsm security kms status`, mais que vous le définissez comme « azure ».

Vous aurez besoin du nom d’Azure Key Vault et du nom de la clé dans Azure.

Pour plus d’informations, consultez [Azure Key Vault](https://help.tableau.com/current/server-linux/fr-ca/security_kms_azure.htm).

### Synopsis

`tsm security kms set-mode azure --key-name "<key_name>" --vault-name "<vault_name>" [global options]`

### Options

\--key-name

Obligatoire. Nom de la clé asymétrique stockée dans Azure Key Vault.

\--vault-name

Obligatoire. Nom d’Azure Key Vault.

### Exemple

Par exemple, si votre Azure Key Vault a pour nom `tabsrv-keyvault` et que votre clé est `tabsrv-sandbox-key01`, la commande serait :

`tsm security kms set-mode azure --key-name "tabsrv-sandbox-key01" --vault-name "tabsrv-keyvault"`

## tsm security kms set-mode local  

Définissez ou réinitialisez le mode KMS sur local. Le mode local est le mode par défaut de KMS. Pour en savoir plus, consultez [Système de gestion de clés Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/security_kms.htm).

### Synopsis

`tsm security kms set-mode local [global options]`

## tsm security kms status  

Voir l’état de la configuration de KMS. Le statut retourné comprend :

- État : OK indique que KMS est accessible par Tableau, ou par le nœud du contrôleur en cas d’installation distribuée.
- Mode : Local, AWS ou Azure Key Vault. Indique quel mode KMS est utilisé.
- Chiffrer et déchiffrer la clé de chiffrement principale :
    
    KMS stocke une collection de clés d’extraits principales (MEK). Chaque MEK possède :
    
    - Un ID, par exemple, 8ddd70df-be67-4dbf-9c35-1f0aa2421521
    - Un état « clé de chiffrement ou de déchiffrement » ou « clé de chiffrement uniquement ». Si une clé est « chiffrer ou déchiffrer », Tableau Server chiffrera les nouvelles données à l’aide de cette clé. Sinon, la clé ne sera utilisée que pour le déchiffrement
    - Un horodatage de création, par exemple, « Date de création : 2019-05-29T23 :46 :54Z »
    - Première transition vers le chiffrement ou le déchiffrement : un horodatage indiquant quand la clé est devenue une clé de chiffrement ou de déchiffrement.
    - Transition vers le déchiffrement uniquement : un horodatage indiquant quand la clé est passée au déchiffrement seul.

Les autres valeurs retournées dépendent du mode KMS.

Lorsque le mode KMS est AWS, ce qui suit est retourné :

- L’ARN (ID) de la clé client principale (CMK).
- La région dans laquelle se trouve CMK.
- L’ID de la clé racine principale (RMK) utilisée. RMK est une clé chiffrée par CMK. Tableau Server déchiffre la clé CMK en faisant des appels à AWS KMS. RMK est ensuite utilisé pour chiffrer/déchiffrer la clé d’extrait principale (MEK). RMK peut changer, mais il n’y en aura qu’une à la fois.

Lorsque le mode KMS est Azure Key Vault, ce qui suit est retourné :

- Nom du coffre : nom de la clé Azure Key Vault.
- Nom de la clé Azure Key Vault : nom de la clé dans le coffre.

### Synopsis

`tsm security kms status [global options]`

## tsm security maestro-rserve-ssl disable  

Désactive la connexion Rserve.

Pour plus d’informations, consultez [Utiliser des scripts R (Rserve) dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

## tsm security maestro-rserve-ssl enable  

Configurez une connexion entre un serveur Rserve et la version Tableau Server 2019.3 ou ultérieure.

Pour plus d’informations, consultez [Utiliser des scripts R (Rserve) dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

### Synopsis

`tsm security maestro-rserve-ssl enable --connection-type <maestro-rserve-secure | maestro-rserve> --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`

### Options

\--connection-type

Sélectionnez `maestro-rserve-secure` pour activer une connexion sécurisée ou `maestro-rserve` pour activer une connexion non sécurisée. Si vous sélectionnez `maestro-rserve-secure`, spécifiez le chemin d’accès du fichier de certificat dans la ligne de commande.

\--rserve-host

Hôte

\--rserve-port

Port

\--rserve-username

Nom d’utilisateur

\--rserve-password

Mot de passe

\--rserve-connect-timeout-ms

Délai d’expiration de la connexion en millisecondes. Par exemple : `--rserve-connect-timeout-ms 900000`.

## tsm security maestro-tabpy-ssl disable  

Désactive la connexion TabPy.

Pour plus d’informations, consultez [Utiliser des scripts Python dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts_TabPy.htm).

## tsm security maestro-tabpy-ssl enable  

Configurez une connexion entre un serveur TabPy et Tableau Server version 2019.3 ou version ultérieure.

Pour plus d’informations, consultez [Utiliser des scripts Python dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts_TabPy.htm).

### Synopsis

`tsm security maestro-tabpy-ssl enable --connection-type <maestro-tabpy-secure | maestro-tabpy> --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`

### Options

\--connection-type

Sélectionnez `maestro-tabpy-secure` pour activer une connexion sécurisée ou `maestro-tabpy` pour activer une connexion non sécurisée. Si vous sélectionnez `maestro-tabpy-secure`, spécifiez le fichier de certificat -cf<certificate file path> dans la ligne de commande.

\--tabpy-host

Hôte

\--tabpy-port

Port

\--tabpy-username

Nom d’utilisateur

\--tabpy-password

Mot de passe

\--tabpy-connect-timeout-ms

Délai d’expiration de la connexion en millisecondes. Par exemple : `--tabpy-connect-timeout-ms 900000`.

## tsm security regenerate-internal-tokens  

Cette commande exécute les opérations suivantes :

1. Arrête Tableau Server s’il est en cours d’exécution.
2. Génère de nouveaux certificats SSL internes pour le référentiel Postgres du serveur de recherche.
3. Génère de nouveaux mots de passe pour tous les mots de passe gérés en interne.
4. Met à jour tous les mots de passe du référentiel Postgres.
5. Génère une nouvelle clé de chiffrement pour la gestion des clés des ressources et chiffre les données des clés des ressources avec la nouvelle clé.
6. Génère une nouvelle clé de chiffrement pour les secrets de configuration (clé principale) et chiffre la configuration à l’aide de cette clé.
7. Reconfigure et met à jour Tableau Server avec tous ces secrets. Dans un déploiement distribué, cette commande distribue également la reconfiguration et les mises à jour sur tous les nœuds du groupement.
8. Regénère une nouvelle clé principale, l’ajoute au fichier keystore principal puis crée de nouveaux jetons de sécurité à des fins d’utilisation interne.
9. Démarre Tableau Server.

Si vous comptez ajouter un nœud à votre groupement après avoir exécuté cette commande, vous devez générer un nouveau fichier de configuration de nœud pour mettre à jour les jetons, clés et secrets qui sont générés par cette commande. Consultez [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server-linux/fr-ca/install_additional_nodes.htm).

Pour plus d’informations sur les mots de passe, consultez [Gérer les secrets de serveur](https://help.tableau.com/current/server-linux/fr-ca/security_secret_storage.htm).

### Synopsis

`tsm security regenerate-internal-tokens [options] [global options]`

### Options

\--ignore-prompt

Facultatif.

Effectuez un redémarrage (si nécessaire) sans invite. Cette option supprime uniquement l’invite. Le comportement de redémarrage est inchangé.

\--request-timeout <timeout in seconds>

Facultatif.

Attendez la durée spécifiée d’exécution de la commande. La valeur par défaut est 1800 (30 minutes).

## tsm security repository-ssl disable

Arrêtez le chiffrement du trafic entre le référentiel et les autres composants serveur, et arrêtez la prise en charge des connexions directes depuis les clients Tableau.

Cette opération supprime les fichiers de certificat et de clé utilisés. Si vous utilisiez un certificat personnalisé (option disponible depuis la version 2026.2.0)

Depuis la version 2026.2.0, si vous utilisez un certificat et une clé SSL personnalisés pour les communications chiffrées avec le référentiel, cette commande supprimera à la fois les fichiers de certificat et de clé personnalisés. Si vous souhaitez réactiver le SSL du référentiel, vous devrez fournir à nouveau les fichiers.

### Synopsis

`tsm security repository-ssl disable [global-options]`

## tsm security repository-ssl enable

Cette commande a activé le chiffrement SSL pour les communications avec le référentiel PostgreSQL. L’utilisation et le comportement de la commande dépendent de la version de Tableau Server que vous utilisez.

### Versions jusqu’à 2025.3.x incluses

- Référentiel local
    
    Lorsque le référentiel est local, cette option permet d’activer le chiffrement SSL et de générer automatiquement les fichiers `.crt` et `.key` du serveur utilisés pour le trafic chiffré entre le référentiel Postgres et les autres composants du serveur.
- Référentiel externe
    
    Lors de l’utilisation d’un référentiel externe, la commande importe les fichiers `.crt` et `.key` du serveur utilisés pour chiffrer le trafic entre le référentiel PostgreSQL externe et les composants Tableau Server.

Activer cette option vous donne également la possibilité d’activer SSL sur les connexions directes depuis les clients Tableau vers le serveur.

### Version 2026.2.0 ou versions ultérieures

Outre les fonctionnalités de la commande décrites ci-dessus, depuis la version 2026.2.0, vous pouvez également spécifier un certificat personnalisé en incluant le chemin d’accès à un fichier de certificat x509 codé au format PEM et à un fichier de clé valides. Si vous utilisez un certificat personnalisé, les options de SSL du référentiel ne peuvent pas être modifiées dans l’interface utilisateur Web de TSM. Consultez [Options](#RepoEnable-Options) ci-dessous pour plus de détails sur la configuration de Tableau en vue de l’utilisation d’un certificat personnalisé pour le SSL du référentiel.

### Synopsis

`tsm security repository-ssl enable [options] [global options]`

### Options

\-i, --internal-only

Facultatif. Cette option s’applique uniquement lorsque Tableau Server est configuré avec un référentiel local. Cette option ne doit pas être utilisée lorsque Tableau Server est configuré avec un référentiel externe.

Lorsque l’option est définie sur `--internal-only`, Tableau Server utilise SSL entre le référentiel et les autres composants du serveur, et prend en charge (mais n’exige pas) SSL pour les connexions directes établies à travers des utilisateurs **tableau** ou **readonly**.

Si cette option n’est pas activée, Tableau Server exige SSL pour le trafic entre le référentiel et les autres composants du serveur, ainsi que pour les connexions directes depuis les clients Tableau (pour les connexions à travers les utilisateurs **tableau** ou **readonly**).

Lorsque vous spécifiez cette option, vous devez également effectuer la procédure décrite dans [Configurer Postgres SSL pour autoriser les connexions directes depuis les clients](https://help.tableau.com/current/server-linux/fr-ca/ssl_config_direct_cx.htm).

\-c, --certificate

Facultatif. Le comportement de cette option varie en fonction de la version de Tableau Server que vous utilisez :

- Versions 2021.4.0 à 2025.3.x : cette option s’applique uniquement lorsque Tableau Server est configuré avec un référentiel externe. Elle peut être utilisée pour activer ou désactiver les connexions SSL après l’installation. Cette option vous permet d’activer l’utilisation des connexions SSL/TSL entre Tableau Server et le référentiel externe. Lorsque vous utilisez cette option, fournissez le chemin d’accès complet au fichier de certificat SSL, y compris le nom de fichier pour le référentiel externe. Ce fichier est le même que celui utilisé lors de l’activation du référentiel externe.
- Versions 2026.2.x et ultérieures : cette option s’applique aux installations du référentiel interne et du référentiel externe. Elle peut être utilisée après l’installation pour activer ou désactiver les connexions SSL. Cette option permet aussi de spécifier un certificat personnalisé lorsque vous incluez également le chemin d’accès complet au fichier de certificat SSL, y compris le nom de fichier, et d’utiliser l’option `--key-file` pour spécifier le fichier de clé privée RSA ou DSA associé au certificat.

\--key-file

Ajouté dans la version 2026.2.0

Facultatif. Spécifiez un fichier de clé privée RSA ou DSA valide, avec l’extension `.key`. Utilisez-le avec l’option `--certificate` pour spécifier un certificat SSL personnalisé.

\--passphrase

Ajouté dans la version 2026.2.0

Facultatif. Les fichiers de clé peuvent, au besoin, être protégés par une phrase de passe. Vérifiez que l’algorithme cryptographique connexe est pris en charge par la version de Tableau Server que vous exécutez. Tableau Server utilise OpenSSL pour ouvrir les fichiers de clés protégés par mot de passe.

\--chain-file

Ajouté dans la version 2026.2.0

Facultatif. Le cas échéant, spécifiez le chemin d’accès à un fichier de chaîne de certificats valide comprenant le certificat du serveur suivi de ses certificats CA intermédiaires.

## tsm security repository-ssl get-certificate-file

Obtenez le fichier de certificat public utilisé pour la communication SSL avec le référentiel Tableau. Le fichier de certificat est distribué automatiquement aux clients internes du référentiel dans le groupement Tableau Server. Pour que les clients distants puissent se connecter au référentiel sur SSL, vous devez copier le fichier de certificat public sur chaque client.

Depuis la version 2026.2.0, cette commande obtient également le certificat public lors de l’activation des certificats de référentiel personnalisés.

Cette commande fonctionne uniquement lorsque Tableau Server utilise un référentiel local. Elle entraînera une erreur si Tableau Server est configuré avec un référentiel externe.

### Synopsis

`tsm security repository-ssl get-certificate-file [global-options]`

### Options

\-f, --file

Obligatoire.

Chemin d’accès complet et nom de fichier (avec l’extension `.cert`) où enregistrer le fichier de certificat. S’il existe un fichier en double, il sera écrasé.

## tsm security repository-ssl list

Retourne la configuration SSL du référentiel existant (Postgres).

### Synopsis

`tsm security repository-ssl list [global-options]`

## tsm security rotate-coordination-service-secrets

**Version :** ajouté dans la version 2022.1

Génère de nouveaux certificats, clés et magasins de confiance utilisés par le service de coordination pour les connexions sécurisées.

### Synopsis

`tsm security rotate-coordination-service-secrets [options][global options]`

### Options

\--coord-svc-restart-timeout <seconds>

Facultatif.

Attendez le nombre de secondes spécifié pour que le service de coordination redémarre. Par défaut : 1200 (20 minutes).

\--ignore-prompt

Facultatif.

Effectuez un redémarrage (si nécessaire) sans invite.

\--request-timeout <seconds>

Facultatif.

Attendez le nombre de secondes spécifié pour que la commande se termine. Par défaut : 1800 (30 minutes).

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