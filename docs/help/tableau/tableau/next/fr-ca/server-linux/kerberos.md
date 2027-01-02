---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7a5b97a3b37e9f3298d6a384940334a3b56fc9e9bccd5ee79e435c84c20ed0f
title: Kerberos
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/kerberos.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4319f24fa5a50e4b77773c896998187b844e6ba162fee8c347fd9a883f91fc9
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[Passer au contenu principal](#main-content)

# Kerberos

Kerberos est un protocole d’authentification en trois étapes qui repose sur l’utilisation d’un tiers de confiance appelé le centre de distribution de clés (KDC) destiné à vérifier l’identité des ordinateurs et à fournir des connexions sécurisées entre eux grâce à l’échange de _billets_. Ces billets fournissent une authentification mutuelle entre ordinateurs ou services pour vérifier l’autorisation d’accès de l’un vers l’autre.

Tableau Server gère l’authentification Kerberos dans un environnement Kerberos Active Directory, alors que l’authentification à Tableau Server est gérée par Kerberos.

**Remarques :** 

- la prise en charge de Kerberos dans Tableau Server concerne l’authentification des utilisateurs. Elle ne prend pas en charge les permissions et autorisations internes liées au contenu de Tableau Server, comme les classeurs.
- Les pools d’identités, conçus pour compléter et prendre en charge d’autres options de provisionnement et d’authentification des utilisateurs dont vous pourriez avoir besoin dans votre organisation, prennent uniquement en charge l’authentification OpenID Connect (OIDC). Pour plus d’informations, consultez [Provisionner et authentifier les utilisateurs à l’aide de pools d’identités](https://help.tableau.com/v0.0/server-linux/fr-ca/identity_pools.htm).

## Fonctionnement de Kerberos

Lorsque vous configurez Tableau Server pour Kerberos dans un environnement Active Directory (AD), le contrôleur de domaine AD sert également de centre de distribution de clés Kerberos (KDC) et émet des billets vers les autres nœuds du domaine. Les utilisateurs authentifiés par le KDC n’ont plus à s’authentifier lors de la connexion à Tableau Server.

La figure ci-dessus illustre le flux de travail du processus d’authentification.

![Un diagramme illustrant le processus d’authentification d’un utilisateur de Tableau Server.](/tableau/next/fr-ca/server-linux/fr-ca/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/fr-ca/Img/1ball.png" alt="Un cercle bleu avec un numéro&nbsp;1 de couleur blanche au centre."></td><td>L’utilisateur se connecte à son domaine Active Directory.</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/fr-ca/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="Un cercle bleu avec un numéro&nbsp;2 de couleur blanche au centre."></td><td>Le KDC Kerberos authentifie l’utilisateur et envoie un billet d’émission de billets (TGT) à son ordinateur.</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/fr-ca/Img/3ball.png" alt="Un cercle bleu avec un numéro&nbsp;3 de couleur blanche au centre."></td><td>L’utilisateur se connecte à Tableau Server dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou dans un navigateur Web.</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/fr-ca/Img/4ball.png" alt="Un cercle bleu avec un numéro&nbsp;4 de couleur blanche au centre."></td><td><p>Tableau Server authentifie l’utilisateur.</p></td></tr></tbody></table>

## Autres articles de cette section