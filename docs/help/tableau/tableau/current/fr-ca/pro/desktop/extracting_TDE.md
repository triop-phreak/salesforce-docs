---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3681540a76b6a3247845ebb61bcbaae182c7738e6c97ba070ead3c5be5157b38
title: Utilitaire de ligne de commande Tableau Data Extract
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/extracting_TDE.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/extracting_TDE.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7c18546dbe7ccce6adaf9e3c1deb9a364d62b041744acb797833b20620d29d4
description: Automate extract refresh tasks using the Tableau Data Extract Command-Line Utility.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utilitaire de ligne de commande Tableau Data Extract

Vous pouvez automatiser les tâches d’actualisation d’extrait à l’aide de l’Utilitaire de ligne de commande Tableau Data Extract. Il s’agit d’un utilitaire de ligne de commande livré avec Tableau Desktop, qui vous permet d’actualiser les sources de données d’un extrait publiées ou de leur ajouter des données à partir d’un fichier.

Voici les exigences pour l’utilisation de l’Utilitaire de ligne de commande Tableau Data Extract :

- Cet utilitaire est disponible avec Tableau Desktop sur Windows et peut uniquement s’exécuter sur un système Windows.
- Il n’est pas disponible avec la version d’évaluation de Tableau Desktop.
- Vous pouvez l’utiliser pour les sources de données d’un extrait qui n’utilisent pas OAuth.
- Vous pouvez l’utiliser pour actualiser les sources de données mono-connexion uniquement. Il ne fonctionne pas pour les sources de données multiconnexion.

**Obsolète en octobre 2022 :** Cet utilitaire n’est pas disponible dans les versions ultérieures en raison de l’exigence [d’authentification multifacteur](https://help.tableau.com/current/online/fr-ca/to_security_mfa.htm) dans Tableau Cloud. Pour actualiser les sources de données ou les données de connexions virtuelles que Tableau Cloud ne peut pas atteindre directement, utilisez plutôt Tableau Bridge. Pour plus d’informations, consultez [Configurer une programmation d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm).  
  
Pour lancer des tâches d’actualisation à l’aide d’un script, utilisez tabcmd [refreshextracts](https://help.tableau.com/current/server/fr-ca/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) ou REST API [Exécuter une actualisation d’extrait](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#run_extract_refresh_task).

## Exécuter l’utilitaire

1. Ouvrez une invite de commande en tant qu’administrateur et accédez au répertoire bin de Tableau Desktop. Par exemple :
    
    `cd C:\Program Files\Tableau\Tableau 2022,4\bin`
2. Utilisez l’une des commandes suivantes en y ajoutant l’un des paramètres décrtis dans les tableaux ci-dessous.
    
    - `tableau refreshextract`
    - `tableau addfiletoextract`

**Remarque :** Lorsque vous utilisez l’utilitaire, spécifiez systématiquement `tableau` à la ligne de commande ou dans les scripts, et jamais `tableau.exe`.

**Remarque :** Pour dépanner, vérifiez les fichiers journaux dans le fichier tableaucom.txt du dossier \\Mon référentiel Tableau\\Fichiers journaux.

**Remarque :** dans un environnement multi-sites, spécifiez le site auquel la commande s’applique.

## Syntaxe et paramètres de la commande tableau refreshextract

Utilisez `tableau refreshextract` pour actualiser un extrait sur Tableau Server ou Tableau Cloud. L’actualisation d’un extrait entraîne la mise à jour d’un extrait existant à l’aide des modifications réalisées dans la source de données depuis la dernière actualisation.

Pour obtenir de l’aide sur cette commande, saisissez la commande suivante à l’invite de commande Windows :

`tableau help refreshextract`

### Utilisation de paramètres

- Toutes les options disposent d’une forme complète présentant un double tiret (par exemple, `--server`).
- Certaines options disposent d’une forme courte présentant un seul tiret (par exemple, `-s`).
- Si la valeur d’une option contient des espaces, placez-la entre guillemets.
- La source en cours d’actualisation doit être la source de données d’origine, et non un extrait (`.hyper`).

### tableau refreshextract command options

<table><colgroup><col style="width: 25%;"><col style="width: 30%;"><col style="width: 45%;"></colgroup><tbody><tr><td><b>Forme courte</b></td><td><b>Forme complète</b></td><td><b>Description</b></td></tr><tr><td>&nbsp;</td><td><code>--source-username &lt;user name&gt;</code></td><td><p>Nom d’utilisateur valide pour la connexion à la source de données.</p><p>Utilisez cette option avec <code>--source-password</code>, ou utilisez</p><p><code>--original-file</code> au lieu des options de nom d’utilisateur et de mot de passe.</p><p class="note"><b>Remarque&nbsp;:</b> Vous devez fournir le nom d’utilisateur et le mot de passe lors de l’actualisation d’un extrait publié, même si la source de données a été initialement publiée avec des informations d’identification intégrées.</p></td></tr><tr><td>&nbsp;</td><td><code>--source-password "&lt;password&gt;"</code></td><td><p>Mot de passe de l’utilisateur de la source de données.</p></td></tr><tr><td>&nbsp;</td><td><p><code>--original-file &lt;path and file name&gt;</code></p><p>ou</p><p><code>--original-file&nbsp;&lt;path and folder name&gt;</code></p></td><td><p>Chemin et nom de fichier de la source de données à actualiser sur le serveur. Par exemple&nbsp;: <code>--original-file c:\folder\file.csv</code></p><p>Pour actualiser une source de données multi-fichiers, transmettez le chemin à un dossier qui contient les fichiers de données. Par exemple&nbsp;: <code>--original-file c:\folder</code>.</p><p>Si le fichier se trouve sur un partage réseau, utilisez le format UNC pour le chemin d’accès&nbsp;: <code>\\server\path\filename.csv</code></p></td></tr><tr><td>&nbsp;</td><td><code>--force-full-refresh</code></td><td><p>Si la source de données est configurée pour des actualisations incrémentielles, utilisez cette option pour forcer une actualisation complète de l’extrait. Si cette option n’est pas incluse, l’actualisation réalisée est de type incrémentiel. Toutes les sources de données ne prennent pas en charge l’actualisation incrémentielle.</p></td></tr><tr><td><code>-s &lt;server http address&gt;</code></td><td><code>--server  &lt;URL&gt;</code></td><td><p>L’URL du serveur Tableau sur lequel les données sont publiées.</p><p>Pour Tableau Cloud, spécifiez <code>https://online.tableau.com</code>.</p></td></tr><tr><td><code>-t &lt;site id&gt;</code></td><td><code>--site &lt;siteid&gt;</code></td><td><p>Dans un environnement présentant plusieurs sites, indique celui auquel la commande s’applique. Pour Tableau Cloud, utilisez cet argument si votre nom d’utilisateur est associé à plusieurs sites. Pour Tableau Server, si vous ne spécifiez aucun site, le site Par défaut est utilisé.</p><p>L’ID du site est indépendant de son nom et est indiqué dans l’URL lorsque vous le consultez dans un navigateur. Par exemple, si l’URL de la page qui s’affiche après vous être connecté dans Tableau Cloud est</p><pre xml:space="preserve">https://online.tableau.com/t/vernazza/views</pre><p>l’ID du site est <i>vernazza</i>.</p></td></tr><tr><td>&nbsp;</td><td><code>--datasource &lt;datasource&gt;</code></td><td><p>Le nom de la source de données, tel qu’il est publié vers Tableau Server ou Tableau Cloud.</p></td></tr><tr><td>&nbsp;</td><td><code>--project &lt;projectname&gt;</code></td><td><p>Projet auquel appartient la source de données. Si cette option n’est pas incluse, le projet par défaut est utilisé.</p><p>Si le projet que vous souhaitez spécifier est un projet enfant imbriqué dans une hiérarchie de projet, vous devez utiliser ce paramètre en même temps que le paramètre <code>--parent-project-path</code>.</p></td></tr><tr><td>&nbsp;</td><td><code>--parent-project-path path/to/project</code></td><td><p>Si un projet sur lequel la source de données est publiée ne se trouve pas au niveau supérieur d’une hiérarchie de projet, utilisez ce paramètre en même temps que le paramètre <code>--project</code> pour spécifier le chemin d’accès au projet imbriqué.</p><p>Utilisez le caractère de barre oblique&nbsp;(<code>/</code>) pour délimiter les niveaux de projet dans la hiérarchie. Utilisez le caractère de barre oblique inverse&nbsp;(<code>\</code>)  pour l’échappement des instances de caractères de barre oblique ou barre oblique inverse dans les noms de projet.</p><p>Par exemple, pour un projet intitulé Sandbox, dans le projet Social, sous Marketing de niveau supérieur&nbsp;:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code></p></td></tr><tr><td><code>-u &lt;user name&gt;</code></td><td><code>--username &lt;username&gt;</code></td><td><p>Utilisateur Tableau Server ou Tableau Cloud valide.</p></td></tr><tr><td><code>-p "&lt;password&gt;"</code></td><td><code>--password  "&lt;password&gt;"</code></td><td><p>Le mot de passe de l’utilisateur spécifique de Tableau Server ou de Tableau Cloud.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-username &lt;username&gt;</code></td><td><p>Nom d’utilisateur pour un serveur proxy.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-password "&lt;password&gt;"</code></td><td><p>Mot de passe pour un serveur proxy.</p></td></tr><tr><td><code>-c "&lt;path and file name&gt;"</code></td><td><code>--config-file  "&lt;path and file name&gt;"</code></td><td><p>Informations de chemin d’accès et de dénomination d’un fichier contenant des options de configuration relatives à la commande. Placez toujours le chemin entre des guillemets droits doubles. Pour plus d’informations, consultez <a href="#Using" class="xref">Utilisation d’un fichier de configuration</a> ci-dessous.</p></td></tr></tbody></table>

### Syntaxe de la commande tableau refreshextract

Les commandes suivantes actualisent un extrait dont le nom est CurrentYrOverYrStats qui a été publié sur un serveur Tableau Server local. Cette commande spécifie ce qui suit :

- Le nom de votre serveur Tableau Server.
- Nom d’utilisateur et mot de passe pour le serveur.
- Nom du projet.
- Le nom de la source de données à actualiser, ainsi que le nom d’utilisateur et le mot de passe de la source de données.

`C:\Program Files\Tableau\Tableau 2022,4\bin>tableau refreshextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username OurDatabaseSignIn --source-password "OurDatabasePassword"   `

La commande suivante actualise un extrait dont le nom est CurrentYrOverYrStats qui a été publié vers Tableau Cloud. Cette commande spécifie ce qui suit :

- Nom d’utilisateur et mot de passe Tableau Cloud.
- Noms des sites et des projets Tableau Cloud.
- La source de données, hébergée dans ce cas par un fournisseur de sources de données basées dans le nuage (par exemple, Salesforce.com) et le nom d’utilisateur et le mot de passe permettant de se connecter à la source de données hébergée.

`C:\Program Files\Tableau\Tableau 2022,4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username database_user@hosted_datasource_provider.com --source-password "db_password"`

Pour actualiser un extrait de source de données basé sur un fichier, fournissez le chemin d’accès au fichier d’origine à partir duquel vous avez créé l’extrait. Si le fichier se trouve sur un partage réseau, utilisez le format UNC plutôt qu’un lecteur mappé.

`C:\Program Files\Tableau\Tableau 2022,4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --original-file "\\server\path\filename.csv"`

## Syntaxe de tableau addfiletoextract

Utilisez `tableau addfiletoextract` pour ajouter le contenu d’un fichier à un extrait publié sur Tableau Server ou Tableau Cloud. Cette commande associe les deux fichiers.

Si vous souhaitez simplement mettre à jour un extrait existant à l’aide des toutes dernières modifications, utilisez plutôt la ligne de commande `refreshextract`. L’utilisation de la commande `addfiletoextract` pour mettre à jour un extrait existant entraîne la duplication des données.

Pour obtenir de l’aide sur cette commande, saisissez la commande suivante à l’invite de commande Windows :

`tableau help addfiletoextract`

Toutes les options disposent d’une forme complète présentant un double tiret (par exemple, `--server`). Certaines options disposent d’une forme courte présentant un seul tiret (par exemple, `-s`). Si la valeur d’une option contient des espaces, placez-la entre guillemets.

### options de la commande tableau addfiletoextract

<table><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forme courte</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forme complète</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Description</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--file &lt;path and file name&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Informations de chemin d’accès et de dénomination du fichier de données contenant les données à ajouter. Il peut s’agir d’un fichier Excel ou Access, d’un extrait de données Tableau ou d’un fichier texte délimité. Elles ne peuvent pas être protégées par un mot de passe. Si le fichier se trouve sur un partage réseau, utilisez le format UNC. Par exemple, <code>\\server\path\filename.csv</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-s &lt;server http address&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--server  &lt;URL&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>L’URL du serveur Tableau sur lequel les données sont publiées.</p><p>Pour Tableau Cloud, spécifiez <code>https://online.tableau.com</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-t &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--site &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Dans un environnement présentant plusieurs sites, indique celui auquel la commande s’applique. Pour Tableau Cloud, intégrez cet argument si votre nom d"utilisateur est associé à plusieurs sites. Pour Tableau Server, si vous ne spécifiez aucun site, le site Par défaut est utilisé.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--datasource &lt;datasource&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Le nom de la source de données, tel qu’il est publié vers Tableau Server ou Tableau Cloud.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--project &lt;projectname&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Projet auquel appartient la source de données. Si cette option n’est pas incluse, le projet par défaut est utilisé.</p><p>Si le projet que vous souhaitez spécifier est un projet enfant imbriqué dans une hiérarchie de projet, vous devez utiliser ce paramètre en même temps que le paramètre <code>--parent-project-path</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--parent-project-path path/to/project</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Si un projet sur lequel la source de données est publiée ne se trouve pas au niveau supérieur d’une hiérarchie de projet, utilisez ce paramètre en même temps que le paramètre <code>--project</code> pour spécifier le chemin d’accès au projet imbriqué.</p><p>Utilisez le caractère de barre oblique&nbsp;(<code>/</code>) pour délimiter les niveaux de projet dans la hiérarchie. Utilisez le caractère de barre oblique inverse&nbsp;(<code>\</code>)  pour l’échappement des instances de caractères de barre oblique ou barre oblique inverse dans les noms de projet.</p><p>Par exemple, pour un projet intitulé Sandbox, dans le projet Social, sous Marketing de niveau supérieur&nbsp;:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-u &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Utilisateur Tableau Server ou Tableau Cloud valide.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-p "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--password  "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Le mot de passe de l’utilisateur spécifique de Tableau Server ou de Tableau Cloud.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Nom d’utilisateur pour un serveur proxy.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-password "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Mot de passe pour un serveur proxy.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>-c "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>--config-file "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Informations de chemin d’accès et de dénomination d’un fichier contenant des options de configuration relatives à la commande. Placez toujours le chemin entre des guillemets droits doubles. Pour plus d’informations, consultez <a href="#Using" class="xref">Utilisation d’un fichier de configuration</a> ci-dessous.</p></td></tr></tbody></table>

### Exemple de commande tableau addfiletoextract

`C:\Program Files\Tableau\Tableau 2022,4\bin>tableau addfiletoextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user1\Documents\DataUploadFiles\AprMay.csv"`

`C:\Program Files\Tableau\Tableau 2022,4\bin>tableau addfiletoextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user2\Documents\DataUploadFiles\AprMay.csv"`

## Utilisation d’un fichier de configuration

Utilisez un éditeur de texte, tel que le Bloc-notes ou TextEdit, pour créer un fichier config (configuration) qu’il est possible d’utiliser soit avec `tableau refreshextract`, soit avec `tableau addfiletoextract`. Vous pouvez utiliser un fichier de configuration si vous envisagez de mettre à jour plusieurs fois la même source de données. Au lieu d’avoir à saisir les mêmes options à chaque exécution de commande, spécifiez le fichier config. L’utilisation d’un fichier config a également pour avantage de ne pas exposer les noms d’utilisateur et mots de passe sur la ligne de commande.

### Création du fichier config

Par exemple, imaginons que vous avez créé un fichier appelé config.txt et que vous l’avez enregistré dans votre dossier Documents. Dans le fichier, vous avez inclus les informations de paramètres ci-dessous.

Pour un extrait publié sur Tableau Server :

`server=https://our_server_name   username=OurServerSignIn   password=OurServerPwd   project=New Animations   datasource=CurrentYrOverYrStats`

Pour un extrait provenant d’une source de données hébergée publié sur Tableau Cloud, où **server** est **https://online.tableau.com :**

`server=https://online.tableau.com   site=vernazza   username=email@domain.com   password=OurPassword   project=New Animations   datasource=CurrentYrOverYrStats   source-username=database_user@hosted_datasource_provider.com   source-password=db_password`

### Faire référence au fichier config à partir de la ligne de commande

Après avoir créé le fichier config, exécutez la commande `tableau refreshextract` ou `tableau addfiletoextract`, en pointant sur le fichier config comme seule option à utiliser sur la ligne de commande et en plaçant le chemin du fichier config entre des guillemets droits doubles. La syntaxe est la suivante :

`tableau refreshextract --config-file "<path>"`

Par exemple, pour actualiser l’extrait spécifié dans l’échantillon présent dans la section [Création du fichier config](#Create), exécutez la commande suivante (en vous assurant d’utiliser le répertoire bin de votre version de Tableau Desktop) :

`C:\Program Files\Tableau\Tableau 2022,4\bin>tableau refreshextract --config-file "C:\Users\user1\Documents\config.txt"`

### Différences de syntaxe pour les fichiers config

La syntaxe permettant de spécifier les options dans un fichier config est différente de celle utilisée sur la ligne de commande :

- Les noms d’options ne commencent pas par des tirets ou des traits d’union.
- Utilisez un signe égal (sans espace) pour séparer les noms des valeurs d’options.
- L’utilisation de guillemets n’est pas nécessaire (ni autorisée) pour les valeurs, même lorsqu’elles intègrent des espaces (comme pour l’option `project` de l’exemple montré précédemment).

## Utiliser le planificateur de tâches de Windows pour actualiser des extraits

Il est possible d’utiliser le planificateur de tâches de Windows, en association avec l’Utilitaire de ligne de commande Tableau Data Extract, pour automatiser des mises à jour régulières de sources de données Tableau Desktop dans votre pare-feu d’entreprise. Il est possible de configurer une tâche de sorte qu’elle s’effectue une fois par jour, par semaine ou par mois, ou après un événement système en particulier. Par exemple; la tâche peut s’exécuter au démarrage de l’ordinateur.

Pour en savoir plus, consultez la page [Planificateur de tâches - Comment...](http://technet.microsoft.com/fr-ca/library/cc766428.aspx) de la bibliothèque Microsoft TechNet.