---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4c2edde01fcb98e92f474ec2acdfeaedfed18cfb1fe2917246008207ab4c1a0
title: Panne d’environnement
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-incidents-environment-down.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-environment-down.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6891cda56883bfd7c38a60dc60f2ae22f895455c2efdb4c452e712508c425154
description: Understand Environment Down incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents Panne d’environnement

Les incidents _Panne d’environnement_ sont enregistrés comme critiques lorsque nous détectons que votre Tableau Server est hors ligne. Voici quelques cas d’utilisation où Tableau Server est considéré comme hors ligne par Tableau Resource Monitoring Tool :

- Resource Monitoring Tool n’est pas en mesure d’obtenir une réponse de Tableau Server. Resource Monitoring Tool réessaiera trois fois avant que l’incident soit enregistré.
- Si Resource Monitoring Tool détecte qu’un processus est en panne sur tous les nœuds, un incident de panne d’environnement sera enregistré.

Resource Monitoring Tool interroge la page `http://{TableauServerUrl}/admin/systeminfo.xml` de Tableau Server toutes les 30 secondes (par défaut) pour vérifier l’état. Si l’intervalle d’interrogation de 30 secondes n’est pas suffisant, augmentez l’intervalle à 60 secondes. Si l’état est hors ligne, ou ne répond pas dans la valeur de délai définie pendant trois intervalles d’interrogation consécutifs, un incident critique est créé.

**Remarque :** l’intervalle d’interrogation ne peut pas être défini à l’aide de la commande rmtadmin set. Ce paramètre ne peut être modifié qu’en modifiant le fichier config.json.

Un exemple `config.json` de snippet est présenté ci-dessous :

```
{  
  "background":  {  
   "run":true,
   "loglevel":"Information",
    "pollRates":  {  
      "processStatus":  30000  
      }  
    }  
}
```

| Clé | Type de données | Obligatoire? | Description |
| --- | --- | --- | --- |
| `processStatus` | Nombre | Facultatif | La durée en millisecondes de la pause entre chaque interrogation d’état de Tableau Server. |

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement.**