---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d23d95476d2da49c5f3f381540612858f5c98b6922285a045c775502bef13f0b
title: Commandes tabcmd
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/tabcmd_cmd.md
canonical_url: https://help.tableau.com/current/online/fr-ca/tabcmd_cmd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8106a96d8ef877de04f436668f40a7d330c4f58cd39040765a644ee6a7fd05b7
description: Reference for tabcmd commands and their options.
---
[Passer au contenu principal](#main-content)

# Commandes tabcmd

**Important :** Entre août 2024 et mars 2025, les sites Tableau Cloud ont été migrés vers[Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce. À la suite de la migration, tabcmd 1.0 n’est plus pris en charge. Planifiez votre migration vers tabcmd 2.0 dès que possible pour vous assurer que vous ne serez pas affecté. Ce retrait n’aura aucun impact sur Tableau Server.

**Remarque :** dans la plupart des cas, vous devez utiliser l’utilitaire de ligne de commande tabcmd 2.0 (tabcmd 2.0) avec Tableau Cloud. Tabcmd 2.0 est disponible sur [Tableau tabcmd](https://tableau.github.io/tabcmd). Cette nouvelle version vous permet d’ : exécuter des commandes tabcmd sur MacOS et Linux de vous authentifier à l’aide de jetons d’accès personnels (PAT), ce qui vous permet d’être conforme à l’authentification multifacteur (MFA). La version 2.0 repose sur des points de terminaison publics disponibles dans le client Tableau Server (TSC) basé sur Python.

Vous pouvez utiliser les commandes suivantes avec l’outil de ligne de commande tabcmd dans Tableau Cloud :

[login](#id5fba51c9-5608-4520-8ceb-2caf4846a2be)

[logout](#id8f512aec-57a4-4ed4-94c4-86e91ea9cc9c)

[get _url_](#id7e0a0627-ad89-4135-a1c2-85b1d8472568)

[addusers](#id1999d76f-638e-47d4-86ac-fe8e206ed364) (à un groupe)

[creategroup](#idbfa546df-2be7-444f-8bb8-07978b127783)

[deletegroup](#id0d009916-bee3-4ef0-a6ac-22188c0e7f30)

[export](#id7cb8d032-a4ff-43da-9990-15bdfe64bcd0)

[createproject](#id5a3316ed-45bb-4da4-b557-58492b2d4ac8)

[deleteproject](#idfdf59712-84ed-4590-9471-541d316917a6)

[publish](#iddf805b62-18ff-4497-9245-adc6905b2084)

[createextracts](#id5a3316ed-45bb-4da4-b557-1111112d4ac8)

[refreshextracts](#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)

[deleteextracts](#id5a3316ed-45bb-4da4-b557-2222222d4ac8)

[delete _workbook-name_ ou _datasource-name_](#idfdf59712-84ed-4590-9471-541d316917a6)

[createsiteusers](#idd1b7729f-dd20-475a-96f6-17fcd2577894)

[deletesiteusers](#deletesiteusers)

[removeusers](#id5cc30cba-44b8-48b0-93d6-5707938d157a)

[version](#id825f5d18-529c-408a-b876-57693195bbdd)

## addusers _nom-groupe_

Ajoute des utilisateurs au groupe spécifié.

**Exemple**

`tabcmd addusers "Development" --users "users.csv"`

### Options

`--users`

Ajoutez les utilisateurs du fichier `.csv` donné au groupe spécifié. Le fichier doit se composer d’une liste simple avec un nom d’utilisateur par ligne. Les noms d’utilisateur ne sont pas sensibles à la casse. Les utilisateurs devraient déjà avoir été créés sur Tableau Cloud.

Pour plus d’informations, consultez [Recommandations relatives au fichier d’importation CSV](https://help.tableau.com/current/online/fr-ca/csvguidelines.htm).

`--[no-]complete`

Lorsqu’elle est définie sur `complete`, cette option requiert que toutes les lignes soient valides pour que les modifications prennent effet. Sinon, `--complete` est utilisé.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createextracts

Créer des extraits pour un classeur ou une source de données publié(e).

### Options

`-d`, `--datasource`

Nom de la source de données cible pour la création de l’extrait.

`--embedded-datasources`

Liste de valeurs séparées par un espace des noms des sources de données intégrées dans le classeur cible. Entourez les noms des sources de données entre guillemets doubles s’ils contiennent des espaces. Disponible uniquement lors de la création d’extraits pour un classeur.

`--encrypt`

Créer un extrait chiffré.

`--include-all`

Inclure toutes les sources de données intégrées dans le classeur cible. Disponible uniquement lors de la création d’extraits pour le classeur.

`--parent-project-path`

Chemin du projet qui est le parent du projet contenant la ressource cible. Vous devez spécifier le nom du projet avec --project.

`--project`

Nom du projet contenant la ressource cible. Nécessaire uniquement si --workbook ou --datasource est spécifié. Si non spécifié, le projet par défaut « Default » est utilisé.

`-u`, `-url`

Nom canonique du classeur tel qu’il apparaît dans l’URL.

`-w`, `-workbook`

Nom du classeur cible pour la création de l’extrait.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## creategroup _nom\_groupe_

Crée un groupe. Utilisez `addusers` pour ajouter des utilisateurs après la création du groupe.

**Exemple**

`tabcmd creategroup "Development"`

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createproject _nom\_projet_

Crée un projet.

**Exemple**

`tabcmd createproject -n "Quarterly_Reports" -d "Workbooks showing quarterly sales reports."`

### Options

`-n`, `--name`

Spécifie le nom du projet que vous souhaitez créer.

`--parent-project-path`

Spécifie le nom du projet parent pour le projet imbriqué tel que spécifié avec l’option `-n`. Par exemple, pour spécifier un projet appelé « Nested » existant dans un projet « Main », utilisez la syntaxe suivante : `--parent-project-path "Main" -n "Nested"`.

`-d`, `--description`

Spécifie une description pour le projet.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsiteusers _nomfichier.csv_

Ajoute des utilisateurs à un site, en fonction des informations fournies dans un champ avec des valeurs séparées pa une virgule (CSV). Si l’utilisateur n’est pas déjà créé sur le serveur, la commande crée l’utilisateur avant de l’ajouter au site.

Le fichier CSV doit comporter un ou plusieurs noms d’utilisateur et peut également inclure (pour chaque utilisateur) un mot de passe, un nom complet, un type de licence, un niveau Administrateur, un éditeur (oui/non) et une adresse de courriel. Pour plus d’informations sur le format du fichier CSV, consultez [Recommandations relatives au fichier d’importation CSV](https://help.tableau.com/current/online/fr-ca/csvguidelines.htm).

Comme alternative à l’inclusion du niveau Administrateur et des autorisations de publicateur dans le fichier CSV, vous pouvez transmettre les informations de niveau d’accès en incluant l’option `--role` et en spécifiant le rôle sur le site que vous souhaitez affecter aux utilisateurs répertoriés dans le fichier CSV.

Par défaut, les utilisateurs sont ajoutés au site auquel vous êtes connecté. Pour ajouter des utilisateurs à un site différent, incluez l’option `--site` gloable et spécifiez ce site. (Vous devez avoir les autorisations pour créer des utilisateurs sur le site que vous spécifiez.)

**Exemple**

`tabcmd createsiteusers "users.csv" --role "Explorer"`

### Options

`--admin-type`

Obsolète. À la place, utilisez l’option `--role`.

`--auth-type`

Définit le type d’authentification (`TableauID` ou `SAML`) pour tous les utilisateurs dans le fichier `.csv`. En l’absence de spécification, le paramètre par défaut est `TableauID`.

**Remarque :** Pour utiliser l’authentification SAML, le site proprement dit doit également être compatible SAML. Pour plus d’informations, consultez [Activer l’authentification SAML sur un site ou sur TCM](https://help.tableau.com/current/online/fr-ca/saml_config_site.htm).

`--[no-]complete`

Obsolète. Comportement d’erreur par défaut : s’il y a plus de 3 erreurs dans une séquence de dix lignes, la commande échoue.

`--no-publisher`

Obsolète. À la place, utilisez l’option `--role`.

`--nowait`

Permet de ne pas attendre que les tâches asynchrones soient terminées.

`--publisher`

Obsolète. À la place, utilisez l’option `--role`.

`--role`

Spécifie un rôle sur le site pour tous les utilisateurs du fichier `.csv`. Lorsque vous souhaitez attribuer des rôles sur le site à l’aide de l’option --role, créez un fichier CSV séparé pour chaque rôle sur le site.

Les valeurs valides sont : `ServerAdministrator`, `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer`, and `Unlicensed`.

Pour les nouveaux utilisateurs, la valeur par défaut est `Unlicensed` et pour les utilisateurs existants, elle reste inchangée. Les utilisateurs sont ajoutés en tant qu’utilisateurs sans licence également si votre installation de serveur est basée sur les utilisateurs et que la commande `createsiteusers` crée un nouvel utilisateur mais que vous avez déjà atteint la limite de nombre de licences pour vos utilisateurs.

**Remarque :** sur Tableau Server multisite, si vous souhaitez attribuer le rôle sur le site `ServerAdministrator` à l’aide de l’option `--role`, utilisez plutôt la commande [`createusers`](#createusers) au lieu de `createsiteusers`.

`--silent-progress`

Permet de ne pas afficher les messages de progression pour les tâches asynchrones.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## delete _workbook-name_ ou _datasource-name_

Supprime le classeur ou la source de données spécifié(e) du serveur.

Cette commande utilise le nom du classeur ou de la source de données tel qu’il est spécifié sur le serveur, et non le nom du fichier lors de sa publication.

**Exemple**

`tabcmd delete "Sales_Analysis"`

### Options

`-r`, `--project`

Nom du projet contenant le classeur ou la source de données que vous souhaitez supprimer. Si aucun nom n’est spécifié, le projet "Par défaut" est utilisé.

`--parent-project-path`

Spécifie le nom du projet parent pour le projet imbriqué tel que spécifié avec l’option `-r`. Par exemple, pour spécifier un projet appelé « Nested » existant dans un projet « Main », utilisez la syntaxe suivante : `--parent-project-path "Main" -r "Nested"`.

`--workbook`

Nom du classeur que vous souhaitez supprimer.

`--datasource`

Nom de la source de données que vous souhaitez supprimer.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteextracts

Supprime des extraits pour un classeur ou une source de données publié(e).

### Options

`-d`, `--datasource`

Nom de la source de données cible pour la suppression d’extrait.

`--embedded-datasources`

Liste de valeurs séparées par un espace des noms des sources de données intégrées dans le classeur cible. Entourez les noms des sources de données entre guillemets doubles s’ils contiennent des espaces. Disponible uniquement lors de la suppression d’extraits pour un classeur.

`--encrypt`

Créer un extrait chiffré.

`--include-all`

Inclure toutes les sources de données intégrées dans le classeur cible.

`--parent-project-path`

Chemin du projet qui est le parent du projet contenant la ressource cible. Vous devez spécifier le nom du projet avec --project.

`--project`

Nom du projet contenant la ressource cible. Nécessaire uniquement si --workbook ou --datasource est spécifié. Si non spécifié, le projet par défaut « Default » est utilisé.

`-u`, `-url`

Nom canonique du classeur tel qu’il apparaît dans l’URL.

`-w`, `-workbook`

Nom du classeur cible pour la suppression d’extrait.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletegroup _group-name_

Supprime le groupe spécifié du serveur.

**Exemple**

`tabcmd deletegroup "Development"`

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteproject _project-name_

Supprime le projet spécifié du serveur.

La commande `tabcmd` vous permet de spécifier un projet de niveau supérieur seulement dans une hiérarchie de projet. Pour automatiser les tâches que vous souhaitez effectuer sur un projet dans un projet parent, utilisez l’appel Tableau [REST API](https://help.tableau.com/current/api/rest_api/fr-ca/help.htm#REST/rest_api_ref.htm%23API_Reference "Ouvre la référence REST API dans un nouvel onglet de navigateur") équivalent.

**Exemple**

`tabcmd deleteproject "Designs"`

### Option

`--parent-project-path`

Spécifie le nom du projet parent pour le projet imbriqué tel que spécifié avec la commande. Par exemple, pour spécifier un projet appelé « Designs » existant dans un projet « Main », utilisez la syntaxe suivante : `--parent-project-path "Main" "Designs"`.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletesiteusers _filename.csv_

Supprime les utilisateurs du site auquel vous êtes connecté. Les utilisateurs à supprimer sont spécifiés dans un fichier qui contient une liste simple avec un nom d’utilisateur par ligne. (Aucune information supplémentaire n’est requise au-delà du nom d’utilisateur.)

Par défaut, si le serveur n’a qu’un seul site ou si l’utilisateur appartient à un seul site, l’utilisateur est également supprimé du serveur. Sur une installation Tableau Server Enterprise, si le serveur contient plusieurs sites, les utilisateurs ayant le rôle sur le site **Administrateur de serveur** sont supprimés du site mais pas du serveur.

Si l’utilisateur est propriétaire de contenu, son rôle passe à **Sans licence**, mais l’utilisateur n’est pas supprimé du serveur ou du site. Le contenu est toujours détenu par cet utilisateur. Pou supprimer complètement l’utilisateur, vous devez modifier le propriétaire du contenu, puis essayez de supprimer à nouveau l’utilisateur.

**Exemple**

`tabcmd deletesiteusers "users.csv"`

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## export

Exporte une vue ou un classeur à partir de Tableau Cloud et l’enregistre dans un fichier. Cette commande peut aussi exporter uniquement les données utilisées pour une vue. Les données de la vue sont exportées au niveau résumé. Pour exporter des données de niveau de détail, vous devez utiliser l’interface utilisateur Tableau Server. Pour plus d’informations, consultez [Télécharger des vues et des classeurs](https://help.tableau.com/current/pro/desktop/fr-ca/export.htm).

Lisez les points suivants avant d’utiliser cette commande :

- **Autorisations :** Pour pouvoir exporter, vous devez bénéficier de l’autorisation d’Exportation d’une image. Par défaut, la valeur de cette autorisation est définie sur Autorisée ou Héritée pour tous les rôles, mais elle peut être définie par classeur ou par vue.
- **Exportation de données :** Pour exporter uniquement les données d’une vue, utilisez l’option `--csv`. Cette opération exporte les données de résumé utilisées dans la vue dans un fichier .csv.
- **Spécification de la vue, du classeur ou des données à exporter :**
    
    - Utilisez la partie de l’URL pour identifier les éléments à exporter, plus spécifiquement la chaîne `"workbook/view"` telle qu’elle apparaît dans l’URL du classeur ou de la vue. N’utilisez pas le nom convivial, et excluez l’ID de session `:iid=_<n>_` à la fin de l’URL.
        
        Par exemple, l’exemple de vue Tableau _Détails de la commande_ dans le classeur _Hypermarché_ a une URL du type suivant : `<server_name>/#/views/Superstore/OrderDetails?:iid=2`
        
        Pour exporter la vue _Détails de la commande_, utilisez la chaîne `Superstore/OrderDetails`.
        
        N’utilisez _pas_ `Superstore/Order Details` ni `Superstore/OrderDetails?:iid=2`.
    - Si le serveur fait fonctionner plusieurs sites et que la vue ou le classeur se trouve sur un site autre que celui par défaut, utilisez `-t <site_id>`.
    - Pour exporter un classeur, obtenez la chaîne d’URL en ouvrant une vue dans le classeur, et incluez la vue dans la chaîne que vous utilisez.
        
        Dans l’exemple ci-dessus, pour exporter le classeur _Hypermarché_, vous devez utiliser la chaîne `Superstore/OrderDetails`.
    - Pour exporter un classeur, l’option Afficher les feuilles sous forme d’onglets doit être sélectionnée dans la boîte de dialogue Publier au moment de sa publication de Tableau Desktop.
        
        **Remarque :** le classeur Tableau qui contient le fichier [vues administratives](https://help.tableau.com/current/online/fr-ca/adminview.htm) ne peut pas être exporté.
    - Pour filtrer les données que vous téléchargez, ajoutez un filtre de paramètre à l’aide de ce format :
        
        ?<filter\_name>=value
        
        ou, en cas de filtrage d’un paramètre et si ce paramètre a un nom d’affichage qui correspond au nom d’une mesure ou d’une dimension :
        
        `?Parameters.<filter_name>=value`
- Format du fichier sauvegardé : Les formats proposés dépendent du contenu exporté. Un classeur ne peut être exporté qu’en PDF, en utilisant l’argument `--fullpdf`. La vue peut être exportée au format PDF (`--pdf`) ou PNG (`--png`).
- **Nom et emplacement du fichier sauvegardé** (facultatif) : Si vous ne définissez pas de nom, celui-ci sera nommé automatiquement à partir du nom de la vue ou du classeur. Si vous ne définissez pas d’emplacement, le fichier sera sauvegardé dans le répertoire de travail courant. Vous pouvez également spécifier un chemin absolu ou relatif au répertoire de travail courant.
    
    **Remarque :** Vous devez inclure une extension de nom de champ telle que `.csv` ou `.pdf`. La commande n’ajoute pas automatiquement une extension au nom de fichier que vous fournissez.
- **Objets de page Web du tableau de bord non inclus dans les exports PDF :** Un tableau de bord peut inclure, au choix, un objet de page Web. Si vous réalisez l’exportation en PDF d’un tableau de bord qui contient un objet de page Web, celui-ci ne sera pas inclus dans le fichier PDF.
- **Caractères non-ASCII/caractères ASCII non standard et exportations PDF :** si vous exportez une vue ou un classeur dont le nom inclut un caractère non-ASCII ou un caractère ASCII non standard, vous devez encoder le caractère avec une URL (encodage avec pourcentage).
    
    Par exemple, si votre commande inclut la ville de `Zürich`, vous devez l’encoder avec une URL sous la forme `Z%C3%BCrich` :
    
    `tabcmd export "/Cities/Sheet1?locationCity=Z%C3%BCrich" -fullpdf`

**Effacement du cache pour utiliser des données en temps réel**

Vous pouvez éventuellement ajouter le paramètre URL `?:refresh=yes` pour forcer une requête de rafraîchissement des données au lieu de demander les résultats du cache. Si vous utilisez tabcmd avec votre propre script et que le paramètre URL `refresh` est très utilisé, cela peut avoir un impact négatif sur les performances. Il est recommandé d’utiliser la commande `refresh` uniquement lorsque vous avez besoin des données en temps réel—par exemple, sur un tableau de bord unique au lieu d’un classeur entier.

**Exemples**

_Vues_

`tabcmd export "Q1Sales/Sales_Report" --csv -f "Weekly-Report.csv"`

`tabcmd export -t Sales "Sales/Sales_Analysis" --pdf -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

`tabcmd export "Finance/InvestmentGrowth" --png`

`tabcmd export "Finance/InvestmentGrowth?:refresh=yes" --png`

_Classeurs_

`tabcmd export "Q1Sales/Sales_Report" --fullpdf`

`tabcmd export "Sales/Sales_Analysis" --fullpdf --pagesize tabloid -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

### Options

`-f`, `--filename`

Enregistre le fichier avec le nom et l’extension donnés.

`--csv`

Disponible pour les vues uniquement. Exportez les données de la vue (données résumées) au format `.csv`.

`--pdf`

Disponible pour les vues uniquement. Permet d’exporter au format PDF.

`--png`

Disponible pour les vues uniquement. Exportez en tant qu’image au format `.png`.

`--fullpdf`

Disponible pour les classeurs uniquement. Permet d’exporter au format PDF. L’option Afficher les feuilles sous forme d’onglets doit être activée au moment de la publication du classeur.

`--pagelayout`

Définit l’orientation de la page (`landscape` ou `portrait`) du PDF exporté. Si cette option n’est pas définie, les paramètres Tableau Desktop seront utilisés.

`--pagesize`

Définit la taille de page du fichier PDF exporté sous l’un des formats suivants : `unspecified`, `letter`, `legal`, `note folio`, `tabloid`, `ledger`, `statement`, `executive`, `a3`, `a4`, `a5`, `b4`, `b5` ou `quarto`. La valeur par défaut est `letter`.

`--width`

Définit la largeur en pixels. La valeur par défaut est 800 px.

`--height`

Définit la hauteur en pixels. La valeur par défaut est 600 px.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## get _url_

Obtient la ressource de Tableau Cloud, qui est représentée par l’URL (partielle) spécifiée. Le résultat est renvoyé comme un fichier.

Lisez les points suivants avant d’utiliser cette commande :

- **Autorisations :** Pour récupérer un fichier, vous devez disposer de l’autorisation Télécharger/Enregistrer sur le Web sous. Par défaut, la valeur de cette autorisation est définie sur autorisée ou héritée pour tous les rôles, mais elle peut être définie par classeur ou par vue.
- **Définition d’une vue ou d’un classeur à obtenir :** vous spécifiez une vue à obtenir avec la chaîne `"/views/<workbookname>/<viewname>.<extension>"` et un classeur à obtenir avec la chaîne `"/workbooks/<workbookname>.<extension>"`. Remplacez `<workbookname>`  et `<viewname>` par les noms du classeur et affichez-les comme ils apparaissent dans l’URL lorsque vous ouvrez la vue dans un navigateur et remplacez <extension> par le type de fichier que vous souhaitez enregistrer. N’utilisez ni l’ID de session à la fin de l’URL (`?:iid=<n>`) ni le nom convivial du classeur ou de la vue.
    
    Par exemple, si vous ouvrez une vue _Regional Totals_ dans un classeur nommé _Metrics Summary_, l’URL ressemble à ce qui suit :
    
    `/views/MetricsSummary_1/RegionalTotals?:iid=1`
    
    Servez-vous de la chaîne `/views/MetricsSummary_1/RegionalTotals.<extension>` pour obtenir la vue.
    
    Servez-vous de la chaîne `/workbooks/MetricsSummary_1.<extension>` pour obtenir le classeur.
    
    Lors du téléchargement de classeurs et de vues à partir de Tableau Cloud, le contenu du fichier .twb ou .twbx est stocké en texte brut. Toutes les données, y compris les valeurs de filtre qui peuvent donner des indices sémantiques sur les données, seront lisibles par toute personne qui ouvre le fichier.
- **Extension du fichier :** l’URL doit contenir une extension de fichier. L’extension détermine le type de fichier généré. Pour une vue, vous pouvez utiliser les formats PDF, PNG ou CSV (données résumées uniquement). Un classeur Tableau est enregistré au format TWB s’il se connecte à une source de données publiées ou s’il utilise une connexion en direct. Il est enregistré au format TWBX s’il se connecte à un extrait de données.
    
    **Remarque :** si vous téléchargez une vue sur un fichier PDF ou PNG, et si vous incluez un paramètre `--filename` portant l’extension .pdf ou .png, vous n’avez pas besoin d’inclure une extension .pdf ou .png dans l’URL.
- **Nom et emplacement du fichier sauvegardé** (facultatif) : Le nom spécifié pour l’option `--filename` doit inclure une extension. Si vous ne fournissez pas de nom ni d’extension de fichier, ceux-ci seront obtenus à partir de la chaîne URL. Si vous ne définissez pas d’emplacement, le fichier est sauvegardé dans le répertoire de travail courant. Vous pouvez également spécifier un chemin absolu ou relatif au répertoire de travail courant.
- **taille PNG** (facultatif) : Si le fichier enregistré est au format PNG, vous pouvez en spécifier la taille, en pixels, dans l’URL.

**Effacement du cache pour utiliser des données en temps réel**

Vous pouvez éventuellement ajouter le paramètre URL `?:refresh=yes` pour forcer une requête de rafraîchissement des données au lieu de demander les résultats du cache. Si vous utilisez tabcmd avec votre propre script, l’utilisation intensive de la commande `refresh`peut avoir un impact négatif sur les performances. Il est recommandé d’utiliser la commande `refresh` uniquement lorsque vous avez besoin des données en temps réel—par exemple, sur un tableau de bord unique au lieu d’un classeur entier.

**Exemples**

_Vues_

`tabcmd get "/views/Sales_Analysis/Sales_Report.png" --filename "Weekly-Report.png"`

`tabcmd get "/views/Finance/InvestmentGrowth.pdf" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth.csv"`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:size=640,480" -f growth.png`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:refresh=yes" -f growth.png`

_Classeurs_

`tabcmd get "/workbooks/Sales_Analysis.twb" -f "C:\Tableau_Workbooks\Weekly-Reports.twb"`

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## login

**Important :** tabcmd 1.0 ne prend pas en charge l’authentification multifacteur (AMF). Pour utiliser tabcmd avec Tableau Cloud, utilisez [Tableau tabcmd 2.0](https://tableau.github.io/tabcmd) (nouvelle fenêtre). Pour plus d’informations sur Tableau Cloud et l’AMF, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_security_mfa.htm).

Connecte un utilisateur Tableau Cloud.

Utilisez les options générales `--server`, `--site`, `--username` et `--password` pour créer une session.

**Remarque :** lorsque vous utilisez la commande **tabcmd login**, vous ne pouvez pas utiliser l’authentification unique SAML (SSO), même si votre site est configuré pour utiliser SAML. Pour vous connecter, vous devez fournir le nom d’utilisateur et le mot de passe d’un utilisateur qui a été créé sur votre site. Vous disposerez des autorisations de l’utilisateur Tableau Cloud sous lequel vous êtes connecté.

Si vous souhaitez vous connecter à l’aide des mêmes renseignements que ceux utilisés pour créer une session, spécifiez simplement l’option `--password`. Le serveur et le nom d’utilisateur stockés dans le témoin seront utilisés.

Si le serveur utilise un port autre qu’un port 80 (par défaut), il faudra indiquer le port.

Vous n’avez besoin de l’option `--site` (`-t`) que si le serveur exécute plusieurs sites et que vous êtes connecté à un site autre que le site Par défaut. Si vous n’en fournissez pas, un mot de passe vous sera demandé. Si l’option `--no-prompt` est spécifiée et qu’aucun mot de passe n’est fourni, la commande échoue.

Une fois connecté, la session reste ouverte jusqu’à son expiration sur le serveur ou jusqu’à l’exécution de la commande `logout`.

**Exemple**

Se connecter au site Tableau Cloud à l’aide de l’ID de site spécifié :

`tabcmd login -s https://prod-useast-b.online.tableau.com -t siteID -u user@email.com -p password`

### Options

`-s`, `--server`

Si vous exécutez la commande depuis un ordinateur Tableau Server qui se trouve sur votre réseau, vous pouvez utiliser `http://localhost`. Sinon, spécifiez l’URL de l’ordinateur, telle que `http://bigbox.myco.com` ou `http://bigbox`.

Si le serveur utilise SSL, vous devrez spécifier `https://` dans l’URL de l’ordinateur.

Pour Tableau Cloud, spécifiez l’URL complète, y compris le module sur lequel votre site est déployé. Par exemple : `https://prod-useast-b.online.tableau.com`.

`-t`, `--site`

Utilisez cette option si le serveur dispose de plusieurs sites et que vous êtes connecté à un site autre que le site par défaut.

L’ID de site est utilisé dans l’URL pour identifier le site de manière unique. Par exemple, un site nommé West Coast Sales peut disposer d’un ID de site west-coast-sales.

`-u`, `--username`

Nom d’utilisateur de l’utilisateur qui se connecte. Pour Tableau Cloud, le nom d’utilisateur est l’adresse de courriel de l’utilisateur.

`-p`, `--password`

Mot de passe de l’utilisateur spécifié pour `--username`. Si vous n’en fournissez pas, un mot de passe vous sera demandé.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `filename.txt` indiqué au lieu de le saisir sur la ligne de commande, pour plus de sécurité.

`-x`, `--proxy`

Utilisez-la pour spécifier le serveur proxy HTTP et le serveur (hôte :port) pour la demande tabcmd.

`--no-prompt`

Pas de demande de mot de passe. Si aucun mot de passe n’est spécifié, la commande `login` échoue.

`--cookie`

Enregistre l’ID de session lors de la connexion. Les commandes suivantes ne requièrent pas de connexion. Cette valeur est la valeur par défaut de la commande.

`--no-cookie`

N’enregistrez pas les identifiants de session après une connexion réussie. Les commandes suivantes requièrent une connexion.

`--timeout SECONDS`

Le nombre de secondes d’attente du serveur avant le traitement de la commande `login`. Par défaut : 30 secondes.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## logout

Permet de se déconnecter du serveur.

**Exemple**

`tabcmd logout`

## publish _filename.twb(x)_, _filename.tds(x)_ ou _filename.hyper_

Publie le classeur spécifié (.twb(x)), la source de données (.tds(x)) ou l’extrait de données (.hyper) sur Tableau Cloud.

Si vous publiez un classeur, par défaut, toutes les feuilles du classeur sont publiées sans nom d’utilisateur ni mot de passe de base de données.

Les autorisations initialement attribuées au classeur ou à la source de données sont copiées du projet dans lequel le fichier est publié. Les autorisations pour la ressource publiée peuvent être modifiées une fois le fichier publié. 

Si le classeur contient des filtres utilisateur, l’une des options de miniatures doit être spécifiée.

**Remarque :** La publication de sources de données étendues ou composées à l’aide de tabcmd n’est pas prise en charge à ce stade. Si vous publiez un classeur ou un fichier de source de données composé à l’aide de tabcmd, il ne sera pas correctement lié à ses parents sur le serveur.

**Exemple**

`tabcmd publish "analysis_sfdc.hyper" -n "Sales Analysis"   --oauth-username "user-name" --save-oauth`

Si le fichier ne se trouve pas dans le même répertoire que tabcmd, indiquez le chemin complet du fichier.

**Exemple**

`tabcmd publish "\\computer\volume\Tableau Workbooks\analysis_sfdc.hyper" -n "Sales Analysis" --oauth-username "username" --save-oauth`

### Options

`-n`, `--name`

Nom du classeur ou de la source de données sur le serveur. Par défaut, le classeur, la source de données ou l’extrait de données portera le même nom que le fichier dont il est tiré.

`-o`, `--overwrite`

Ecrase le classeur, la source de données ou l’extrait de données si ceux-ci existent déjà sur le serveur.

`-r`, `--project`

Publie le classeur, la source de données ou l’extrait de données dans le projet spécifié. Si aucun projet n’est spécifié, le classeur est publié dans le projet "Par défaut".

`--parent-project-path`

Spécifie le nom du projet parent pour le projet imbriqué tel que spécifié avec l’option `-r`. Par exemple, pour spécifier un projet appelé « Nested » existant dans un projet « Main », utilisez la syntaxe suivante : `--parent-project-path "Main" -r "Nested"`.

`--db-username`

Utilisez cette option pour publier un nom d’utilisateur de base de données avec le classeur, la source de données ou l’extrait de données.

Si vous vous connectez aux données via une connexion ou un jeton d’accès OAuth protégé, utilisez plutôt l’option `--oauth-username`.

`--db-password`

Utilisez cette option pour publier un mot de passe de base de données avec le classeur, la source de données ou l’extrait.

`--save-db-password`

Enregistre le mot de passe de base de données fourni sur le serveur.

`--oauth-username`

Adresse de courriel du compte utilisateur. Connecte l’utilisateur par une connexion OAuth préconfigurée, si l’utilisateur a enregistré un jeton d’accès pour la source de données dans le nuage spécifiée dans `--name`. Les jetons d’accès sont gérés dans les préférences de l’utilisateur.

Pour les connexions OAuth existantes à la source de données, utilisez cette option plutôt que `--db-username` et `--db-password`.

`--save-oauth`

Enregistre les informations d’identification spécifiées par `--oauth-username` comme données d’identification intégrées à la source de données ou au classeur publié.

Par conséquent, lorsque le publicateur ou l’administrateur du serveur se connecte au serveur et modifie la connexion pour ce classeur ou cette source de données, les paramètres de connexion présentent ces informations d’identification OAuth comme intégrées au contenu.

Si vous souhaitez programmer des actualisations d’extraits après la publication, vous devez inclure cette option avec `--oauth-username`. Cela revient à utiliser la commande `--save-db-password` avec une connexion de base de données traditionnelle.

`--thumbnail-username`

Si le classeur contient des filtres utilisateur, les miniatures seront générées en fonction de ce que peut voir l’utilisateur spécifié. Ne peut être spécifié lorsque l’option `--thumbnail-group` est définie.

`--thumbnail-group`

Si le classeur contient des filtres utilisateur, les miniatures seront générées en fonction de ce que peut voir le groupe spécifié. Ne peut être spécifié lorsque l’option `--thumbnail-username`est définie.

`--tabbed`

Lorsqu’un classeur avec des vues présentant des onglets est publié, chaque feuille devient un onglet dont les observateurs peuvent se servir pour naviguer dans le classeur. Notez que ce paramètre remplace la sécurité au niveau des feuilles.

`--append`

Ajoutez le fichier de l’extrait à la source de données existante.

`--replace`

Utilisez le fichier de l’extrait pour remplacer la source de données existante.

`--disable-uploader`

Désactivez l’outil de téléversement de fichier incrémentiel.

`--restart`

Redémarrez le téléversement du fichier.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## refreshextracts _workbook-name_ ou _datasource-name_

Effectue une actualisation complète ou incrémentielle d’extraits appartenant au classeur ou à la source de données spécifié.

Cette commande utilise le nom du classeur ou de la source de données tel qu’il apparaît sur le serveur, et non le nom de champ lors de sa publication. Seul un administrateur ou le propriétaire du classeur ou de la source de données est autorisé à effectuer cette opération.

**Remarques :** 

- cette méthode échouera et entraînera une erreur si votre administrateur de serveur a désactivé le paramètre **RunNow** pour le site. Pour plus d’informations, consultez [Paramètres Tableau Server](https://help.tableau.com/current/server/fr-ca/maintenance_set.htm).
- Vous pouvez utiliser la commande tabcmd pour actualiser les sources de données prises en charge qui sont hébergées dans le nuage. Par exemple, SQL Server, MySQL, PostgreSQL sur une plateforme de nuage; Google Analytics; etc.
- Pour actualiser les données sur site avec tabcmd, la source de données doit être d’un type qui peut être configuré pour les [programmations recommandées](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm) Tableau Bridge. Pour toutes les autres sources de données qui se connectent aux données sur site, vous pouvez utiliser Bridge ou l’utilitaire d’extraction de données à la ligne de commande. Pour en savoir plus, consultez [Utiliser Tableau Bridge pour garder les données à jour](https://help.tableau.com/current/online/fr-ca/qs_refresh_local_data.htm) et [Automatiser les tâches d’actualisation des extraits à la ligne de commande](https://help.tableau.com/current/online/fr-ca/to_refresh_extract_commandline.htm)

**Exemples**

tabcmd refreshextracts --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --parent-project-path "Main" --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --workbook "My Workbook"

tabcmd refreshextracts --url SalesAnalysis

tabcmd refreshextracts --workbook "My Workbook" --addcalculations

tabcmd refreshextracts --datasource sales\_ds --removecalculations

### Options

`--incremental`

Exécute l’opération d’actualisation incrémentielle.

`--synchronous`

Ajoute l’opération d’actualisation complète à la file d’attente utilisée par le processus de gestionnaire de processus en arrière-plan afin qu’elle soit exécutée aussitôt que le gestionnaire de processus en arrière-plan sera disponible. Si le processus de gestionnaire de processus en arrière-plan est disponible, l’opération s’exécute immédiatement. L’opération d’actualisation apparaît dans le rapport des tâches en arrière-plan.

Pendant une actualisation synchrone, `tabcmd` maintient une connexion en direct avec le serveur pendant que l’opération d’actualisation est en cours, avec interrogation à chaque seconde jusqu’à ce que le travail en arrière-plan soit terminé.

**Remarque :** l’option `--synchronous` n’est pas disponible pour les sources de données actualisées avec Tableau Bridge.

`--workbook`

Nom du classeur contenant les extraits à actualiser. Si le nom du classeur comporte des espaces, placez-le entre guillemets.

`--datasource`

Nom de la source de données contenant les extraits à actualiser.

`--project`

Utilisez cette option avec `--workbook` ou `--datasource` afin d’identifier un classeur ou une source de données dans un projet autre que _Par défaut_. Si aucun nom n’est spécifié, le projet Par défaut est utilisé.

`--parent-project-path`

Spécifie le nom du projet parent pour le projet imbriqué tel que spécifié avec l’option `--project`.

Par exemple :

- Pour spécifier un projet appelé « Nested » existant dans un projet « Main », utilisez la syntaxe suivante :
- \--parent-project-path "Main" --project "Nested"
- Pour spécifier un projet appelé « Nested2 » imbriqué dans le cadre du projet « Nested » :
- \--parent-project-path "Main/Nested" --project "Nested2"

`--url`

Nom du classeur tel qu’il apparaît dans l’URL. Le nom URL d’un classeur publié en tant que « Sales Analysis » est « SalesAnalysis ».

`--addcalculations`

Utilisez avec `--workbook` pour matérialiser les calculs dans l’extrait intégré du classeur, ou `--datasource` pour matérialiser les calculs dans la source de données d’un extrait. Ajoute l’opération à la file d’attente utilisée par le processus de gestionnaire de processus en arrière-plan. Si un processus de gestionnaire de processus en arrière-plan est disponible, l’opération s’exécute immédiatement. Cette opération apparaît dans la vue administrative [Tâches en arrière-plan pour les extraits](https://help.tableau.com/current/online/fr-ca/adminview_backgrnd.htm) .

`--removecalculations`

Utilisez avec `--workbook` ou `--datasource` pour supprimer les calculs qui étaient précédemment matérialisés. Ajoute l’opération à la file d’attente utilisée par le processus de gestionnaire de processus en arrière-plan. Si un processus de gestionnaire de processus en arrière-plan est disponible, l’opération s’exécute immédiatement. Cette opération apparaît dans la vue administrative [Tâches en arrière-plan pour les extraits](https://help.tableau.com/current/online/fr-ca/adminview_backgrnd.htm) .

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## removeusers _group-name_

Supprime les utilisateurs du groupe spécifié.

**Exemple**

`tabcmd removeusers "Development" --users "users.csv"`

### Options

`--users`

Supprimez du groupe spécifié les utilisateurs qui se trouvent dans le fichier `.csv` donné. Le fichier doit se composer d’une liste simple avec un nom d’utilisateur par ligne.

`--[no-]complete`

Requiert que toutes les lignes soient valides pour que les modifications prennent effet. Sinon, `--complete` est utilisé.

Options globales

Les options suivantes sont utilisées par les commandes `tabcmd`. Les options `--server`, `--user` et `--password` sont requises au moins une fois pour démarrer une session. Un jeton d’authentification est enregistré de sorte que les commandes suivantes puissent être exécutées sans inclure ces options. Ce jeton reste valide pendant cinq minutes après la dernière commande l’ayant utilisé.

`-h`, `--help`

Affiche l’aide de la commande.

**Remarque :** certaines commandes répertoriées peuvent ne pas s’appliquer lorsque vous utilisez tabcmd avec Tableau Cloud.

`-s`, `--server`

L’URL Tableau Cloud, qui est requise au moins une fois pour démarrer la session.

`-u`, `--user`

Le nom d’utilisateur Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`-p`, `--password`

Le mot de passe Tableau Cloud, qui est requis au moins une fois pour démarrer une session.

`--password-file`

Permet d’enregistrer le mot de passe dans le fichier `.txt` indiqué au lieu de le saisir sur la ligne de commande pour plus de sécurité.

`-t`, `--site`

Indique que la commande s’applique au site spécifié par l’ID du site Tableau Cloud, entouré de guillemets simples ou doubles. Utilisez cette option si l’utilisateur spécifié est associé à plusieurs sites. L’ID de site est sensible à la casse lors de l’utilisation d’un jeton d’authentification mis en cache. Si la casse n’est pas respectée, il se peut qu’on vous demande un mot de passe même si le jeton est encore valide.

`--no-prompt`

Lorsque cette option est spécifiée, la commande ne demande pas de mot de passe. Si aucun mot de passe valide n’est fourni, la commande échoue.

`--[no-]cookie`

Lorsque cette option est spécifiée, l’ID de session est enregistré lors de la connexion afin que les commandes suivantes n’aient pas à se connecter. Utilisez le préfixe `no-` pour ne pas enregistrer l’ID de session. Par défaut, la session est enregistrée.

`--timeout`

Permet d’attendre le nombre spécifié de secondes afin que le serveur termine le traitement de la commande. Par défaut, le processus attendra que le serveur réponde.

`--`

Spécifie la fin des options à la ligne de commande. Vous pouvez utiliser `--` pour indiquer à `tabcmd` que tout élément suivant `--` ne doit pas être interprété comme un réglage d’option et peut au lieu de cela être interprété comme une valeur pour la commande. Cette fonction est utile si vous avez besoin de spécifier une valeur dans la commande qui inclut un tiret. L’exemple suivant vous montre comment vous pouvez utiliser `--` dans une commande `tabcmd`, où `-430105/Sheet1` est une valeur requise pour la commande `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

**Conseil** : pour les commandes Tabcmd 1.0 disponibles pour Tableau Server, consultez [Commandes tabcmd](https://help.tableau.com/current/server/fr-ca/tabcmd_cmd.htm).