---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe41032409acd43db85d2b8f9d1833b8180da9700c4a2ab396eebb3a87d47d8d
title: Résoudre les problèmes d’authentification des utilisateurs
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/rmt-troubleshoot-user-signin.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-troubleshoot-user-signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8aeae8119fee8f12f5023296a3111941c1ad38ff3b21862e1001e0b8416031c
description: Troubleshoot user authentication and sign-in issues in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes d’authentification des utilisateurs

Lorsqu’un utilisateur de Resource Monitoring Tool ne parvient pas à se connecter à RMT, cela peut se produire pour différentes raisons. Les étapes de dépannage dépendent de la version de RMT que vous utilisez et du type d’authentification pour lequel l’utilisateur est configuré.

## Résoudre les problèmes d’authentification des utilisateurs RMT

Lorsqu’un utilisateur ne parvient pas à se connecter à Resource Management Tool, résolvez le problème en vérifiant ce qui suit :

- Le nom d’utilisateur saisi est-il ajouté en tant qu’utilisateur dans RMT?
- Quel type d’authentification l’utilisateur possède-t-il dans RMT?
    - **Locale :** Si l’utilisateur dispose d’une authentification locale, réinitialisez son mot de passe et donnez-lui le nouveau.
    - **Délégué**e (version 2023.1.0 et versions ultérieures) **:**
        - Si l’utilisateur dispose d’une authentification déléguée, assurez-vous que son nom d’utilisateur est correctement saisi dans RMT. Le domaine ne doit figurer ni avant ni après le nom d’utilisateur :
            - Correct : `<username>`
            - Incorrect : `<subnet.network>\<username>` ou `<username@<subnet>.<network>`
        - Demandez à l’utilisateur de confirmer ses identifiants en se connectant à un autre système qui utilise ses identifiants de domaine.
        - Assurez-vous que l’utilisateur n’est pas bloqué en raison d’un nombre excessif d’échecs de connexion (ce problème n’est pas géré par RMT; l’utilisateur doit s’adresser à son service d’assistance informatique à ce sujet).

**Remarque :** À partir de la version 2025.1.1, nous avons ajouté la configuration du verrouillage antidomaine, qui vous permet de définir un seuil de tentatives de connexion infructueuses consécutives avant que RMT ne cesse de tenter de se connecter. Cette fonctionnalité vous permet de configurer aisément l’arrêt des tentatives de connexion de RMT afin d’éviter les verrouillages de domaine dus à un trop grand nombre de tentatives infructueuses. Pour plus d’informations, consultez :[Clés de configuration prises en charge](https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-admin-cmdline.htm#SupportedConfigKeys_rmt).

## Utiliser des fichiers journaux pour résoudre les problèmes d’authentification

Les fichiers journaux des problèmes d’authentification sont disponibles sur : `\[Install Directory]\master\logs\web\tabrmt_YYYMMDD.log`.

Chaînes d’erreur à rechercher :

- « Mot de passe non valide pour l’utilisateur » - Un utilisateur a saisi un nom d’utilisateur valide, associé à un utilisateur RMT auquel une authentification locale a été attribuée, mais a fourni un mot de passe non valide.
- « Le mot de passe fourni par l’utilisateur est incorrect » - Un utilisateur a saisi un nom d’utilisateur correct, associé à un utilisateur RMT auquel une authentification déléguée a été attribuée, mais a fourni un mot de passe non valide.
- « Exécuter la méthode d’action \\"Tableau.PowerTools.Server.Master.Web.Controllers.AuthenticationController.Login » - Une tentative de connexion est en cours.

## Qui peut le faire?

Vous devez être administrateur sur l’ordinateur et être administrateur Resource Monitoring Tool pour résoudre les problèmes d’authentification des utilisateurs.