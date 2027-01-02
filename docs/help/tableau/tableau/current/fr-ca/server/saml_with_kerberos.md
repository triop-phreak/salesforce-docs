---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca6d7111063f8c7ec3615feb85db315fb327dee0840c0de419e989b794589d3c
title: Utiliser SSO SAML avec la délégation de base de données Kerberos
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server/fr-ca/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5ff838e99b991f40eebc727cd518bea6de106b1992fa9243840ef12e92446e7
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Utiliser SSO SAML avec la délégation de base de données Kerberos

Dans un environnement Windows Active Directory (AD), vous pouvez activer l’authentification unique (SSO) SAML sur Tableau Server, ainsi que la délégation de base de données Kerberos. Les utilisateurs autorisés peuvent ainsi accéder directement à Tableau Server, ainsi qu’aux données sous-jacentes définies dans leurs classeurs et sources de données publiés.

## Présentation du processus

![Image conceptuelle de l’authentification à Tableau Server via SAML et de l’accès aux données sous-jacentes via Kerberos](/tableau/current/fr-ca/server/fr-ca/Img/saml-auth-kerb-db-delegation.png "Image théorique de SAML fonctionnant avec Kerberos")

Dans un scénario standard :

1. L’un de vos analystes Tableau publie un tableau de bord sur Tableau Server. Ce tableau de bord contient une connexion à un groupement Hadoop, par exemple, qui est configuré pour accepter les identifiants Kerberos.
    
    Ensuite, le publicateur du classeur envoie un lien à des collègues pour qu’ils vérifient le classeur.
2. Lorsqu’un collègue clique sur le lien, Tableau Server authentifie l’utilisateur via le processus SSO SAML. Il examine ensuite le schéma d’autorisation de l’utilisateur, et s’il est autorisé, utilise le fichier keytab de Tableau Server pour accéder à la base de données sous-jacente pour le compte de l’utilisateur. Le tableau de bord est alors rempli avec les données Hadoop que l’utilisateur est autorisé à voir.

## Configurer Tableau Server pour SAML avec Kerberos

L’utilisation de SAML avec Kerberos fonctionne de manière inhérente si vous exécutez le processus d’activation respective séparée :

1. Configurez Tableau Server pour SAML, comme décrit dans [Configurer SAML à l’échelle du serveur](https://help.tableau.com/current/server/fr-ca/config_saml.htm).
2. Configurez Tableau Server et vos bases de données sous-jacentes de manière à accepter les informations d’identification Kerberos comme décrit dans [Activer la délégation Kerberos](https://help.tableau.com/current/server/fr-ca/kerberos_delegation.htm) et articles associés.