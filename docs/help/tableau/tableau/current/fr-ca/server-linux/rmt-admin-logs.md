---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f55b1bc07d828d5d34c624e277dc0ca1acc168e793056bcd483252a90d305f2
title: Fichiers journaux de Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-admin-logs.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8471142a82d543bcc4ecb435e2bb90b239a95e635da3bec600e8ca1a58c48526
description: Understand and collect Resource Monitoring Tool log files for support.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Fichiers journaux de Tableau Resource Monitoring Tool

## Fichiers journaux

Tableau Resource Monitoring Tool comprend de nombreux composants. Chaque composant gère son propre ensemble de fichiers journaux.

Par défaut, 31 fichiers journaux d’une taille maximale de 1 Go chacun seront conservés dans chaque ensemble. Les fichiers journaux au-delà de cette limite sont automatiquement supprimés.

**Remarque :** nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Étant donné que la modification des termes à certains endroits peut entraîner un changement radical, nous conservons la terminologie existante. Il se peut donc que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, dans les dossiers d’installation, dans les fichiers de configuration et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

### Composants

<table class="simple-table"><colgroup><col style="width: 31%;"><col style="width: 41%;"><col style="width: 26%;"></colgroup><thead><tr class="header"><th><p>Composant</p><p>Pour plus d’informations sur les services installés avec RMT, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-services.htm" class="xref">Services Resource Monitoring Tool (RMT)</a>.</p></th><th><p>Emplacement du fichier journal</p><p><code style="font-weight: normal;">/var/opt/tableau/tabrmt/master/logs</code></p></th><th>Description</th></tr></thead><tbody><tr class="odd"><td>Gestionnaire de processus en arrière-plan</td><td><code>background\YYYYMMDD-pts.log</code></td><td>Protocoles générés par le gestionnaire de processus en arrière-plan général.</td></tr><tr class="even"><td>Directeur</td><td><code>director\YYYYMMDD-pts.log</code></td><td>Fichiers journaux générés par le gestionnaire de processus en arrière-plan directeur.</td></tr><tr class="odd"><td>Hôte</td><td><code>host\YYYYMMDD.log</code></td><td>Fichiers journaux générés par l’hôte.</td></tr><tr class="even"><td>Serveur Web</td><td><code>web\YYYYMMDD-pts.log</code></td><td>Fichiers journaux générés par le serveur Web.</td></tr><tr class="even"><td>RabbitMQ (Message Broker)</td><td><code>rabbitmq/*.log</code></td><td>Journaux générés par RabbbitMQ</td></tr><tr class="even"><td>PostgreSQL (référentiel de données local)</td><td><code>pgsql/*.log and *.csv</code></td><td>Journaux générés par la base de données PostgreSQL locale.</td></tr></tbody></table>

### Journaux de sécurité

La journalisation de sécurité a été ajoutée avec la version 2025.3.4. Vous ne verrez pas ces journaux ou dossiers si vous exécutez une plus ancienne version RMT.

Pour plus de détails sur les journaux de sécurité, consultez [Tableau Resource Monitoring Tool Fichiers journaux de sécurité](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-logs-security.htm)

Pour un dépannage avancé, la journalisation détaillée peut également être activée pour d’autres d’activités internes. Ces fichiers journaux d’activité sont stockés dans le stockage de fichiers journaux du composant associé.

| Activité | Emplacement du fichier journal | Description |
| --- | --- | --- |
| Base de données | `logs\*\YYYYMMDD-ef.log` | Fichiers journaux des requêtes internes de la base de données. Par défaut, seules les erreurs sont écrites dans ce fichier journal. Activez-le en modifiant `db.logLevel` en `Debug` ou supérieur. |
| File d’attente des messages | `logs\*\YYYYMMDD-mq.log` | Fichiers journaux de la communication interne de file d’attente des messages. Par défaut, ce fichier journal n’est pas généré. Activez-le en modifiant `mq.logLevel` en `Debug` ou supérieur. |

## Configuration du niveau de journalisation

Vous pouvez ajuster les niveaux de journalisation de Resource Monitoring Tool comme suit :

- Interface Web de Resource Monitoring Tool : dans le menu Administration, accédez à Configuration et sélectionnez l’onglet Avancé. Vous pouvez définir les niveaux de journalisation et également spécifier si vous souhaitez inclure les requêtes de base de données et les communications de file d’attente de messages.
    
    Niveaux de journalisation que vous pouvez définir à l’aide de l’interface Web :
    
    | Niveau |
    | --- |
    | Par défaut : comprend les niveaux d’information, d’avertissement, d’erreur et critique |
    | Détaillé : comprend les niveaux Information, Avertissement, Erreur, Critique (tout par défaut) et Débogage |
- Paramètres dans les fichiers `config.json`. Les niveaux de journalisation sont configurés indépendamment pour chaque composant. Les chemins des fichiers de configuration par défaut sont indiqués ci-dessous. Ils peuvent varier en fonction de votre dossier d’installation.
    
    <table class="simple-table"><colgroup><col style="width: 38%;"><col style="width: 61%;"></colgroup><thead><tr class="header"><th>Installation</th><th>Emplacement par défaut</th></tr></thead><tbody><tr class="odd"><td><span class="mc-variable Variables.PT_server_long variable">Tableau Resource Monitoring Tool</span></td><td><li><code>/var/opt/tableau/tabrmt/master/config.json</code></li></td></tr><tr class="even"><td>Agent <span class="mc-variable Variables.PT_server_long variable">Tableau Resource Monitoring Tool</span></td><td><p><code>/var/opt/tableau/tabrmt/agent/config.json</code></p></td></tr></tbody></table>
    
    Niveaux de journalisation configurables à l’aide du fichier de configuration :
    
    | Niveau |
    | --- |
    | Trace |
    | Débogage |
    | Information |
    | Avertissement |
    | Erreur |
    | Critique |
    | Aucun |
    
    Vous trouverez ci-dessous un aperçu démontrant quelques paramètres par défaut du niveau de journalisation :
    
    ```
    {  
      "db":  {  
        "logLevel":  "Error"  
      },  
      "mq":  {  
        "logLevel":  "Warning"  
      },  
      "server":  {  
        "background":  {  
          "logLevel":  "Information"  
        },  
        "director":  {  
          "logLevel":  "Information"  
        },  
        "web":  {  
          "logLevel":  "Information"  
        }  
      }  
    }
    ```

### Envoi de fichiers journaux au service client de Tableau

Si vous communiquez avec l’assistance Tableau et qu’ils vous demandent d’envoyer des fichiers journaux, compressez les fichiers avant de les envoyer.

1. Connectez-vous au Serveur RMT et à chaque serveur sur lequel l’Agent Resource Monitoring Tool est installé.
2. Ouvrez une invite de commande et exécutez : `rmtadmin ziplogs <output file path>` pour créer une archive ZIP des fichiers journaux.
    
    Pour plus d’informations sur l’envoi des fichiers journaux à Tableau, consultez la [Base de connaissances de Tableau](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=fr-ca).

**Remarque :** les fichiers journaux d’installation se trouvent dans `/var/tmp/`.

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement**.

## Autres articles de cette section