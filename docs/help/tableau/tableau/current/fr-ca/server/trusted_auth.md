---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bddc2288452a8a6d4e13ee7b6670e39544c96f20c464056d211a3c0edbaaea5
title: Authentification de confiance
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/trusted_auth.md
canonical_url: https://help.tableau.com/current/server/fr-ca/trusted_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b97e4210c550c8daa99fd750cc0514ad5517252e6cb19bd52dfd016e2df04f57
description: Understand and set up trusted authentication for embedded views.
---
[Passer au contenu principal](#main-content)

# Authentification de confiance

Lorsque vous intégrez des vues Tableau Server dans des pages Web, toutes les personnes qui consultent la page doivent être des utilisateurs sous licence sur Tableau Server. Lorsque des utilisateurs visitent la page, ils sont invités à se connecter à Tableau Server avant de pouvoir afficher la vue. Si vous possédez déjà un moyen d’authentifier les utilisateurs sur la page Web ou dans votre application Web, vous pouvez ignorer cette invite et éviter à vos utilisateurs de se connecter deux fois en configurant l’authentification de confiance.

L’authentification de confiance signifie simplement que vous avez établi une relation de confiance entre Tableau Server et un ou plusieurs serveurs Web. Lorsque Tableau Server reçoit des demandes de ces serveurs Web de confiance, il suppose que votre serveur Web a vérifié toutes les authentifications nécessaires.

Si votre serveur Web utilise SSPI (Security Support Provider Interface), vous n’avez pas besoin de configurer une authentification de confiance. Vous pouvez intégrer des vues et vos utilisateurs y auront un accès sécurisé, car ils possèdent une licence Tableau Server et sont membres de votre Active Directory.

**Remarque :** les navigateurs des clients doivent être configurés pour [autoriser les témoins de tiers](https://help.tableau.com/current/server/fr-ca/trusted_auth_trouble_cookie.htm) si vous souhaitez utiliser l’authentification de confiance avec des vues intégrées.

## Fonctionnement de l’authentification de confiance

La figure ci-dessous décrit le fonctionnement de l’authentification de confiance entre le navigateur Web du client, vos serveurs Web et Tableau Server.

![Un diagramme montrant le flux de données entre les serveurs Web, Tableau Server et un navigateur Web client.](/tableau/current/fr-ca/server/fr-ca/Img/trusted_auth_666x421.png)

![Un cercle bleu avec un numéro 1 de couleur blanche au centre.](/tableau/current/fr-ca/server/fr-ca/Img/1ball.png)**L’utilisateur visite la page Web :** lorsqu’un utilisateur visite la page Web avec la vue Tableau Server intégrée, il envoie une requête GET à votre serveur Web pour obtenir le contenu HTML de cette page.

![Un cercle bleu avec un numéro 2 de couleur blanche au centre.](/tableau/current/fr-ca/server/fr-ca/Img/2ball.png)**Le serveur Web envoie des requêtes POST à Tableau Server :** Le serveur Web envoie une requête POST au serveur de confiance de Tableau Server (par exemple, `https://<server_name>/trusted` et non `https://<server_name>`). Cette requête POST doit posséder un paramètre `username`. La valeur `username` doit correspondre au nom d’un utilisateur détenant une licence Tableau Server. Si Tableau Server héberge plusieurs sites et que la vue est publiée sur un site autre que le site Par défaut, la requête POST doit également contenir un paramètre `target_site`.

![Un cercle bleu avec un numéro 3 de couleur blanche au centre.](/tableau/current/fr-ca/server/fr-ca/Img/3ball.png)**Tableau Server crée un billet :** Tableau Server vérifie l’adresse IP ou le nom d’hôte du serveur Web (192.168.1.XXX dans la figure ci-dessus) qui a envoyé la requête POST. Si le serveur Web est répertorié comme hôte de confiance, Tableau Server crée alors un billet sous forme d’une chaîne unique à neuf chiffres. Les billets doivent être échangés dans les trois minutes suivant leur émission. Tableau Server répond à la requête POST avec ce billet. S’il y a une erreur et que le billet ne peut être créé, Tableau Server répond avec la valeur `-1`. Le serveur doit avoir une adresse IPv4. Les adresses IPv6 ne sont pas prises en charge. Pour plus d’informations, consultez [Renvoi de la valeur de billet -1 depuis Tableau Server](https://help.tableau.com/current/server/fr-ca/trusted_auth_trouble_1return.htm).

![Un cercle bleu avec un numéro 4 de couleur blanche au centre.](/tableau/current/fr-ca/server/fr-ca/Img/4ball.png)**Le serveur Web transmet l’URL au navigateur :** le serveur Web construit l’URL pour la vue et l’insère dans le code HTML de la page. Le billet est inclus (par exemple, `https://<server_name>/trusted/<unique_ticket>/views/<view_name>`). Le serveur Web transmet le code HTML de la page au navigateur Web du client.

![Un cercle bleu avec un numéro 5 de couleur blanche au centre.](/tableau/current/fr-ca/server/fr-ca/Img/5ball.png)**Le navigateur demande la vue à Tableau Server :** Le navigateur Web du client envoie une requête GET à Tableau Server, en incluant l’URL avec le billet.

![Un cercle bleu avec un numéro 6 de couleur blanche au centre.](/tableau/current/fr-ca/server/fr-ca/Img/6ball.png)**Tableau Server échange le billet :** Tableau Server échange le billet, crée une session, connecte l’utilisateur, supprime le billet de l’URL et envoie au client l’URL finale pour la vue intégrée. Les billets de confiance peuvent être échangés contre des vues uniquement.

La session permet à l’utilisateur d’accéder à l’une des vues dont il disposerait s’il avait ouvert une session sur le serveur. Dans la configuration par défaut, les utilisateurs authentifiés par des billets de confiance disposent d’un accès restreint de sorte que seules les vues sont disponibles. Ils ne peuvent pas accéder aux classeurs, pages de projet ou autres contenus hébergés sur le serveur.

Pour modifier ce comportement, consultez l’option `wgserver.unrestricted_ticket` dans [wgserver.unrestricted\_ticket](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm#unrestricted_tickets).

## Comment un billet de confiance est-il stocké?

Tableau Server stocke les billets approuvés dans le référentiel Tableau Server au moyen du processus suivant :

1. Tableau Server génère un billet en deux parties : la première partie est un identificateur unique codé en Base64 (UUID) et la deuxième une chaîne secrète aléatoire de 24 caractères.
2. Tableau Server hache la chaîne secrète et la stocke avec l’ID unique dans le référentiel. Le hachage se sert de la chaîne secrète comme entrée et utilise un algorithme pour calculer une chaîne unique. Cette chaîne unique protège la sécurité de la chaîne secrète des utilisateurs non autorisés.
3. Tableau Server envoie l’UUID en Base64 et la chaîne aléatoire de 24 caractères au client.
4. Le client renvoie l’UUID en Base64 et la chaîne secrète de 24 caractères d’origine à Tableau Server pour répondre à la demande de vue.
5. Tableau Server localise la paire de chaînes avec l’UUID en Base64, puis hache la chaîne secrète pour vérifier qu’elle correspond au hachage stocké dans le référentiel.

Ce processus garantit que tout contenu de billet sécurisé stocké sur Tableau Server ne peut pas être utilisé pour emprunter l’identité d’utilisateurs ou accéder au contenu protégé par l’authentification. Toutefois, étant donné que le billet de confiance complet est envoyé par HTTP entre Tableau Server et le client, le processus repose sur une transmission sécurisée et chiffrée de données HTTP. Par conséquent, nous vous recommandons de ne déployer que des billets de confiance via SSL / TLS ou une autre couche de chiffrement réseau.

## Autres articles de cette section