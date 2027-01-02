---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3896f2adf54b1626014fdb00e35322dad48fd0fa8a4acfb50fc0bb301f735ffe
title: Configuration de certificats internes personnalisés pour Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/internal-certs-server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/internal-certs-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a060fb80e1a9ec4d637356c4b39bce461ab80fc9aa7b4e56688a9651979f6963
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configuration de certificats internes personnalisés pour Tableau Server

**Version :** ajouté dans la version 2026.3.0.

Par défaut, Tableau Server utilise des certificats auto-signés pour chiffrer les communications entre les services internes et les composants. À partir de la version 2026.3.0, les administrateurs de serveur ont la possibilité de remplacer ces certificats générés par TSM par des certificats personnalisés émis par le PKI ou l’autorité de certification (CA) de leur propre entreprise. Cette rubrique explique comment configurer Tableau Server pour utiliser des certificats personnalisés pour ses communications internes de service à service au lieu des certificats auto-signés par défaut. (Certains certificats sont spécifiques à un service et d’autres concernent des composants qui utilisent plusieurs services. Par souci de simplicité, nous utilisons ici le terme « services » afin d’inclure les deux cas.)

**Remarque :** Les certificats personnalisés et les commandes tsm pour configurer Tableau Server abordés ici sont spécifiques à la communication interne entre les services Tableau Server. Ces certificats sont distincts du SSL externe (passerelle) qui fait face aux navigateurs et autres clients externes. Pour plus d’informations sur la configuration du SSL externe, consultez [Configurer SSL pour le trafic HTTP externe vers et depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/ssl_config.htm). Nous vous recommandons d’utiliser un certificat séparé pour le SSL de la passerelle externe.

## Pourquoi utiliser des certificats personnalisés?

Chaque installation de Tableau Server n’a pas besoin de certificats personnalisés, mais pour les entreprises qui doivent respecter des exigences de conformité réglementées de l’industrie (FIPS par exemple), la possibilité d’utiliser des certificats personnalisés à la place des certificats auto-signés est cruciale. Ces étapes peuvent également être nécessaires pour résoudre les problèmes détectés lors des analyses de sécurité qui signalent la présence de certificats internes auto-signés. Vos équipes informatiques et de sécurité devraient vous indiquer si vous avez besoin d’utiliser des certificats personnalisés.

## Services prenant en charge les certificats personnalisés

Les services internes suivants prennent en charge les certificats personnalisés. Utilisez le nom du service avec l’option `--name` de `tsm security internal-cert set` et `tsm security internal-cert reset`. Pour voir les noms de service disponibles, exécutez `tsm security internal-cert list` sans l’option `--name`.

- TLS simple (certificat de serveur et clé, avec une chaîne facultative) :
    
    `apiGateway`, `gatewayInternal`, `hyper`, `jmx`, `thrift`, `tsigLogs`, `relationshipService`, `recommendationsService`, `vizportalMetadataApi`, et `backgrounderMetadataApi`
- TLS mutuel (mTLS), qui nécessite un certificat client et une clé en plus du certificat du serveur :
    
    `activemqMTLS`, `coordinationService`
    
    **Remarque :** Le service de coordination peut également être configuré avec sa propre commande si vous choisissez d’utiliser un certificat séparé à cette fin. Pour plus d’informations, consultez [(Facultatif) Configuration d’un certificat personnalisé séparé pour le service de coordination](#internal-cert-zk) ci-dessous.

En outre, `tsm security internal-cert set-all` gère les sous-systèmes préexistants suivants :

- Référentiel SSL (PostgreSQL), Contrôleur TSM SSL et OpenSearch (Serveur d’indexation et de recherche).
    
    Lorsque vous utilisez `set-all`, le certificat du serveur est mappé aux certificats de nœud et de service, le certificat client est mappé au client ActiveMQ et à l’administrateur OpenSearch, et la chaîne est mappée à l’autorité de certification OpenSearch.

## Exigences en matière de certificat

Les certificats et les clés que vous fournissez à ces commandes doivent répondre aux exigences suivantes :

- Les certificat doivent être des certificats X.509 valides codés au format PEM. Les clés privées doivent être au format PKCS#1 ou PKCS#8.
- Les algorithmes de clé RSA et ECC (EC/ECDSA) sont pris en charge. Les clés DSA sont rejetées.
- Les clés chiffrées sont prises en charge. Utilisez les options `--passphrase` et `--client-passphrase` pour transmettre la phrase de passe.
- Ce n’est pas obligatoire de fournir un fichier de chaîne, mais la plupart des déploiements en requièrent un. Pour une autorité de certification (CA) privée ou interne, la CA racine doit être incluse dans la chaîne. La CA racine ne peut être omise que si le certificat a été émis par une CA publique connue qui est déjà approuvée par la JVM. La CA racine doit également être installée dans le système d’exploitation et le magasin de confiance Java sur tous les nœuds.
- Vérification du nom d’hôte : le certificat du contrôleur TSM doit inclure le nom de domaine qualifié complet du nœud du contrôleur (FQDN) en tant que nom commun (CN) ou en tant que nom alternatif du sujet DNS (SAN), par exemple, `DNS:<value returned by the Linux hostname command>`. Cela seul permet la validation. Les autres certificats internes ne valident pas les noms d’hôte à ce stade. Pour que le certificat reste valide lorsque le contrôleur TSM se déplace vers un nœud différent, émettez le certificat avec des SAN qui couvrent chaque nœud du groupement pouvant exécuter le contrôleur, ou utilisez un SAN générique pour le domaine partagé (par exemple, `DNS:*.corp.example.com`).
- Utilisation étendue des clés (EKU) : ne définissez pas l’EKU sur `serverAuth` ni sur `clientAuth` uniquement. Vous pouvez laisser l’EKU non définie ou la définir sur les deux valeurs, mais pas sur une individuellement.

## Configurer Tableau Server avec des certificats personnalisés pour la communication interne

La fonctionnalité de certificats personnalisés Tableau Server introduit un certain nombre de nouvelles commandes d’interface en ligne de commande TSM. Celles-ci permettent aux administrateurs de désigner les certificats que Tableau Server doit utiliser pour la communication entre les services internes. Les nouvelles commandes incluent une série de sous-commandes sous `tsm security internal-cert`, ainsi qu’une série similaire de sous-commandes sous `tsm security coordination-service-internal-cert`, qui sont spécifiques au service de coordination.

### Configuration de certificats personnalisés pour des services individuels

Un administrateur de serveur peut définir un certificat personnalisé pour des services individuels.

Pour configurer des certificats personnalisés par service individuel :

- Utilisez `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#internal-cert-list)` pour afficher les certificats internes configurés.
- Utilisez `[tsm security internal-cert reset](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#internal-cert-reset)` pour réinitialiser un certificat interne pour un service spécifié sur le certificat auto-signé par défaut.
- Utilisez `[tsm security internal-cert set](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#internal-cert-set)` pour configurer un certificat interne pour un service spécifié.
- Utilisez `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#coordination-service-internal-cert-set)` pour configurer un certificat interne pour le service de coordination.

### Configuration en bloc des certificats personnalisés

Un administrateur de serveur peut également définir en bloc des certificats personnalisés, pour tous les services applicables.

Pour configurer les certificats personnalisés en bloc (tous les services applicables) :

- Utilisez `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#internal-cert-list)` pour afficher les certificats internes configurés.
- Utilisez `[tsm security internal-cert reset-all](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#internal-cert-reset-all)` pour réinitialiser les certificats internes pour tous les services applicables au certificat auto-signé par défaut.
- Utilisez `[tsm security internal-cert set-all](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#internal-cert-set-all)` pour configurer un certificat interne pour tous les services applicables.

Remarque : Pour exclure des services spécifiques tout en utilisant les commandes `set-all` ou `reset-all` , utilisez l’option `--exclude <service>`.

### (Facultatif) Configuration d’un certificat personnalisé séparé pour le service de coordination

Le certificat du service de coordination (ZooKeeper) peut être configuré séparément à l’aide des commandes `tsm security coordination-service-internal-cert` et a des exigences et des limitations spécifiques. Vous pouvez souhaiter configurer le service de coordination séparément pour des raisons de sécurité, ou pour limiter l’impact en cas de problème lorsque vous devez réinitialiser un certificat.

- Utilisez `[tsm security coordination-service-internal-cert list](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#coordination-service-internal-cert-list)` pour afficher le certificat interne configuré pour le service de coordination.
- Utilisez `[tsm security coordination-service-internal-cert reset](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#coordination-service-internal-cert-reset)` pour réinitialiser un certificat interne pour le service de coordination au certificat auto-signé par défaut.
- Utilisez `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/fr-ca/cli_security_tsm.htm#coordination-service-internal-cert-set)` pour configurer un certificat personnalisé pour le service de coordination.

En cas de problème avec le certificat du service de coordination, vous devez prendre des mesures spécifiques pour éviter une réinstallation complète avec sauvegarde de Tableau Server. Pour plus d’informations, consultez [Récupération d’un certificat personnalisé de service de coordination](https://help.tableau.com/current/server-linux/fr-ca/internal-certs-recovery-zk.htm).

## Rubriques associées

## Autres articles de cette section