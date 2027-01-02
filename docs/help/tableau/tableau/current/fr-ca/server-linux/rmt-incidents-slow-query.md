---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 785f5b0c0fa60f2654f16d31298f98f2cd977703624a4c02c99fb04368910091
title: Requêtes lentes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9dc0321c070908fc9c1ff83f06c886c6aef8f8e1cef876e378a0e688d6bd560
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents de requête lente

Les incidents de _requête lente_ sont déclenchés lorsque l’exécution d’une requête de données demande trop de temps. Par défaut, un incident de requête lente déclenche un avertissement si l’exécution d’une requête de données demande au moins 30 secondes.

Vous pouvez configurer les seuils en utilisant l’interface Web du serveur RMT ou en mettant à jour le fichier de configuration `config.json`.

Pour définir les seuils des incidents de requêtes lentes, dans le menu **Administrateur**, sélectionnez **Configuration**, et allez dans l’onglet **Incidents**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Durée</b></td><td>Obligatoire</td><td>Durée minimale pour qu’une requête soit considérée comme lente. Les valeurs sont exprimées en secondes.</td></tr></tbody></table>

Exemple de snippet `config.json` définissant un incident de requête lente :

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

Cet incident de requête lente se déclenchera si l’exécution d’une requête de données demande au moins 45 secondes.

Les incidents peuvent être configurés par environnement. Par exemple, dans un environnement dont l’identificateur était « staging-environnement », pour déclencher un avertissement lorsque le chargement d’une requête de vue demande plus de 30 secondes, la configuration se présentait comme suit :

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| Clé | Type de données | Obligatoire? | Description |
| --- | --- | --- | --- |
| `counter` | Chaîne | Obligatoire | Les incidents de requête lente utilisent l’identificateur `DataQueryDuration`. |
| `severity` | Chaîne | Facultatif | Voir [Niveau de gravité de l’incident](https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels). Valeur par défaut : `Warning` |
| `threshold` | Nombre | Obligatoire | Durée minimale pour qu’une requête soit considérée comme lente. Les valeurs sont en millisecondes. |

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement.**