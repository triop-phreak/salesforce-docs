---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71b1947e64cb7fd201fafdebd3da8dcf74ce194416e53020b948deae1d38b15f
title: Fonctionnement de l’authentification SSL mutuel
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d0d61e856daf9f85d3f8a9def4489610e8108d0b161c4e0dcc28af75a411e56
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Passer au contenu principal](#main-content)

# Fonctionnement de l’authentification SSL mutuel

L’authentification SSL mutuel (ou réciproque) fournit une combinaison de flux de donnée chiffrées, une authentification mutuelle du serveur et du client ainsi que le confort d’un accès direct. L’utilisation de SSL mutuel avec Tableau Server nécessite le respect des conditions suivantes :

- SSL externe configuré sur Tableau Server.
- Un certificat SSL émis par une autorité de certification de confiance pour Tableau Server. Le fichier est une concaténation des fichiers de certificat CA. Une « CA » est une _autorité de certification_ qui émet des certificats pour les ordinateurs clients qui se connecteront à Tableau Server. L’action de téléversement du fichier de certificat CA établit une relation d’approbation, qui permet à Tableau Server d’authentifier les certificats individuels présentés par les ordinateurs clients.
- Un certificat sur chaque client qui se connectera à Tableau Server.
- Une instance Tableau Server configurée pour utiliser SSL mutuel.

Tableau Server et le client vérifie que les autres ont un certificat valide, et Tableau Server authentifie l’utilisateur en fonction du nom d’utilisateur figurant sur le certificat client.

L’image suivante montre plus en détail la séquence d’événements qui se produit avec SSL mutuel.

![Un diagramme qui montre le processus de communication entre un utilisateur de Tableau Server et Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ssl_mutual02.png)

1. L’utilisateur accède à Tableau Server.
2. Tableau Server envoie son certificat SSL à l’ordinateur client.
3. L’ordinateur client vérifie le certificat Tableau Server.
4. L’ordinateur client envoie son certificat à Tableau Server.
5. Tableau Server vérifie le certificat client.
6. Tableau Server référence le nom d’utilisateur dans le certificat client afin d’authentifier l’utilisateur.