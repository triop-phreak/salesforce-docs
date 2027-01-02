---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d791a9f4ef1d395e9143d0e6cb4bba1fa291d502612ba90352591c9ec35608ec
title: Kerberos
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/kerberos.md
canonical_url: https://help.tableau.com/current/server/fr-fr/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32cbc15064677ae1d46ebb77d1921e03c5b85005bd3f44831dc1023571b777fc
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[Passer au contenu principal](#main-content)

# Kerberos

Kerberos est un protocole d’authentification en trois étapes qui repose sur l’utilisation d’un tiers de confiance appelé le centre de distribution de clés (KDC) destiné à vérifier l’identité des ordinateurs et à fournir des connexions sécurisées entre eux grâce à l’échange de _tickets_. Ces tickets fournissent une authentification mutuelle entre ordinateurs ou services pour vérifier l’autorisation d’accès de l’un vers l’autre.

Tableau Server gère l’authentification Kerberos dans un environnement Kerberos Active Directory, alors que l’authentification à Tableau Server est gérée par Kerberos.

**Remarques** : 

- La prise en charge de Kerberos dans Tableau Server concerne l’authentification des utilisateurs. Elle ne prend pas en charge les permissions et autorisations internes liées au contenu de Tableau Server, comme les classeurs.
- Les pools d’identités, qui sont un outil conçu pour compléter et prendre en charge les options supplémentaires de provisionnement et d’authentification des utilisateurs dont vous pourriez avoir besoin dans votre organisation, prennent uniquement en charge l’authentification OpenID Connect (OIDC). Pour plus d’informations, voir [Provisionner et authentifier les utilisateurs à l’aide de pools d’identités](https://help.tableau.com/current/server/fr-fr/identity_pools.htm).

## Fonctionnement de Kerberos

Lorsque vous configurez Tableau Server pour Kerberos dans un environnement Active Directory (AD), le contrôleur de domaine AD sert également de centre de distribution de clés Kerberos (KDC) et émet des tickets vers les autres nœuds du domaine. Les utilisateurs authentifiés par le KDC n’ont plus à s’authentifier lors de la connexion à Tableau Server.

La figure ci-dessus illustre le workflow du processus d’authentification.

![Un diagramme illustrant le processus d’authentification d’un utilisateur Tableau Server.](/tableau/current/fr-fr/server/fr-fr/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/1ball.png" alt="Un cercle bleu avec un chiffre&nbsp;1 blanc au centre."></td><td>L’utilisateur se connecte à son domaine Active Directory.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="Un cercle bleu avec un chiffre&nbsp;2 blanc au centre."></td><td>Le KDC Kerberos authentifie l’utilisateur et envoie un ticket d’émission de tickets (TGT) à son ordinateur.</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/3ball.png" alt="Un cercle bleu avec un chiffre&nbsp;3 blanc au centre."></td><td>L’utilisateur se connecte à Tableau Server dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou dans un navigateur Web.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/4ball.png" alt="Un cercle bleu avec un chiffre&nbsp;4 blanc au centre."></td><td><p>Tableau Server authentifie l’utilisateur.</p></td></tr></tbody></table>

## Autres articles de cette section