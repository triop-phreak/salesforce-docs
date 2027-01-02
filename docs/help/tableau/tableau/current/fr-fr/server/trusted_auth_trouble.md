---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4227dcbae5ebd67df8de2f429c380219446925fe3cdf9b9ed6cb0ec215506bf
title: Résoudre les problèmes liés à l’authentification de confiance
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server/fr-fr/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2dd83d768cce080dfd623270b102c93410e01c854416c81e89655f2b0e0a2c1
description: Troubleshoot common trusted authentication issues.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à l’authentification de confiance

Cette section décrit les erreurs et problèmes courants que vous pourriez rencontrer lors de la configuration de l’authentification de confiance.

Une source courante d’erreurs d’authentification de confiance est une configuration incorrecte avec un serveur proxy ou un équilibreur de charge. Si votre Tableau Server fonctionne derrière un serveur proxy inverse ou un équilibreur de charge, consultez [Configurer Tableau Server pour qu’il fonctionne avec un serveur proxy inverse et/ou un équilibreur de charge](https://help.tableau.com/current/server/fr-fr/proxy.htm#Configur) et [Ajouter un équilibreur de charge](https://help.tableau.com/current/server/fr-fr/distrib_lb.htm).

Les informations d’authentification de confiance sont enregistrées dans `ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver\vizql-*.log`.

Pour augmenter le niveau d’enregistrement de `info` à `debug`, exécutez les commandes suivantes :

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Pour tester votre déploiement d’authentification fiable, consultez la section [Tester l’authentification de confiance](https://help.tableau.com/current/server/fr-fr/trusted_auth_testing.htm).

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