---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e9760702a3654945b91b896cffd4ace5a273f98d916ee7a5361ace769bacf78
title: Résoudre les problèmes liés à l’authentification de confiance
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4642876be16bc72dc0afed3a5586711f0bcd94f291c212cfabcef47d64050e7
description: Troubleshoot common trusted authentication issues.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à l’authentification de confiance

Cette section décrit les erreurs et problèmes courants que vous pourriez rencontrer lors de la configuration de l’authentification de confiance.

Une source courante d’erreurs d’authentification de confiance est une configuration incorrecte avec un serveur proxy ou un équilibreur de charge. Si votre Tableau Server fonctionne derrière un serveur proxy inverse ou un équilibreur de charge, consultez [Configurer Tableau Server pour qu’il fonctionne avec un serveur proxy inverse et/ou un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-fr/proxy.htm#Configur) et [Ajouter un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-fr/distrib_lb.htm).

Les informations d’authentification de confiance sont enregistrées dans `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`.

Pour augmenter le niveau d’enregistrement de `info` à `debug`, exécutez les commandes suivantes :

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Pour tester votre déploiement d’authentification fiable, consultez la section [Tester l’authentification de confiance](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_testing.htm).

### Voir également

Pour plus d’informations sur la résolution d’erreurs spécifiques, consultez les rubriques suivantes accessibles à partir des **Autres articles de cette section** ci-dessous :

Demande de ticket par serveur Web

- Renvoi de la valeur de ticket -1 depuis Tableau Server
- HTTP 401 - Non autorisé
- HTTP 404 - Fichier introuvable
- Utilisateur non valide (SharePoint ou C#)

**Viewer échangeant un ticket**

- Tentative d’échange de ticket à partir d’une adresse IP incorrecte
- Erreur de restriction de cookie

Naviguer entre plusieurs vues intégrées

- Une erreur est survenue lors de la communication avec le serveur (403)

## Autres articles de cette section