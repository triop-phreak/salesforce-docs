---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cd63943038e3c718274152a17bc2e1d43e2c403be1e5d6d38235ad85f378034
title: Résoudre les problèmes liés à l’authentification de confiance
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4d09ebb40eb34e7586a9e85fb49e0d0bd7c955bd92015687bd8ce9991a0d957
description: Troubleshoot common trusted authentication issues.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à l’authentification de confiance

Cette section décrit les erreurs et problèmes courants que vous pourriez rencontrer lors de la configuration de l’authentification de confiance.

Une source courante d’erreurs d’authentification sécurisée est une mauvaise configuration avec un serveur proxy ou un équilibreur de charge. Si votre Tableau Server fonctionne derrière un serveur proxy inverse ou un équilibreur de charge, consultez [Configurer Tableau Server pour qu’il fonctionne avec un serveur proxy inverse et/ou un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-ca/proxy.htm#Configur) et [Ajouter un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-ca/distrib_lb.htm).

Les informations d’authentification de confiance sont enregistrées dans `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`.

Pour augmenter le niveau d’enregistrement de `info` à `debug`, exécutez les commandes suivantes :

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Pour tester votre déploiement d’authentification fiable, consultez la section [Tester l’authentification de confiance](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_testing.htm).

### Voir également

Pour plus d’informations sur le dépannage d’erreurs spécifiques, consultez les rubriques suivantes accessibles à partir des **autres articles de cette section** ci-dessous :

Demande de billet par serveur web

- Renvoi de la valeur de billet -1 depuis Tableau Server
- HTTP 401 - Non autorisé
- HTTP 404 - Fichier introuvable
- Utilisateur non valide (SharePoint ou C#)

**Visiteur réclamant un billet**

- Tentative d’échange du billet à partir de la mauvaise adresse IP
- Erreur de restriction de témoin

Naviguer entre plusieurs vues embarquées

- Une erreur est survenue lors de la communication avec le serveur (403)

## Autres articles de cette section