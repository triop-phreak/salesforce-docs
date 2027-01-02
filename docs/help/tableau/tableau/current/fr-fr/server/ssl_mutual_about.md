---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e157b6062487ac004750b058ae8f4628b1810ab065efe17b00919627ce106eb5
title: Fonctionnement de l’authentification SSL mutuel
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server/fr-fr/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 466e8d28c4f9e4cec619c6aba19f3fe9af54594629c52af06c97372344f2b3af
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Passer au contenu principal](#main-content)

# Fonctionnement de l’authentification SSL mutuel

L’authentification SSL mutuel (ou réciproque) fournit une combinaison de flux de donnée cryptées, une authentification mutuelle du serveur et du client ainsi que le confort d’un accès direct. L’utilisation de SSL mutuel avec Tableau Server nécessite le respect des conditions suivantes :

- SSL externe configuré sur Tableau Server.
- Un certificat SSL émis par une autorité de certification de confiance pour Tableau Server. Le fichier est une concaténation des fichiers de certificat CA. Une « CA » est une _autorité de certification_ qui émet des certificats pour les ordinateurs clients qui se connecteront à Tableau Server. L’action de téléchargement du fichier de certificat CA établit une relation d’approbation, qui permet à Tableau Server d’authentifier les certificats individuels présentés par les ordinateurs clients.
- Un certificat sur chaque client qui se connectera à Tableau Server.
- Une instance Tableau Server configurée pour utiliser SSL mutuel.

Tableau Server et le client vérifie que les autres ont un certificat valide, et Tableau Server authentifie l’utilisateur en fonction du nom d’utilisateur figurant sur le certificat client.

L’image suivante montre plus en détail la séquence d’événements qui se produit avec SSL mutuel.

![Un diagramme qui montre le processus de communication entre un utilisateur de Tableau Server et Tableau Server.](/tableau/current/fr-fr/server/fr-fr/Img/ssl_mutual02.png)

1. L’utilisateur accède à Tableau Server.
2. Tableau Server envoie son certificat SSL à l’ordinateur client.
3. L’ordinateur client vérifie le certificat Tableau Server.
4. L’ordinateur client envoie son certificat à Tableau Server.
5. Tableau Server vérifie le certificat client.
6. Tableau Server référence le nom d’utilisateur dans le certificat client afin d’authentifier l’utilisateur.