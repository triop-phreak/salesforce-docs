---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb516ecd7a10be44b3d4f242bfdf0201423e5a01c4a0b0a84dd806a6854b8268
title: Dépanner les erreurs de certificat SSL
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7702a62756668c1fea6c22169370e036d2d3599040ee51b0979f6ae77670c548
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Dépanner les erreurs de certificat SSL

Lorsque vous essayez d’ajouter une empreinte de certificat SSL personnalisée à la configuration du Serveur RMT et que vous sélectionnez **Configuration du serveur de test**, l’erreur suivante s’affiche :

_Le certificat n’inclut pas de clé privée accessible._

Ceci est dû au fait que Resource Monitoring Tool ne peut pas accéder à la clé privée parce que la clé n’est pas exportable en texte clair. Pour résoudre le problème, procédez comme suit :

1. Assurez-vous que vous avez la clé privée en utilisant le **Gestionnaire de certificats de Windows**.
2. Après avoir reçu le certificat à l’aide de certreq.exe, exécutez la commande suivante depuis le dossier où le certificat est enregistré :
    
    `certreq -accept <name of certificate file>`

Cela devrait résoudre le problème et vous permettre d’ajouter une empreinte de certificat SSL personnalisée à utiliser avec votre Resource Monitoring Tool.

## Qui peut le faire ?

Vous devez être administrateur sur l’ordinateur et être administrateur Resource Monitoring Tool pour résoudre les problèmes de requête WMI.