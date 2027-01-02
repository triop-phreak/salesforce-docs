---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bc781f1d3244519903cce0ba2af164dd04b5d9184dd6c470d19b6dcfa419dd9
title: Se connecter à la zone d’administration de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0e206167709b6ce1199f700bace78386de70c3175e70770549ffcd90164f8a2
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Passer au contenu principal](#main-content)

# Se connecter à la zone d’administration de Tableau Server

En tant qu’administrateur de serveur sur Tableau Server, vous pouvez accéder aux paramètres administratifs pour configurer les sites, les utilisateurs, les projets et pour effectuer d’autres tâches relatives au contenu.

Si vous souhaitez modifier les paramètres du serveur, tels que le processeur, la mise en cache, l’authentification, le déploiement distribué et autres configurations associées, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-ca/sign_in_tsm.htm).

Si vous exécutez Tableau Desktop et que vous souhaitez vous connecter à Tableau Server pour publier du contenu et des sources de données ou y accéder, consultez [Se connecter à Tableau Server dans Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/sign_in_server.htm).

Voici comment se connecter aux pages de l’administrateur de Tableau Server :

1. Ouvrez votre navigateur et tapez l’URL du serveur. Voici quelques exemples d’URL possibles :
    
    `http://localhost/` (si vous travaillez directement sur l’ordinateur du serveur)
    
    `http://MarketingServer/` (si vous connaissez le nom du serveur)
    
    `http://10.0.0.2/` (si vous connaissez l’adresse IP du serveur)
    
    Si le serveur n’utilise _pas_ le port 80, vous devez ajouter le numéro de port dans l’URL, comme dans ces exemples :
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... où `8000` ou `8080` ou `8888` est le port que vous avez configuré.
    
    Tableau Server affiche l’une des pages suivantes en fonction de la configuration des [pools d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm) :
    
    - Lorsqu’aucun pool d’identités n’est configuré, une page dans laquelle vous pouvez entrer un nom d’utilisateur et un mot de passe s’affiche.
        
        ![L’écran de connexion de Tableau avec des champs pour le nom d’utilisateur et le mot de passe.](/tableau/current/fr-ca/server-linux/fr-ca/Img/idpools_no_landing_page.png)
    
    - Lorsque les pools d’identités sont configurés, la page d’accueil de Tableau Server propose des options de connexion principale (pool initial (configuré par TSM)) et secondaire (pools d’identités).
        
        ![La page d’accueil de la connexion de Tableau avec des options distinctes permettant aux entrepreneurs généraux et aux consultants de se connecter.](/tableau/current/fr-ca/server-linux/fr-ca/Img/idpools_landing_page.png)
2. Entrez les identifiants de l’administrateur du serveur que vous avez créés lorsque vous avez terminé l’installation de Tableau Server.
    
    Vous arrivez sur la page principale du site par défaut et vous pouvez créer des utilisateurs et des sites et gérer le contenu.

## Réinitialiser le compte et le mot de passe de l’administrateur du serveur

Si vous avez perdu le mot de passe du compte administrateur initial du serveur, exécutez les commandes suivantes :

1. [tsm reset](https://help.tableau.com/current/server-linux/fr-ca/cli_reset_tsm.htm).
2. `tabcmd initialuser`. Consultez [initialuser](https://help.tableau.com/current/server-linux/fr-ca/tabcmd_cmd.htm#initialu).

## Autres articles de cette section