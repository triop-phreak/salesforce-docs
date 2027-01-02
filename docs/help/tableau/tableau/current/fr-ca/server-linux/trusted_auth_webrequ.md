---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eda62d97adba63623149a4c8d29753d1b21382e0cb472e47c2ba543df5da0e7c
title: Obtenir un billet de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/trusted_auth_webrequ.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_webrequ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caee694fc276b44fb7feaae7d2d888243f0c69412f5cce0234d22960f11dafca
description: Configure your web server to get tickets from Tableau Server via POST.
---
[Passer au contenu principal](#main-content)

# Obtenir un billet de Tableau Server

Après avoir [ajouté des adresses IP de confiance](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trustIP.htm) à Tableau Server, vous êtes prêt à configurer votre serveur Web pour obtenir des billets de Tableau Server via les requêtes POST ([Étape 2 de la figure](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth.htm)). La requête POST doit être envoyée à `http://<server_name>/trusted`. Par exemple, la requête POST doit être envoyée à `http://tabserv/trusted` not `http://tabserv`.

**Remarque :** Si SSL est activé, vous devez utiliser https au lieu de http. Par exemple : `https://tabserv/trusted`.

Voici les données que vous pouvez utiliser dans une requête POST à Tableau Server :

- **`username=<username>`** (obligatoire) : Nom d’utilisateur pour un utilisateur titulaire d’une licence Tableau Server. Si vous utilisez l’authentification locale, le nom d’utilisateur peut être une chaîne simple (par exemple, `username=jsmith`). Si vous utilisez Active Directory avec plusieurs domaines, vous devez inclure le nom de domaine en plus du nom d’utilisateur (par exemple, `username=MyCo\jsmith`).
- **`target_site=<site id>`** (requis si la vue n’est pas sur le site par défaut) : spécifie le site contenant la vue si Tableau Server exécute [plusieurs sites](https://help.tableau.com/current/server-linux/fr-ca/sites.htm) et que la vue se trouve sur un site autre que le site Par défaut (par exemple, `target_site=Sales`). La valeur utilisée pour `<site id>` doit être l’[ID du site](https://help.tableau.com/current/server-linux/fr-ca/sites_add.htm) fournie lors de la création du site. Cette valeur est sensible à la casse. Si Site ID est `SAles`, alors `target_site=SAles`.
- **`client_ip=<IP address>`** (facultatif) : utilisé pour spécifier l’adresse IP de l’ordinateur dont le navigateur Web accède à la vue (par exemple, `client_ip=123.45.67.891`). Il ne s’agit pas de l’adresse IP du serveur Web effectuant la requête POST de Tableau Server. Si vous décidez d’utiliser ce paramètre, reportez-vous à [Facultatif : Configurer la mise en correspondance des adresses IP client](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_optional.htm) pour plus d’informations.

La réponse de Tableau Server à la requête POST est une chaîne unique (le billet). Si Tableau Server n’est pas capable de traiter la requête, la valeur renvoyée est `-1`. Reportez-vous à [Renvoi de la valeur de billet -1 depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trouble_1return.htm) pour obtenir des conseils sur la façon de corriger ce problème. Pour que les utilisateurs réussissent à s’authentifier lorsqu’ils cliquent sur une vue incorporée, leurs navigateurs doivent également être configurés de sorte à [autoriser les témoins tiers](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trouble_cookie.htm).

Le format du billet a changé dans Tableau Server 10.2. Le format du billet est maintenant une chaîne composée de deux parties. Chaque partie est une chaîne de 128 bits qui est codée avant d’être retournée au client. La première partie est un ID universellement unique (UUID v4) qui est encodé en Base64. La deuxième partie est une chaîne aléatoire sécurisée de 24 caractères. La concaténation de ces parties peut être exprimée comme Base64(UUIDv4) :SecureRandomString. Exemple de billet:`9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5`.

Vous devez ensuite ajouter le code qui permet au serveur Web de [créer une URL](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_webURL.htm) pour la vue incluant l’emplacement de la vue et le billet.