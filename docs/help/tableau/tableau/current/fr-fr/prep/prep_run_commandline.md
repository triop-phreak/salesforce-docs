---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06655c2e1338ea22f5f75c143a3b6adf08d5577860085ed05fdfb63c167ad151
title: Actualiser les fichiers de sortie du flux depuis la ligne de commande
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_run_commandline.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_run_commandline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 690059d93a501411fc67a8076121ec92ab1a73ab3425cc797bda5be59b155f4d
description: Refresh flow output files from the command line in Tableau Prep Builder.
---
[Passer au contenu principal](#main-content)

# Actualiser les fichiers de sortie du flux depuis la ligne de commande

_Pris en charge dans Tableau Prep Builder uniquement._

Vous pouvez exécuter votre flux depuis la ligne de commande pour actualiser votre sortie de flux au lieu d’exécuter le flux depuis Tableau Prep Builder. Vous pouvez exécuter un flux à la fois à l’aide de cette méthode. Cette option est disponible à la fois sur les ordinateurs Windows et Mac sur lesquels Tableau Prep Builder est installé.

Pour une liste de toutes les options de ligne de commande prises en charge dans Tableau Prep, consultez [Référence de ligne de commande de Tableau Prep](https://help.tableau.com/current/prep/fr-fr/prep_command_line_reference.htm).

**Remarque** : si vous utilisez la gestion des licences basée sur la connexion (LBLM), assurez-vous d’ouvrir régulièrement Tableau Prep et de vous connecter à l’environnement Tableau Server ou au site Tableau Cloud que vous avez utilisé pour l’activation. Sinon, le bail peut expirer, provoquant l’échec des flux exécutés via la ligne de commande. Vous pouvez également contacter votre administrateur pour modifier la durée de votre bail sur la durée maximale. Pour plus d’informations, consultez [Gestion des licences basée sur la connexion](https://help.tableau.com/current/server/fr-fr/license_lblm.htm).

**Limitations du connecteur :**

- **Connecteurs JDBC ou ODBC** : les flux qui incluent ces connecteurs peuvent être exécutés depuis la ligne de commande à compter de la version 2019.2.3.
- **Connecteurs cloud** : les flux qui incluent des connecteurs cloud, tels que Google BigQuery, ne peuvent pas être exécutés depuis la ligne de commande. Au lieu de cela, exécutez le flux manuellement ou exécutez le flux de manière programmée dans Tableau Server ou Tableau Cloud à l’aide de Tableau Prep Conductor. Pour plus d’informations, consultez [Actualiser les données de flux](https://help.tableau.com/current/prep/fr-fr/prep_conductor_overview.htm).
- **Authentification SSO** : l’exécution de flux à partir de la ligne de commande n’est pas prise en charge si vous utilisez l’authentification SSO. Vous pouvez exécuter les flux depuis Tableau Prep Builder à la place.
- **Authentification multifacteur** : l’interface en ligne de commande (CLI) de Tableau Prep ne prend pas en charge Tableau avec l’authentification multifacteur (MFA). Pour plus d’informations, consultez [Impossible de publier le flux Tableau Prep à l’aide de la ligne de commande après avoir activé l’authentification multifacteur dans Tableau Cloud](https://help.salesforce.com/s/articleView?id=001534203&type=1) dans la Base de connaissances de Tableau.

Pour les ordinateurs Windows, vous pouvez également programmer ce processus à l’aide du Planificateur de tâches Windows. Pour plus d’informations, consultez [Planificateur de tâches](https://docs.microsoft.com/fr-fr/windows/desktop/taskschd/task-scheduler-start-page) dans l’aide en ligne de Microsoft.

Lorsque vous exécutez des flux depuis la ligne de commande, Tableau Prep Builder actualise toutes les sorties du flux à l’aide des paramètres des étapes de sortie spécifiées dans Tableau Prep Builder. Pour savoir comment spécifier vos emplacements de sortie, consultez [Créer des fichiers d’extrait de données et des sources de données publiées](https://help.tableau.com/current/prep/fr-fr/prep_save_share.htm#Extract). Pour plus d’informations sur la configuration de vos options d’écriture (version 2020.2.1 et versions ultérieures), consultez [Configurer les options d’écriture](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm#flow-writeoptions).

## Avant d’exécuter le flux

Pour exécuter le flux depuis la ligne de commande, vous aurez besoin de privilèges d’administrateur sur l’ordinateur où vous exécutez le flux et vous aurez besoin des informations suivantes :

- Chemin d’accès sur lequel Tableau Prep Builder est installé.
- En cas de connexion à des bases de données et de publication de fichiers de sortie sur un serveur ou une base de données (version 2020.3.1 et versions ultérieures), créez un fichier d’identifiants .json qui inclut toutes les informations d’identification nécessaires.
- Chemin d’accès hébergeant le fichier de flux Tableau (.tfl).

### Exigences du fichier d’identifiants .json

**Remarque :** les fichiers d’identifiants .json ne sont pas requis si le flux se connecte et envoie la sortie à des fichiers locaux, à des fichiers stockés sur un partage réseau ou à des fichiers de données entrantes utilisant l’authentification Windows (SSPI). Pour plus d’informations sur l’authentification Windows, consultez [Modèle SSPI](https://docs.microsoft.com/fr-fr/windows/desktop/SecAuthN/sspi-model) dans l’aide en ligne de Microsoft.

Tableau Prep Builder utilise les informations du fichier de flux et du fichier .json d’identifiants pour exécuter le flux dans le cas de connexions distantes. Par exemple, le nom de la base de données pour vos connexions à distance et le nom du projet pour vos fichiers de sortie proviennent du flux, et le nom du serveur et les identifiants de connexion proviennent du fichier d’identifiants .json.

- Si vous comptez réutiliser le fichier, placez-le dans un dossier où il ne sera pas écrasé par le processus d’installation de Tableau Prep Builder.
- Si vous exécutez un flux qui inclut l’un des éléments suivants, vous devez inclure un fichier .json qui comprend les informations d’identification requises pour vous connecter.
    - Connectez-vous à des fichiers de base de données ou des sources de données publiées.
    - La sortie est publiée sur un serveur ou sur une base de données ( depuis la version 2020.3.1).
    - Le flux inclut des étapes de script pour Rserve ou TabPy. Le fichier .json doit inclure les informations d’identification requises pour se connecter à ces services. Pour plus d’informations, consultez les exigences du tableau pour votre version ci-dessous.
- Les informations d’identification spécifiées dans votre flux et celles incluses dans votre fichier .json doivent correspondre, sinon le flux ne s’exécutera pas.
- Lorsque vous exécutez le processus, le nom d’hôte, le port et le nom d’utilisateur sont utilisés pour trouver la connexion correspondante dans le fichier de flux Tableau (.tfl) et mis à jour avant l’exécution du processus. L’ID de port et l’ID de site sont facultatifs si vos connexions ne requièrent pas ces informations.
- Si vous vous connectez à une source de données publiée, incluez les valeurs hostname, contentUrl et port (80 pour http et 443 pour https) dans les connexions d’entrée. Le nom d’hôte est nécessaire pour trouver la connexion correspondante dans le fichier de flux Tableau (. tfl). Quant à contentUrl et au port, ils servent à établir la connexion au serveur.
- Si vous vous connectez à Tableau Cloud, incluez le port (80 ou 443) dans les connexions d’entrée pour le pod auquel vous vous connectez. Dans l’URl de connexion au serveur, assurez-vous d’inclure le préfixe de pod correspondant avec online.tableau.com. Pour plus d’informations sur Tableau Cloud, consultez [Connexions Tableau Bridge à Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#tableau-bridge-connections-to-tableau-online) dans l’aide en ligne de Tableau Cloud.
- (version 2021.4.1 et versions ultérieure) Si vous incluez des paramètres dans votre flux, vous pouvez créer et inclure un fichier .json de remplacement des paramètres dans la ligne de commande pour modifier les valeurs des paramètres à partir des valeurs par défaut actuelles. Pour plus d’informations, consultez [Exécuter des flux qui incluent des valeurs de paramètre](#flow_parameters).

Selon votre version de Tableau Prep Builder, vos informations d’identification peuvent être mises en forme différemment. Cliquez sur l’onglet ci-dessous pour afficher le format des informations d’identification pour votre version de Tableau Prep Builder.

Selon vos connexions, incluez vos informations d’identification de serveur ou de base de données, ou les deux. Lorsque votre flux se connecte et envoie les sorties au même serveur ou à la même base de donnée, vous n’avez qu’à inclure un seul bloc dans le fichier .json. Si vous vous connectez à un serveur ou à une base de données qui utilise des informations d’identification différentes, utilisez un tableau délimité par virgule.

<table class="simple-table"><colgroup><col style="width: 264px;"><col><col></colgroup><tbody><tr><th>Connexions serveur</th><th>Connexions de base de données</th><th>Connexions Rserver ou Tableau Python</th></tr><tr><td><p>Nom du bloc de connexion&nbsp;: «&nbsp;tableauServerConnections&nbsp;»</p><p>Incluez les données suivantes dans le tableau&nbsp;:</p><ul><li>serverUrl (nom du serveur) Pour Tableau Cloud, incluez le préfixe de pod correspondant avec online.tableau.com. Par exemple&nbsp;: "https://10az.online.tableau.com"</li><li>contentUrl (ID de site. Apparaît après /site/ dans l’URL de Tableau Server ou Tableau Cloud. par exemple «&nbsp;https://my.server/#/site/mysite&nbsp;»&nbsp;: <code>"contentUrl": "mysite"</code>.)</li><li>port (ID de port)</li><li>username</li><li>password</li></ul></td><td><p>Nom du bloc de connexion&nbsp;: «&nbsp;databaseConnections&nbsp;»</p><p>Incluez les données suivantes dans le tableau&nbsp;:</p><ul><li>nom d’hôte (nom du serveur)</li><li>port (ID de port)</li><li>username</li><li>password</li></ul></td><td><p>N’incluez ce tableau que si votre flux inclut des étapes de script pour R ou TabPy.</p><p>Nom du bloc de connexion&nbsp;: «&nbsp;extensions&nbsp;»</p><p>Incluez les données suivantes dans le tableau&nbsp;:</p><ul><li>extensionName&nbsp;: spécifiez <code>"rSupport"</code> ou <code>"pythonSupport"</code></li><li>régulier&nbsp;: incluez «&nbsp;nost&nbsp;» et «&nbsp;port ». Vous pouvez également inclure «&nbsp;username&nbsp;» ou «&nbsp;sslCertificate&nbsp;» (contenu de votre fichier public .pem codé comme chaîne base64) le cas échéant.</li><li>sensible&nbsp;: incluez «&nbsp;password&nbsp;» si vous en utilisez un. Sinon, incluez un tableau vierge.</li></ul></td></tr></tbody></table>

**Remarque**: ContentUrl est toujours requis dans le fichier .json pour les connexions au serveur. Si vous vous connectez à un site par défaut, par exemple « https://my.server/#/site/ », définissez ContentUrl sur une valeur vide, par exemple `"contentUrl": ""`

### Exécuter des flux qui incluent des valeurs de paramètre

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.4.1._

Pour exécuter, depuis la ligne de commande, des flux qui incluent des valeurs de paramètre, vous pouvez créer un fichier .json de remplacement de paramètres qui inclut les valeurs de paramètre que vous souhaitez utiliser. Ces valeurs remplacent les valeurs actuelles (par défaut) définies pour les paramètres.

Il s’agit d’un fichier distinct de votre fichier credentials.json. Il inclut les noms et les valeurs de vos paramètres.

**Remarque** : depuis la version 2022.1.1, les valeurs des paramètres n’ont plus besoin d’être placées entre guillemets. Dans les versions précédentes, tous les noms et valeurs de paramètre devaient inclure des guillemets.

**Exemple** :

{
    "Parameter 1": Value 1,
    "Number Parameter": 40,
    "Boolean Parameter": True
}				

Lorsque vous exécutez le flux, incluez -p --parameters et le nom de votre fichier dans la ligne de commande.

**Exemples :**

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json
```

### Exemples

Cette section présente différents exemples de fichiers d’identifiants que vous pouvez créer en respectant les exigences relatives au fichier d’identifiants .json.

#### Connexion à une connexion serveur

Cet exemple montre un fichier d’identifiants .json qui se connecte et envoie les sorties à une connexion serveur utilisant les mêmes informations d’identification :

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
 \]
}				

#### Connexion à une connexion serveur et sortie sur une connexion de base de données

Cet exemple montre un fichier d’identifiants .json qui se connecte à une connexion serveur et envoie les sorties à une connexion de base de données :

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
\],
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port":"5439",
    "username":"jsmith",
    "password":"p@s$w0rd!"
   }
 \]
}

#### Le flux inclut les connexions de script Rserve et TabPy et envoie une sortie vers une connexion de base de données

Cet exemple montre un fichier d’identifiants .json qui inclut Rserve et des identifiants Tabpy et envoie les sorties vers une connexion de base de données :

{
 "extensions": \[
    {
	  "extensionName": "rSupport",
	  "regular": {
		"host": "localhost",
		"port": "9000",
		"username": "jsmith"
	},
	"sensitive": {	
	  "password": "pwd"	
	}
   },
   {
	"extensionName": "pythonSupport",
	"regular": {
	  "host": "localhost",
	  "port": "9000"
	},
	"sensitive": {
	}
   }
 \],										
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port": "5439",
    "username": "jsmith",
    "password": "p@s$w0rd!"
   },
   {
    "hostname":"mysql.mydb.tsi.lan",
    "port": "3306",
    "username": "jsmith",
    "password": "mspa$$w0rd"
   }
 \]
}			

#### Connexion et envoi de sorties à différentes connexions de base de données

Cet exemple montre un fichier d’identifiants .json qui se connecte et envoie les sorties à différentes connexions de base de données :

{
 "databaseConnections":\[
{
  "hostname":"example123.redshift.amazonaws.com",
  "port": "5439",
  "username": "jsmith",
  "password": "p@s$w0rd!"
 },
 {
   "hostname":"mysql.mydb.tsi.lan",
   "port": "3306",
   "username": "jsmith",
   "password": "mspa$$w0rd"
  }
 \]
}			

Entrez un tableau pour vos connexions d’entrée et de sortie.

**Remarque** : si vous utilisez Tableau Prep Builder version 2018.2.2 à 2018.3.1, incluez toujours les lignes « inputConnections » et « outputConnections » même si le flux ne dispose pas de connexions distantes pour les données entrantes ou sortantes. Laissez simplement ces lignes vides. Si vous utilisez Tableau Prep Builder version 2018.3.2 et versions ultérieures, vous n’avez pas besoin d’inclure les tableaux vides.

<table class="simple-table"><colgroup><col style="width: 260px;"><col><col></colgroup><tbody><tr><th>Connexions aux données entrantes</th><th>Connexions de sortie</th><th>Connexions Rserver ou Tableau Python</th></tr><tr><td><ul><li>nom d’hôte (nom du serveur)</li><li>contentUrl (toujours requis pour les sources de données publiées. Voir <span class="uicontrol">Connexions de sortie</span> pour la description.)</li><li>port (ID de port)</li><li>username</li><li>password</li></ul></td><td><ul><li>serverUrl</li><li>contentUrl (ID de site. Apparaît après /site/ dans l’URL de Tableau Server ou Tableau Cloud. par exemple «&nbsp;https://my.server/#/site/mysite&nbsp;»&nbsp;: <code>"contentUrl": "mysite"</code>.)</li><li>username</li><li>password</li></ul></td><td><p>N’incluez ce tableau que si votre flux inclut des étapes de script pour R ou TabPy qui nécessitent un mot de passe.</p><ul><li>extensionName&nbsp;: spécifiez <code>"rSupport"</code> ou <code>"pythonSupport"</code></li><li>informations d’identification&nbsp;: incluez le mot de passe.</li></ul></td></tr></tbody></table>

### Exemples

Cette section présente deux exemples différents de fichiers d’identifiants que vous pouvez créer à l’aide des exigences relatives au fichier d’identifiants .json.

#### Connexion à une source de données publiée

Cet exemple montre un fichier d’identifiants .json qui se connecte à une source de données publiée et envoie des données à un serveur incluant un ID de site

**Remarque** : si le paramètre inputConnection ou outputConnection utilise le site par défaut, par exemple « https://my.server/#/site/ », définissez ContentUrl sur une valeur vide. Par exemple `"contentUrl": ""`

{ 
  "inputConnections":\[
    {
     "hostname":"https://my.server",
     "contentUrl": "mysite",
     "port":443,								
     "username": "jsmith",
     "password": "passw0rd$"
    }
 \],
  "outputConnections":\[
    {
     "serverUrl":"https://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    }
 \]
}

#### Connexion à deux bases de données

Cet exemple montre un fichier d’identifiants .json qui se connecte à MySQL et Oracle et envoie des données à un serveur incluant un ID de site.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  },
    {
     "hostname":"Oracle.example.lan",
     "port":5678,
     "username": "jsmith",				
     "password": "passw0rd" 
  }
\], 
  "outputConnections":\[
    {
     "serverUrl":"http://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    } 
  \]
}

#### Le flux inclut des étapes de script pour Rserve et TabPy et se connecte à une base de données

Cet exemple montre un fichier d’informations d’identification .json qui inclut le mot de passe des services Rserve et TabPy et se connecte à MySQL.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  }
\], 
  "extensions":\[
    {
     "extensionName":"rSupport",
     "credentials":{
     "password":"pwd",
    }
  },
   {
	"extensionName" : "pythonSupport",
	"credentials": {
	"password": "pwd"
	}
   } 
  \]
}

### Conseils pour la création de votre fichier d’identifiants

Pour éviter des erreurs lors de l’exécution du flux, assurez-vous que votre fichier d’identifiants suit ces recommandations :

- Si vous utilisez Tableau Prep Builder version 2018.2.2 à 2018.3.1, incluez toujours les lignes « inputConnections » et « outputConnections » même si le flux ne dispose pas de connexions distantes pour les données entrantes ou sortantes. Laissez simplement ces lignes vides.
    
    Si vous utilisez Tableau Prep Builder version 2018.3.2 et versions ultérieures, vous n’avez pas besoin d’inclure la ligne vide.
    
    - Pas de connexion distante aux données entrantes ? Incluez cette syntaxe en haut du fichier .json
        
        {
         "inputConnections":\[
          \],
    - Pas de connexion distante aux données sortantes ? Incluez cette syntaxe en bas du fichier .json
    
    "outputConnections":\[
      \]
    }
- L’ID de port pour votre connexion d’entrée ou le port n’est pas spécifié dans le nom du serveur.
    
    S’il n’y a pas d’ID de port pour votre connexion, n’incluez pas la référence `"port":xxxx,` dans le fichier .json, pas même `"port": ""`. Si l’ID de port est inclus dans le nom du serveur, incluez l’ID de port dans le nom d’hôte. Par exemple `"hostname": "mssql.example.lan,1234"`
- Lorsque vous référencez `"serverUrl":`, n’incluez pas un signe « / » à la fin de l’adresse. Par exemple, utilisez `"serverUrl": "http://server"`, et non `"serverUrl": "http://server/"`.
- Si vous avez plusieurs connexions à des données entrantes ou sortantes, incluez les identifiants pour chacun dans le fichier.
- Si vous vous connectez à des sources de données publiées, assurez-vous d’inclure le nom d’hôte et contentUrl dans les connexions d’entrée.

## Exécuter le flux

> [!IMPORTANT]
> 
>  : les exemples ci-dessous incluent le changement de nom de la version 2019.1.2 de « Tableau Prep » en « Tableau Prep Builder ». Si vous utilisez une version antérieure du produit, utilisez plutôt « Tableau Prep ».

1. Ouvrez l’invite de commande ou l’invite de commande du terminal (MacOS) en tant qu’administrateur.
2. Exécutez l’une des commandes suivantes en utilisant la syntaxe indiquée ci-dessous.
    
    - Le flux se connecte aux fichiers locaux ou aux fichiers stockés sur un partage réseaux et publie sur les fichiers locaux, les fichiers stockés sur un partage réseau, ou utilise l’authentification Windows :
        
        **Remarque** : si vous vous connectez ou envoyez la sortie à des fichiers stockés sur un partage réseau, utilisez le format UNC pour le chemin d’accès : \\\\server\\path\\file name. Il ne peut pas être protégé par un mot de passe.
        
        **Windows**
        
        ```
         "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl
        ```
    - Le flux se connecte aux bases de données ou publie sur un serveur :
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl
        ```
    - Le fichier de flux ou le fichier d’identifiants est stocké sur un partage réseau (utilisez le format UNC pour le chemin d’accès : \\\\server\\path\\file name) :
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "\server\path\[your credential file name].json" -t "\server\path\[your flow file name].tfl"
        ```
        
        **Mac :** Mappez le partage réseau à /Volumes dans le Finder afin qu’il soit persistant, puis utilisez `/Volumes/.../[your file]` pour spécifier le chemin d’accès :
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c /Volumes/.../[your credential file name].json -t path/to/[your flow file name].tfl
        ```

Pour des informations sur les erreurs courantes et leurs solutions, consultez [Erreurs courantes en cas d’utilisation de la ligne de commande pour exécuter des flux](https://help.tableau.com/current/prep/fr-fr/prep_troubleshoot.htm#cli_common_errors).

## Exécuter le flux avec l’actualisation incrémentielle activée

_Pris en charge dans Tableau Prep Builder version 2020.2.1 et versions ultérieures, et sur le Web à partir de la version 2020.4. L’actualisation incrémentielle n’est actuellement pas prise en charge lors de l’écriture de sorties de flux dans Microsoft Excel._

Si vous n’avez pas activé Tableau Prep Conductor sur votre serveur pour planifier l’exécution de vos flux, vous pouvez exécuter votre flux à l’aide d’actualisations incrémentielles depuis la ligne de commande. Il suffit d’inclure le paramètre `--incrementalRefresh` dans votre ligne de commande comme indiqué dans l’exemple ci-dessous.

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl
```

Si l’actualisation incrémentielle est activée pour les étapes des données entrantes de votre flux et que les paramètres d’actualisation incrémentielle sont correctement configurés, Tableau Prep Builder procèdera comme suit :

- Toutes les entrées du flux pour lesquelles l’actualisation incrémentielle est activée exécuteront toutes les sorties correspondantes en utilisant l’actualisation incrémentielle.
- Si l’actualisation incrémentielle n’a été activée pour aucune entrée dans le flux; toutes les sorties seront exécutées à l’aide d’une actualisation complète. Un message affiche les détails de la méthode d’actualisation.
- Si l’actualisation incrémentielle est activée pour certaines entrées dans le flux, les sorties correspondantes s’exécuteront à l’aide d’une actualisation incrémentielle. Les autres sorties seront exécutées à l’aide d’une actualisation complète et un message affichera les détails de la méthode d’actualisation.

Pour plus d’informations sur la configuration des flux de manière à utiliser l’actualisation incrémentielle, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm)

## Options de commande

Si vous souhaitez afficher les options d’aide, incluez `-h` dans la ligne de commande.

<table class="simple-table"><tbody><tr><th style="text-align: left;">Options de commande</th><th style="text-align: left;">Description</th><th style="text-align: left;">Remarques</th></tr><tr><td><code>-c</code> , <code>--connections &lt;arg&gt;</code></td><td>Chemin de connexion au fichier d’identifiants.</td><td>Requiert le chemin d’accès où le fichier d’identifiants est localisé.</td></tr><tr><td><code>-d</code>, <code>--debug</code></td><td>Débogage du processus de flux.</td><td>Incluez cette option pour afficher d’autres informations afin de déboguer un problème d’actualisation de flux. Les fichiers journaux sont stockés dans : <code>My Tableau Prep Builder Repository\Command Line Repository\Logs</code></td></tr><tr><td><code>-dsv</code>,<code> --disableSslValidation</code></td><td>Désactivez la validation de SSL</td><td>Exécutez le flux sans effectuer de validation de certificat. Lors de l’exécution de cette option sous MacOS, une boîte de dialogue peut s’afficher et demander l’utilisateur et le mot de passe du trousseau. Depuis la version 2019.3.2 de Tableau Prep Builder, vous pouvez transmettre ce paramètre supplémentaire pour désactiver cette boîte de dialogue de trousseau. Par exemple&nbsp;: /<code>Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></td></tr><tr><td><code>-h</code>, <code>--help</code></td><td>Consultez l’aide pour les options de syntaxe.</td><td><p>L’option d’aide ou une erreur de syntaxe affiche les informations suivantes&nbsp;:</p><pre xml:space="preserve">usage: tableau-prep-cli [-c &lt;arg&gt;] [-d]  [-h] [-t &lt;arg&gt;]</pre><pre xml:space="preserve">-c,--connections &lt;arg&gt;        Path to a file with all connection information</pre><pre xml:space="preserve">-d,--debug                    This option is for debugging</pre><pre xml:space="preserve">-dsv,--disableSslValidation   Disable SSL validation</pre><pre xml:space="preserve">-h,--help                     Print usage message</pre><pre xml:space="preserve">-inc,--incrementalRefresh     Run incremental refresh for all outputs that are configured to support it</pre><pre xml:space="preserve">-t,--tflFile &lt;arg&gt;            The Tableau Prep Builder flow file	</pre></td></tr><tr><td><code>-inc</code>, <code>--incrementalRefresh</code></td><td>Exécutez une actualisation incrémentielle pour toutes les sorties configurées pour l’utiliser.</td><td><p>Incluez cette option pour exécuter une actualisation incrémentielle pour toutes les entrées configurées pour l’utiliser. Une actualisation incrémentielle permet à Tableau Prep Builder de récupérer et de traiter uniquement les nouvelles lignes au lieu de toutes les lignes dans un flux.</p><p>Les paramètres de configuration de l’actualisation incrémentielle lors des étapes des données entrantes déterminent quelles sorties de flux peuvent être exécutées de manière incrémentielle. Toutes les autres sorties seront exécutées à l’aide d’une actualisation complète et un message affichera les détails de la méthode d’actualisation.</p><p>Pour plus d’informations sur l’exécution de flux à l’aide d’actualisations incrémentielles, consultez <a href="https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm" class="xref">Actualiser les données de flux à l’aide d’une actualisation incrémentielle</a>.</p></td></tr><tr><td><code>-t</code>, <code>--tflFile &lt;arg&gt;</code></td><td>Fichier de flux .tfl</td><td>Requiert le chemin d’accès où le fichier de flux .tfl est localisé.</td></tr><tr><td><code>-p</code>, <code>--parameters	</code></td><td>Les paramètres remplacent le fichier .json</td><td>Incluez ce fichier si vous souhaitez remplacer les valeurs de paramètre actuelles (par défaut) appliquées à votre flux. Pour plus d’informations sur l’utilisation des paramètres de flux, consultez <a href="https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm" class="xref">Créer et utiliser des paramètres dans les flux</a>.</td></tr></tbody></table>

## Exemples de syntaxe

Les lignes de commande ci-dessous affichent quatre exemples différents d’exécution d’un flux à l’aide des critères suivants :

- **Version de Tableau Prep Builder** : 2022.1.1
    
    > [!IMPORTANT]
    > 
    >  : les exemples ci-dessous incluent le changement de nom de Tableau Prep version 2019.1.2 en « Tableau Prep Builder ». Si vous utilisez une version antérieure du produit, utilisez plutôt « Tableau Prep ».
- **Nom du flux** : Flow1.tfl
- **Emplacement du flux** : C:\\Users\\jsmith\\Documents\\My Tableau Prep Builder Repository\\Flows
- **Nom du fichier d’identifiants** : Flow 1.json
- **Emplacement du fichier d’identifiants** : C:\\Users\\jsmith\\Desktop\\Flow credentials
- **Emplacement du fichier d’identifiants stockés sur un partage réseau** : \\tsi.lan\\files\\Flow credentials

#### Le flux se connecte aux fichiers locaux et publie sur les fichiers locaux

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### Le flux se connecte à des fichiers locaux et publie sur ces fichiers, et utilise la forme courte pour l’actualisation incrémentielle

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -inc -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -inc -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### Le flux se connecte aux bases de données et publie sur un serveur

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\C:\Users\jsmith\Desktop\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Users/jsmith/Desktop/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### Le flux publie sur un serveur et le fichier d’identifiants est stocké sur un partage réseau

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\\tsi.lan\files\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Volumes/files/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```