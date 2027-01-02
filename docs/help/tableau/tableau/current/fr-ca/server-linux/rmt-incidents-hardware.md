---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1057579eee33ca0e4fa528990f9da7e25d11d1e75f9430833358e605da2234fa
title: Matériel
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48bc78293b2b3fc1e4696b0210580ee454219d36ef708200e62fe730838373b4
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents matériels

_Hardware_ Les incidents matériels surveillent le serveur lui-même. Ils peuvent servir à identifier les problèmes de serveur susceptibles d’affecter les performances de Tableau Server.

Vous pouvez fixer des seuils pour les questions suivantes :

- Utilisation de l’unité centrale de traitement
- Mémoire disponible
- Utilisation de la mémoire
- Espace disque disponible

Les incidents suivants sont configurés par défaut lorsque vous installez un nouveau Tableau Resource Monitoring Tool :

- Lorsque l’espace disque disponible devient inférieur à 10 Go pendant 10 minutes ou plus, un incident d’avertissement est enregistré, et lorsque l’espace disque disponible devient inférieur à 5 Go pendant 10 minutes ou plus, un incident critique est enregistré.
- Lorsque la mémoire disponible devient inférieure à 8 Go pendant plus de 10 minutes, un incident d’avertissement est enregistré.
- Lorsque l’utilisation de l’unité centrale de traitement pour l’ensemble du serveur est de 80 % ou plus pendant 5 minutes, un incident d’avertissement est enregistré.

**Remarque :** les incidents liés à la mémoire sont configurés en multiples binaires d’octets.

Vous pouvez configurer les seuils en utilisant l’interface Web du serveur RMT ou en mettant à jour le fichier de configuration `config.json`.

Pour définir les seuils d’incidents matériels, dans le menu **Administrateur**, sélectionnez **Configuration**, et allez à l’onglet **Incidents**.

Dans **Utilisation de l’unité centrale de traitement**, définissez les paramètres suivants :

Pour définir les seuils d’incidents matériels, dans le menu **Administrateur**, sélectionnez **Configuration**, et allez à l’onglet **Incidents**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Processus</b></td><td>Obligatoire</td><td>Le seuil s’applique à l’ensemble de Tableau Server ou à un seul processus, comme indiqué.</td></tr><tr><td><b>Seuil de départ</b></td><td>Obligatoire</td><td>L’utilisation de l’unité centrale de traitement doit dépasser la valeur spécifiée avant qu’un incident ne soit créé et surveillé. Fixez le pourcentage et la durée de ce seuil.</td></tr><tr><td><b>Seuil de fin</b></td><td>Facultatif</td><td>L’utilisation de l’unité centrale de traitement qui doit être inférieure à la valeur spécifiée avant qu’un incident soit considéré comme résolu.</td></tr></tbody></table>

Pour la **Mémoire disponible**, réglez ce qui suit :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Seuil de départ</b></td><td>Obligatoire</td><td>La mémoire disponible doit être inférieure à la valeur spécifiée pour qu’un incident soit créé et surveillé. Fixez le pourcentage et la durée de ce seuil.</td></tr><tr><td><b>Seuil de fin</b></td><td>Facultatif</td><td>La mémoire disponible doit être supérieure à la valeur spécifiée pour qu’un incident soit considéré comme résolu.</td></tr></tbody></table>

Dans **Utilisation de la mémoire**, définissez ce qui suit :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Processus</b></td><td>Obligatoire</td><td>Le seuil s’applique à l’ensemble de Tableau Server ou à un seul processus, comme indiqué.</td></tr><tr><td><b>Seuil de départ</b></td><td>Obligatoire</td><td>L’utilisation de la mémoire doit être égale à la valeur spécifiée pour qu’un incident soit créé et surveillé. Fixez le pourcentage et la durée de ce seuil.</td></tr><tr><td><b>Seuil de fin</b></td><td>Facultatif</td><td>L’utilisation de la mémoire doit être inférieure à la valeur spécifiée pour qu’un incident soit considéré comme résolu.</td></tr></tbody></table>

Dans **Espace disque disponible**, définissez ce qui suit :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Seuil de départ</b></td><td>Obligatoire</td><td>L’espace disque disponible doit être inférieur à la valeur spécifiée pour qu’un incident soit créé et surveillé. Fixez le pourcentage et la durée de ce seuil.</td></tr><tr><td><b>Seuil de fin</b></td><td>Facultatif</td><td>L’espace disque libre doit être supérieur à la valeur spécifiée pour qu’un incident soit considéré comme résolu.</td></tr></tbody></table>

Dans **Longueur de file d’attente du disque**, définissez ce qui suit :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Seuil de départ</b></td><td>Obligatoire</td><td>La longueur de file d’attente du disque doit être égale à la valeur spécifiée pour qu’un incident soit créé et surveillé. Fixez le pourcentage et la durée de ce seuil.</td></tr><tr><td><b>Seuil de fin</b></td><td>Facultatif</td><td>La longueur de file d’attente du disque doit être inférieure à la valeur spécifiée pour qu’un incident soit considéré comme résolu.</td></tr></tbody></table>

Snippet d’exemple `config.json` définissant deux incidents matériels :

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DiskSpaceAvailableKB",  
          "severity":  "warning",  
          "threshold":  1048576  
        },  
        {  
          "counter":  "ProcessorTimePercent",  
          "severity":  "warning",  
          "threshold":  0.95,  
          "thresholdDuration":  300000,  
          "endThreshold":  0.90,  
          "endThresholdDuration":  5000  
        }  
      ]  
    }  
  }  
}
```

- L’incident **DiskSpaceAvailableKB** déclenche un avertissement lorsque l’espace disque disponible devient inférieur à 10 Go.
- L’incident **ProcessorTimePercent** déclenche un avertissement dès que l’unité centrale de traitement a été utilisée au moins à 95 % pendant plus de 5 minutes. L’incident sera considéré comme résolu dès que l’unité centrale de traitement aura été utilisée à moins de 90 % pendant 5 secondes.

Les paramètres par défaut peuvent ou non répondre à vos besoins et peuvent être modifiés en fonction de votre environnement. Par exemple, pour un environnement dont l’identificateur était « staging-environnement » pour déclencher un avertissement lorsque l’espace disque disponible devient inférieur à 2 Go, la configuration serait la suivante :

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
        "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DiskSpaceAvailableKB",  
              "severity":  "warning",  
              "threshold":  2097152  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Clé</th><th>Type de données</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>Chaîne</td><td>Obligatoire</td><td><p>L’identificateur de l’incident matériel à surveiller. Options disponibles&nbsp;:</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>Chaîne</td><td>Facultatif</td><td><p>Voir <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>. Valeur par défaut&nbsp;: <code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>Nombre</td><td>Obligatoire</td><td>Seuil à dépasser pour déclencher la surveillance d’un incident.</td></tr><tr><td><code>thresholdDuration</code></td><td>Nombre</td><td>Facultatif</td><td>Temps de surveillance de la situation en millisecondes avant de déclencher un incident. S’il n’est pas spécifié, un incident sera déclenché dès que le <code>threshold</code> sera atteint.</td></tr><tr><td><code>endThreshold</code></td><td>Nombre</td><td>Facultatif</td><td>Seuil qui doit être dépassé pour qu’un incident soit considéré comme résolu.</td></tr><tr><td>endThresholdDuration</td><td>Nombre</td><td>Facultatif</td><td>Temps de surveillance de la situation en millisecondes avant de terminer un incident. Si ce seuil n’est pas spécifié, un incident sera résolu dès que <code>endThreshold</code> sera atteint. Si <code>endThreshold</code> n’est pas défini, <code>threshold</code> est utilisé.</td></tr></tbody></table>

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement.**