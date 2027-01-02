---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cd82fabd5d31ea71fa3fcca39f79e5eb4ff86495ee6ba29616d45155ddc2a5e
title: Modifier les paramètres du client Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_sync_change_computer_site.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e29d65a9cb0cc7c966eb4e8d833c0d8b45c006a83ea9b7ad90a54c609917376d
description: Change Tableau Bridge client settings using the configuration file.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Modifier les paramètres du client Bridge

L’administrateur de site peut modifier plusieurs paramètres du client Bridge afin de changer le mode d’exécution du client.

## Exigences du client Windows

Pour les clients Windows, l’emplacement par défaut du fichier de configuration est `C:\Users\jdupont\Documents\My Tableau Bridge Repository\Configuration\TabBridgeClientConfiguration.txt`. Vous devez redémarrer le client pour que les modifications apportées au fichier de configuration prennent effet.

## Bridge pour conteneurs Linux

Le fichier `TabBridgeClientConfiguration.txt` est généré avec des configurations par défaut la première fois que vous exécutez le client Bridge.

Pour apporter des modifications au fichier de configuration, modifiez le fichier `TabBridgeClientConfiguration.txt` et créez un nouveau conteneur Docker avec la nouvelle version du fichier. Pour en savoir plus sur la création et la mise à jour d’un conteneur, consultez [Containerize an application](https://docs.docker.com/get-started/02_our_app/).

## Anciennes programmations Bridge

Dans certains cas, un propriétaire de source de données peut être chargé de certaines des tâches décrites dans cette rubrique s’il gère son propre client pour exécuter les anciennes programmations Bridge.

## Paramètres du client Bridge

### serviceConnectionSettings

Configuration : `serviceConnectionSettings`

Options :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>serviceUrl</code></td><td>URL du site Tableau.<p><i>Non configurable</i>.</p></td></tr><tr><td><code>proxyServer</code></td><td>Serveur proxy et port.<p><i>Configurable</i></p></td></tr></tbody></table>

#### Exemple

Vous devez redémarrer le client pour que les modifications apportées au fichier de configuration prennent effet.

```
"serviceConnectionSettings" : {
	"serviceUrl" : "https://online.tableau.com",
	"proxyServer" : {
	"serverName" : "http://localhost",
	"serverPort" : 8888
	}
```

### connexion

Configuration : `connection`

Options :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>connectTimeout</code></td><td>Le temps d’attente du client Bridge lors de la tentative de connexion à Tableau Cloud.<p>Valeur par défaut&nbsp;: 1&nbsp;minute</p><p><i>Configurable.</i></p></td></tr><tr><td><code>operationTimeout</code></td><td>Le temps d’attente du client Bridge pour chaque appel d’API de serveur (tel que VizPortal) lorsqu’une connexion a été établie à Tableau Cloud.<p>Valeur par défaut&nbsp;: 15&nbsp;minutes</p><p><i>Configurable</i>.</p></td></tr><tr><td><code>maxAttemptsToRedirectHttpRequests</code></td><td>Un appel d’API vers un serveur peut être redirigé de POD vers POD. Ce nombre spécifie le nombre maximum de redirections par appel d’API du serveur. Valeur par défaut&nbsp;: 20<p><i>Configurable</i>.</p></td></tr></tbody></table>

#### Exemple

```
"connection" : {
	"connectTimeout" : "00:01:00",
	"operationTimeout" : "00:15:00",
	"maxAttemptsToRedirectHttpRequests" : 20
	}
```

### dataSourceRefreshSettings

Configuration : `dataSourceRefreshSettings`

Options :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>shutdownTimeoutInSeconds</code></td><td><i>Non configurable</i>.</td></tr><tr><td><code>downloadDataSourcesInterval</code></td><td>Intervalle de temps pour le téléchargement temporaire des noms des sources de données en direct et des sources de données de l’extrait qui sont attribuées au client pour les anciennes programmations Bridge.<p>Valeur par défaut&nbsp;: 30&nbsp;minutes.<br></p><p><i>Configurable</i>.<br></p></td></tr><tr><td><code>checkRefreshDataSourcesInterval</code></td><td>Intervalle de temps nécessaire au client Bridge pour vérifier les sources de données qui lui sont attribuées afin de déterminer si une actualisation est nécessaire pour les anciennes programmations Bridge.<p>Valeur par défaut&nbsp;: 5&nbsp;secondes</p><p><i>Configurable</i>.</p></td></tr><tr><td><code>extractRefreshTimeout</code></td><td>Établit un délai pour les actualisations effectuées par le client. Cette limite est la durée maximum autorisée pour l’exécution de l’actualisation d’un seul extrait avant qu’elle soit annulée par le client. Si une actualisation d’extrait est annulée suite à une expiration de délai, vous verrez s’afficher un message dans le client et une alerte courriel sera envoyée au propriétaire de la source de données.<p>Valeur par défaut&nbsp;: 24&nbsp;heures.</p><p>Pour les connexions virtuelles, le délai d’expiration par défaut de l’actualisation d’extrait est de 2&nbsp;heures et est contrôlé par Tableau Cloud. Le délai d’expiration ne peut pas être contrôlé par le client Bridge.</p><p><i>Configurable</i>.</p></td></tr><tr><td><code>maxRemoteJobConcurrency</code></td><td>Spécifie le nombre maximum de tâches simultanées d’actualisation à distance (extraits de PDS) autorisées pour un même client.<p>Valeur par défaut&nbsp;: 10</p><p>Minimum&nbsp;: 1</p><p>Maximum&nbsp;: 90</p><p><i>Configurable</i>.</p><p>Pour appliquer ce paramètre&nbsp;:</p><ol><li value="1"><p>Dissociez le client.</p></li><li value="2"><p>Reconnectez le client et connectez-vous.</p></li><li value="3"><p>Assignez le client à un pool nommé.</p></li></ol><p><b>Remarque&nbsp;:</b> Pour les utilisateurs Windows, si l’application affiche un message d’erreur erroné nécessitant une autre action après la modification de ce paramètre, effacez manuellement les identifiants Bridge du Stockage sécurisé Windows.</p></td></tr><tr><td><code>JSONLogForExtractRefresh</code></td><td>Lorsqu’il est défini sur true, le client génère un fichier journal supplémentaire au format JSON. Le fichier journal capture les métriques des actualisations d’extraits, tant pour les anciennes programmations Bridge que distantes, avec une ligne par extrait.<p>Le format du fichier journal JSON est lisible par <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> et peut être utilisé comme source de données pour créer des visualisations en direct. Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/pro/desktop/fr-ca/examples_json.htm">Fichier JSON</a>.</p><p>Voici un exemple de fichier journal&nbsp;: <code>
							ExtractRefreshMetrics_&lt;timestamp&gt;.json</code><br>La modification de la valeur de cette option de configuration nécessite un redémarrage du client Bridge.</p><p>Les options de configuration <code>loggerSettings </code>s’appliquent au fichier journal JSON.</p><p>Valeur par défaut&nbsp;: false</p><p><i>Configurable</i>.</p></td></tr><tr><td><code>dataSources</code></td><td>S’applique aux tâches d’actualisation des anciennes programmations Bridge. Non modifiable par l’utilisateur.<br>Fournit une liste des emplacements de fichiers locaux mappés pour les sources de données basées sur des fichiers.<p><i>Non configurable</i></p></td></tr></tbody></table>

#### Exemple

Pour contrôler l’utilisation abusive des extraits ou des actualisations, vous pouvez appliquer une limite de temps à l’aide de `extractRefreshTimeout`, également appelée limite de délai d’expiration, pour les actualisations effectuées par un client. Cette limite est la durée maximum autorisée pour l’exécution de l’actualisation d’un seul extrait avant qu’elle soit annulée par le client.

**Remarque** : Pour les extraits de connexions virtuelles, la valeur par défaut du délai d’expiration `extractRefreshTimeout` est de 2 heures et ne peut pas être contrôlé par le client Bridge. Comme alternative, vous pouvez modifier la connexion virtuelle pour qu’elle s’actualise dans la fenêtre par défaut de 2 heures ou basculer vers une source de données publiée.

Par défaut, la limite de délai d’expiration pour un client est définie sur 24 heures. Vous pouvez modifier la limite de délai d’expiration pour un client via le fichier de configuration de Bridge. Si une actualisation d’extrait est annulée suite à une expiration de délai, vous verrez s’afficher un message dans le client et une alerte courriel sera envoyée au propriétaire de la source de données.

Vous devez redémarrer le client pour que les modifications apportées au fichier de configuration prennent effet.

```
"dataSourceRefreshSettings" : {
	"shutdownTimeoutInSeconds" : "00:00:30",
	"downloadDataSourcesInterval" : "00:30:00",
	"checkRefreshDataSourcesInterval" : "00:00:05",
	"extractRefreshTimeout" : "24:00:00",
	"maxRemoteJobConcurrency" : 10,
	"JSONLogForExtractRefresh" : false,
	"dataSources" : [
	]
}
```

### loggerSettings

Configuration : `loggerSettings`

Options :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>maxLogFileSizeInMB</code></td><td>Taille maximale des fichiers journaux en Mo. Lorsqu’un fichier journal dépasse cette limite de taille, un nouveau fichier journal est créé.<p>Valeur par défaut&nbsp;: 25&nbsp;Mo.</p><p><i>Configurable</i>.</p></td></tr><tr><td><code>maxBackupLogFileCount</code></td><td>Nombre maximal de fichiers journaux Bridge autorisés. Lorsque le nombre de fichiers journaux dépasse la limite, le fichier journal le plus ancien est supprimé.<p>La valeur par défaut est 40.<br></p><p><i>Configurable</i>.<br></p></td></tr><tr><td><code>remoteRequestLogFileLifeSpan</code></td><td>Pour chaque tâche d’actualisation Bridge envoyée au client, un nouvel ensemble de fichiers journaux est créé&nbsp;:<p><code>tabbridgeclijob_&lt;process_id, and if the data source is JDBC-based: fjprotocolserver_&lt;process_id&gt;, and stdout_jprotocolserver_&lt;process_id&gt;</code>.</p><p>Par défaut, la durée maximale pendant laquelle les fichiers journaux restent dans le dossier Fichiers journaux avant d’être supprimés est de 8&nbsp;heures si le nombre de fichiers journaux dépasse <code>maxBackupLogFileCount</code>. Sinon, ces fichiers journaux restent tant que le nombre de fichiers journaux est inférieur ou égal à <code>maxBackupLogFileCount</code>.</p><p><code>&lt;process_id&gt;</code>représente l’identifiant de processus Windows.</p><p>Valeur par défaut&nbsp;: 8&nbsp;heures</p><p><i>Configurable</i>.</p></td></tr></tbody></table>

#### Exemple

Le client crée des fichiers journaux d’activités dans le cadre de son fonctionnement normal. Vous pouvez utiliser ces fichiers journaux pour surveiller les actualisations, résoudre des problèmes de Bridge ou si l’équipe d’assistance Tableau vous demande des fichiers journaux afin de vous aider à résoudre un problème.

Vous pouvez utiliser le fichier TabBridgeClientConfiguration.txt pour gérer la taille des fichiers journaux Bridge ou augmenter la durée de conservation des fichiers journaux avant leur suppression.

Remarque : Les fichiers journaux nommés tabprotosrv\* diffèrent des autres fichiers journaux Bridge. La taille maximale est de 1 Mo et le nombre maximum de fichiers journaux autorisés est de 8 192. Ces valeurs ne sont pas non plus configurables.

```
"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
	"maxBackupLogFileCount" : 40,
	"remoteRequestLogFileLifeSpan" : "00:00:00"
}
```

### dataSyncRestartInterval

Configuration : `dataSyncRestartInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Définit l’intervalle de redémarrage de la synchronisation des données.</p><p><i>Configurable</i>.</p></td></tr></tbody></table>

### internetConnectionMonitorInterval

Configuration : `internetConnectionMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Intervalle pendant lequel Bridge teste les connexions Internet à l’aide de commandes Ping pour déterminer si une connexion valide a été établie.</p><p>Valeur par défaut&nbsp;: 30&nbsp;secondes</p><p><i>Configurable</i>.</p></td></tr></tbody></table>

### secureStorageMonitorInterval

Configuration : `secureStorageMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Intervalle pendant lequel Bridge détermine le stockage sécurisé.<p><i>Non configurable</i>.</p></td></tr></tbody></table>

#### cleanUpTempDirOnStartUp

Configuration : `cleanUpTempDirOnStartUp`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Détermine s’il faut supprimer les fichiers temporaires au démarrage du client Bridge.</p><p>Valeur par défaut&nbsp;: true</p><p><i>Configurable</i>.</p></td></tr></tbody></table>

#### JSONLogForLiveQuery

Configuration : `JSONLogForLiveQuery`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Lorsqu’il est défini sur true, le client génère un fichier journal supplémentaire au format JSON. Le fichier journal capture les métriques de la demande de requête en direct, avec une ligne par extrait<p>Le format du fichier journal JSON est lisible par <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> et peut être utilisé comme source de données pour créer des visualisations en direct. Pour plus d’informations, consultez la section Fichier JSON.</p><p>La modification de la valeur de cette option de configuration nécessite un redémarrage du client Bridge.</p><p>Valeur par défaut&nbsp;: true</p><p><i>Configurable</i>.</p></td></tr></tbody></table>

#### Exemple

```
"dataSyncRestartInterval" : "24:00:00",
"internetConnectionMonitorInterval" : "00:00:30",
"secureStorageMonitorInterval" : "00:00:30",
"cleanUpTempDirOnStartUp" : true,,
"JSONLogForLiveQuery" : true
}
```

## Fichier de configuration par défaut

Pour copier le fichier de configuration par défaut, cliquez sur l’icône **Copier dans le presse-papier** située dans le coin supérieur droit.

```
{
	"serviceConnectionSettings" : {
		"serviceUrl" : "https://online.tableau.com/",
		"connection" : {
			"connectTimeout" : "00:01:00",
			"operationTimeout" : "00:15:00",
			"maxAttemptsToRedirectHttpRequests" : 20
		},
	},
	"dataSourceRefreshSettings" : {
		"shutdownTimeoutInSeconds" : "00:00:30",
		"downloadDataSourcesInterval" : "00:30:00",
		"checkRefreshDataSourcesInterval" : "00:00:05",
		"extractRefreshTimeout" : "24:00:00",
		"maxRemoteJobConcurrency" : 10,
		"JSONLogForExtractRefresh" : false,
		"dataSources" : [
		]
	},
	"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
		"maxBackupLogFileCount" : 40,
		"remoteRequestLogFileLifeSpan" : "08:00:00"
	},
	"dataSyncRestartInterval" : "24:00:00",
	"internetConnectionMonitorInterval" : "00:00:30",
	"secureStorageMonitorInterval" : "00:00:30",
	"cleanUpTempDirOnStartUp" : true,
	"JSONLogForLiveQuery" : true
}
```

## Autres articles de cette section