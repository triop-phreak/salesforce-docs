---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 289a278f72158f9a4c1995e9adbab7da9aeec0800b9d6553989976b251f8e37f
title: Obtenir un ticket de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/trusted_auth_webrequ.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_webrequ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 045b310e37c644bc506297549d68d3ce6e2ee3a36397cf82b51a3d05e54c9002
description: Configure your web server to get tickets from Tableau Server via POST.
---
[Passer au contenu principal](#main-content)

# Obtenir un ticket de Tableau Server

Après avoir [ajouté des adresses IP de confiance](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_trustIP.htm) à Tableau Server, vous êtes prêt à configurer votre serveur Web pour obtenir des tickets de Tableau Server via les requêtes POST ([Étape 2 de la figure](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth.htm)). La demande POST doit être envoyée à `http://<server_name>/trusted`. Par exemple, la demande POST doit être envoyée à `http://tabserv/trusted`, non à `http://tabserv`.

**Remarque :** Si SSL est activé, vous devez utiliser https au lieu de http. Par exemple : `https://tabserv/trusted`.

Voici les données que vous pouvez utiliser dans une requête POST à Tableau Server :

- **`username=<username>`** (requis) : Le nom d’un utilisateur possédant une licence Tableau Server. Si vous utilisez l’authentification locale, le nom d’utilisateur peut être une chaîne simple (par exemple, `username=jsmith`). Si vous utilisez Active Directory avec plusieurs domaines, vous devez inclure le nom de domaine en plus du nom d’utilisateur (par exemple, `username=MyCo\jsmith`).
- **`target_site=<site id>`** (requis si la vue n’est pas sur le site par défaut) : Spécifie le site contenant la vue si Tableau Server exécute [plusieurs sites](https://help.tableau.com/current/server-linux/fr-fr/sites.htm) et que la vue se trouve sur un site autre que le site Par défaut (par exemple, `target_site=Sales`). La valeur utilisée pour `<site id>` doit être l’[ID du site](https://help.tableau.com/current/server-linux/fr-fr/sites_add.htm) fournie lors de la création du site. Cette valeur est sensible à la casse. Si Site ID est `SAles`, alors `target_site=SAles`.
- **`client_ip=<IP address>`** (facultatif) : utilisé pour spécifier l’adresse IP de l’ordinateur dont le navigateur Web accède à la vue (par exemple, `client_ip=123.45.67.891`). Il ne s’agit pas de l’adresse IP du serveur Web effectuant la requête POST de Tableau Server. Si vous décidez d’utiliser ce paramètre, reportez-vous à [Facultatif : Configurer la mise en correspondance des adresses IP client](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_optional.htm) pour plus d’informations.

La réponse de Tableau Server à la requête POST est une chaîne unique (le ticket). Si Tableau Server n’est pas capable de traiter la requête, la valeur renvoyée est `-1`. Reportez-vous à [Renvoi de la valeur de ticket -1 depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_trouble_1return.htm) pour obtenir des conseils sur la façon de corriger ce problème. Pour que les utilisateurs réussissent à s’authentifier lorsqu’ils cliquent sur une vue incorporée, leurs navigateurs doivent également être configurés de sorte à [autoriser les cookies tiers](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_trouble_cookie.htm).

Le format du ticket a changé dans Tableau Server 10.2. Le format du ticket est maintenant une chaîne composée de deux parties. Chaque partie est une chaîne de 128 bits qui est codée avant d’être retournée au client. La première partie est un ID universellement unique (UUID v4) qui est encodé en Base64. La deuxième partie est une chaîne aléatoire sécurisée de 24 caractères. La concaténation de ces parties peut être exprimée sous la forme Base64(UUIDv4):SecureRandomString. Exemple de ticket :`9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5`.

Vous devez ensuite ajouter le code qui permet au serveur Web de [créer une URL](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_webURL.htm) pour la vue incluant l’emplacement de la vue et le ticket.