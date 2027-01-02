---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9e62b22b2c26eac9f1d8fea9f37b6b94e0aeb9160dba2c3b83d48e1bd48d011
title: Résoudre les problèmes liés à l’authentification utilisateur
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/rmt-troubleshoot-user-signin.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-troubleshoot-user-signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68745fd132e8775d5c7f03959387fa6d61e2b15d6b023afb0cf399dbad9d63d1
description: Troubleshoot user authentication and sign-in issues in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à l’authentification utilisateur

Lorsqu’un utilisateur Resource Management Tool ne parvient pas à se connecter à RMT, cela peut se produire pour différentes raisons. Les étapes de dépannage des problèmes dépendent de la version de RMT que vous utilisez et du type d’authentification pour lequel l’utilisateur est configuré.

## Résoudre les problèmes d’authentification des utilisateurs RMT

Lorsqu’un utilisateur ne parvient pas à se connecter à l’outil Resource Management Tool, résolvez le problème en vérifiant ce qui suit :

- Le nom d’utilisateur saisi est-il ajouté en tant qu’utilisateur dans RMT ?
- Quel type d’authentification l’utilisateur possède-t-il dans RMT ?
    - **Local :** si l’utilisateur dispose d’une authentification locale, réinitialisez le mot de passe et donnez-lui le nouveau.
    - **Délégué** (version 2023.1.0 et ultérieure) **:**
        - Si l’utilisateur dispose d’une authentification déléguée, assurez-vous que son nom d’utilisateur est correctement saisi dans RMT. Il ne doit pas inclure le domaine avant ou après le nom d’utilisateur :
            - Correct : `<username>`
            - Incorrect : `<subnet.network>\<username>` ou `<username@<subnet>.<network>`
        - Demandez à l’utilisateur de confirmer ses informations d’identification en se connectant à un autre système qui utilise ses informations d’identification de domaine.
        - Assurez-vous que l’utilisateur n’est pas verrouillé en raison d’un nombre excessif de tentatives de connexion infructueuses (ce n’est pas quelque chose que RMT gère. L’utilisateur devra s’adresser à son service d’assistance informatique à ce sujet).

**Remarque :** à partir de la version 2025.1.1, nous avons ajouté une configuration anti-verrouillage de domaine, qui vous permet de définir un seuil de tentatives de connexion infructueuses consécutives avant que RMT cesse ses tentatives de connexion. Grâce à cette fonctionnalité, vous pouvez configurer RMT en toute flexibilité de manière à cesser vos tentatives de connexion et éviter le verrouillage de domaine dû à un trop grand nombre de tentatives infructueuses. Pour plus d’informations, consultez [Clés de configuration prises en charge](https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-admin-cmdline.htm#SupportedConfigKeys_rmt)

## Utilisation des journaux pour résoudre les problèmes d’authentification

Les journaux des problèmes d’authentification sont disponibles sur : `\[Install Directory]\master\logs\web\tabrmt_YYYMMDD.log`.

Chaînes d’erreur à rechercher :

- « Mot de passe invalide pour l’utilisateur » - Un utilisateur a saisi le nom d’utilisateur valide, mappé à une authentification locale attribuée à un utilisateur RMT, mais a fourni un mot de passe non valide.
- « L’utilisateur n’a pas fourni le mot de passe correct » - Un utilisateur a saisi le nom d’utilisateur correct, mappé à une authentification déléguée attribuée à un utilisateur RMT, mais a fourni un mot de passe non valide.
- Exécution de la méthode d’action \\"Tableau.PowerTools.Server.Master.Web.Controllers.AuthenticationController.Login" - Une tentative de connexion est en cours.

## Qui dispose des autorisations nécessaires ?

Vous devez être administrateur sur l’ordinateur et être administrateur Resource Monitoring Tool pour résoudre les problèmes d’authentification utilisateur.