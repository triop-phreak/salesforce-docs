---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c6d5496177ba7208ae41da3b6c3469c36a3de26c433a35614f216973cb95423
title: Renvoi de la valeur de billet -1 depuis Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/trusted_auth_trouble_1return.md
canonical_url: https://help.tableau.com/current/server/fr-ca/trusted_auth_trouble_1return.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e4fcf307367c05dd3df4bbac4be0bfec82a105bf32ea4ddb65d1196c387c4ea
description: Understand the -1 ticket value returned during trusted authentication.
---
[Passer au contenu principal](#main-content)

# Renvoi de la valeur de billet -1 depuis Tableau Server

Tableau Server renvoie une valeur de billet de -1 s’il ne parvient pas à émettre le billet lors du processus d’authentification de confiance. Avant de résoudre les problèmes liés à ce scénario, veillez à définir le niveau de journalisation pour l’authentification de confiance sur `debug` comme spécifié dans [Résoudre les problèmes liés à l’authentification de confiance](https://help.tableau.com/current/server/fr-ca/trusted_auth_trouble.htm).

La raison exacte de ce message est enregistrée dans le fichier `vizqlserver_node*-*.log.*` qui se trouve dans le dossier suivant :

`ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver`

Voici quelques informations à confirmer :

- **L’ensemble des noms d’hôte et adresses IP de serveur Web sont ajoutés aux hôtes de confiance**
    
    L’erreur de journalisation « `Invalid request host: <ip_address>` » peut indiquer que l’adresse IP ou le nom d’hôte pour l’ordinateur envoyant la demande POST ne figure pas dans la liste des hôtes de confiance sur Tableau Server. Consultez [Ajout d’adresses IP ou de noms d’hôte de confiance à Tableau Server](https://help.tableau.com/current/server/fr-ca/trusted_auth_trustIP.htm) pour en savoir plus sur l’ajout d’adresses IP ou de noms d’hôte à cette liste.
- **Les adresses IP sont au format IPv4**
    
    Si vous utilisez des adresses IP pour spécifier les hôtes de confiance, elles doivent être au format Internet Protocol version 4 (IPv4). Voici à quoi ressemble une adresse IPv4 : 123.456.7.890. Les adresses IPv6 (par exemple, fe12 : :3c4a :5eab :6789 :01c%34) ne sont pas prises en charge pour la spécification d’hôtes de confiance.
- **Le nom d’utilisateur dans la requête POST est un utilisateur Tableau Server valide**
    
    Le nom d’utilisateur que vous envoyez dans la demande POST doit correspondre à un utilisateur possédant une licence Tableau Server. Vous pouvez consulter la liste des utilisateurs en vous connectant à Tableau Server en tant qu’administrateur.
    
    Les entrées journal d’erreurs suivantes indiquent un problème POST de l’utilisateur :
    
    - « `Missing username and/or client_ip` »
    - « `Invalid user: <username>` »
    - « `Unlicensed user is not allowed: <username>` »
    
    **Le nom d’utilisateur dans la requête POST inclut le domaine**
    
    Si Tableau Server est configuré de sorte à utiliser l’authentification locale, le nom d’utilisateur que vous envoyez dans la requête POST peut être une chaîne simple. Toutefois, si le serveur est configuré pour Active Directory, vous devez inclure le nom de domaine en plus du nom d’utilisateur (domain\\username). Par exemple, le paramètre username peut être : `username=dev\jsmith`. Une entrée journal d’erreur courante pour ce scénario est « `Invalid user: <username>` ».
- **Le type de contenu est spécifié**
    
    Si vous concevez une application ASP.NET ou C#, vous devez déclarer le type de contenu dans votre requête HTTP. Par exemple :
    
    `http.setRequestHeader("Content-Type","application/x-www-form-urlencoded;charset=UTF-8")`
    
    Si vous ne spécifiez pas le type de contenu et que Tableau Server renvoie un -1, les fichiers journaux contiennent l’erreur : « `missing username and/or client_ip` ».