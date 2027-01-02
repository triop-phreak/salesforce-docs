---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ec6af670d0119add92a59234dc3288d9afaf592dfe2598faeda5f7721f4d76d
title: Configuration de certificats internes personnalisés pour Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/internal-certs-server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/internal-certs-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0365502bc2e3f5493e266e30540c48a8101728f2d52d2a473aa5c2ac9533c414
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configuration de certificats internes personnalisés pour Tableau Server

**Version :** ajouté dans la version 2026.3.0.

Par défaut, Tableau Server utilise des certificats auto-signés pour chiffrer les communications entre les composants et les services internes.Depuis la version 2026.3.0, les administrateurs de serveur ont la possibilité de remplacer ces certificats générés par TSM par des certificats personnalisés émis par leur propre PKI d’entreprise ou autorité de certification (CA).Cette rubrique explique comment configurer Tableau Server pour qu’il utilise des certificats personnalisés pour ses communications internes entre services au lieu des certificats auto-signés par défaut.(Certains certificats sont spécifiques à un service et d’autres sont destinés à des composants qui utilisent plusieurs services.Par souci de simplicité, nous utilisons ici le terme « services » pour englober les deux cas.)

**Remarque :** les certificats personnalisés et les commandes tsm pour configurer Tableau Server abordés ici sont spécifiques à la communication interne entre les services Tableau Server.Ces certificats sont distincts de SSL externe (passerelle), qui communique avec les navigateurs et les autres clients externes.Pour plus d’informations sur la configuration de SSL externe, consultez [Configurer SSL pour le trafic HTTP externe vers et depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/ssl_config.htm).Nous vous recommandons d’utiliser un certificat distinct pour le SSL de la passerelle externe.

## Pourquoi utiliser des certificats personnalisés ?

Toutes les installations Tableau Server ne nécessitent pas de certificats personnalisés, mais pour les entreprises qui doivent respecter les exigences de conformité propres aux secteurs réglementés (FIPS, par exemple), la possibilité d’utiliser des certificats personnalisés à la place des certificats auto-signés est cruciale.Ils peuvent également être nécessaires pour résoudre les alertes des analyses de sécurité qui signalent des certificats internes auto-signés.Vos équipes informatique et de sécurité doivent vous indiquer si vous devez utiliser des certificats personnalisés.

## Services prenant en charge les certificats personnalisés

Les services internes suivants prennent en charge les certificats personnalisés.Utilisez le nom du service avec l’option `--name` de `tsm security internal-cert set` et `tsm security internal-cert reset`.Pour afficher les noms de service disponibles, exécutez `tsm security internal-cert list` sans l’option `--name`.

- TLS simple (certificat serveur et clé, avec une chaîne facultative) :
    
    `apiGateway`, `gatewayInternal`, `hyper`, `jmx`, `thrift`, `tsigLogs`, `relationshipService`, `recommendationsService`, `vizportalMetadataApi` et `backgrounderMetadataApi`
- TLS mutuel (mTLS), qui nécessite un certificat client et une clé en plus du certificat serveur :
    
    `activemqMTLS`, `coordinationService`
    
    **Remarque :** le service de coordination peut également être configuré avec sa propre commande si vous choisissez d’utiliser un certificat distinct à cet effet.Pour plus d’informations, consultez [(Facultatif) Configuration d’un certificat personnalisé distinct pour le service de coordination](#internal-cert-zk) ci-dessous.

De plus, `tsm security internal-cert set-all` orchestre les sous-systèmes préexistants suivants :

- SSL du référentiel (PostgreSQL), SSL du contrôleur TSM et OpenSearch (serveur d’indexation et de recherche).
    
    Lorsque vous utilisez `set-all`, le certificat serveur est associé aux certificats de nœud et de service, le certificat client est associé au client ActiveMQ et à l’administrateur OpenSearch, et la chaîne est associée à CA OpenSearch.

## Exigences en matière de certificat

Les certificats et les clés que vous fournissez à ces commandes doivent répondre aux exigences suivantes :

- Les certificats doivent être des certificats X.509 codés au format PEM.Les clés privées doivent être au format PKCS#1 ou PKCS#8.
- Les algorithmes de clé RSA et ECC (EC/ECDSA) sont pris en charge.Les clés DSA sont rejetées.
- Les clés chiffrées sont prises en charge.Utilisez les options `--passphrase` et `--client-passphrase` pour fournir la phrase de passe.
- Fournir un fichier de chaîne est facultatif, mais la plupart des déploiements en requièrent un.Pour une autorité de certification privée ou interne, l’autorité de certification racine doit être incluse dans la chaîne.L’autorité de certification racine ne peut être omise que si le certificat a été émis par une autorité de certification publique bien connue et déjà approuvée par la JVM.L’autorité de certification racine doit également être installée dans le système d’exploitation et dans le magasin de confiance Java sur tous les nœuds.
- Vérification du nom d’hôte : le certificat du contrôleur TSM doit inclure le nom de domaine qualifié complet (FQDN) du nœud du contrôleur comme nom commun (CN) ou comme autre nom de l’objet (SAN) DNS — par exemple, `DNS:<value returned by the Linux hostname command>`.Cela suffit à lui seul pour la validation.Les autres certificats internes ne valident pas les noms d’hôte pour le moment.Pour que le certificat reste valide si le contrôleur TSM est déplacé vers un autre nœud, émettez le certificat avec des SAN couvrant chaque nœud du cluster susceptible d’exécuter le contrôleur, ou utilisez un SAN comportant un caractère générique pour le domaine partagé (par exemple, `DNS:*.corp.example.com`).
- Utilisation de clé étendue (EKU) : ne définissez pas le paramètre EKU uniquement sur `serverAuth` ou `clientAuth`.Vous pouvez soit laisser le paramètre EKU non défini, soit le définir sur les deux valeurs, mais pas sur l’une d’elles individuellement.

## Configurer Tableau Server avec des certificats personnalisés pour la communication interne

La fonctionnalité de certificats personnalisés dans Tableau Server introduit un certain nombre de nouvelles commandes d’interface en ligne de commande TSM.Ils permettent aux administrateurs de désigner les certificats que Tableau Server doit utiliser pour la communication entre les services internes.Les nouvelles commandes incluent une série de sous-commandes sous `tsm security internal-cert` et une série similaire de sous-commandes sous `tsm security coordination-service-internal-cert`, qui sont spécifiques au service de coordination.

### Configuration de certificats personnalisés pour des services individuels

Un administrateur de serveur peut définir un certificat personnalisé pour des services individuels.

Pour configurer des certificats personnalisés par service individuel :

- Utilisez `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#internal-cert-list)` pour afficher les certificats internes configurés.
- Utilisez `[tsm security internal-cert reset](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#internal-cert-reset)` pour réinitialiser un certificat interne pour un service spécifié au certificat auto-signé par défaut.
- Utilisez `[tsm security internal-cert set](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#internal-cert-set)` pour configurer un certificat interne pour un service spécifié.
- Utilisez `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#coordination-service-internal-cert-set)` pour configurer un certificat interne pour le service de coordination.

### Configuration de certificats personnalisés en bloc

Un administrateur de serveur peut également définir des certificats personnalisés en bloc, pour tous les services applicables.

Pour configurer des certificats personnalisés en bloc (tous les services applicables) :

- Utilisez `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#internal-cert-list)` pour afficher les certificats internes configurés.
- Utilisez `[tsm security internal-cert reset-all](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#internal-cert-reset-all)` pour réinitialiser les certificats internes pour tous les services applicables au certificat auto-signé par défaut.
- Utilisez `[tsm security internal-cert set-all](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#internal-cert-set-all)` pour configurer un certificat interne pour tous les services applicables.

Remarque : pour exclure des services spécifiques lors de l’utilisation des commandes `set-all` ou `reset-all`, utilisez l’option `--exclude <service>`.

### (Facultatif) Configuration d’un certificat personnalisé distinct pour le service de coordination

Le certificat du service de coordination (ZooKeeper) peut être configuré séparément à l’aide des commandes `tsm security coordination-service-internal-cert` et présente des exigences et des limitations spécifiques.Vous souhaiterez peut-être configurer le service de coordination séparément pour des raisons de sécurité ou pour limiter l’impact si un problème survient et que vous devez réinitialiser un certificat.

- Utilisez `[tsm security coordination-service-internal-cert list](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#coordination-service-internal-cert-list)` pour afficher le certificat interne configuré pour le service de coordination.
- Utilisez `[tsm security coordination-service-internal-cert reset](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#coordination-service-internal-cert-reset)` pour réinitialiser un certificat interne pour le service de coordination au certificat auto-signé par défaut.
- Utilisez `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/fr-fr/cli_security_tsm.htm#coordination-service-internal-cert-set)` pour configurer un certificat personnalisé pour le service de coordination.

En cas de problème avec le certificat du service de coordination, vous devez suivre des étapes spécifiques pour éviter une réinstallation complète avec sauvegarde de Tableau Server.Pour plus d’informations, consultez [Récupération d’un certificat personnalisé du service de coordination](https://help.tableau.com/current/server-linux/fr-fr/internal-certs-recovery-zk.htm).

## Rubriques associées

## Autres articles de cette section