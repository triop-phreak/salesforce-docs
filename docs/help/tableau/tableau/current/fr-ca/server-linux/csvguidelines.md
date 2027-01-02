---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6485a8c34a74116970cc98b57baa1ecdd977c5789516c0f3acfab5e314735be
title: Recommandations relatives au fichier d’importation CSV
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/csvguidelines.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fac30ca0680e4e01f4b5ffd181d4b3cc8937c324d91e035f802cddac1d538d76
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Passer au contenu principal](#main-content)

# Recommandations relatives au fichier d’importation CSV

Vous pouvez ajouter en bloc des utilisateurs en créant un fichier CSV (valeurs séparées par des virgules) contenant des informations d’utilisateur et en l’important. Vous pouvez inclure des attributs dans le fichier CSV, comme le niveau de licence et l’accès à la publication, afin de les appliquer aux utilisateurs au moment où vous les importez.

Cette rubrique aborde en détail le fichier CSV lui-même. Pour importer des utilisateurs à l’aide du fichier CSV, vous pouvez :

- Utilisez les pages d’administration de serveur ou de site. Pour plus d’informations, consultez [Importer des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_import.htm).
- Utilisez l’utilitaire `tabcmd`. Pour plus d’informations, consultez [createsiteusers nomfichier.csv](https://help.tableau.com/current/server-linux/fr-ca/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).

Vous pouvez importer des utilisateurs au niveau du site ou du serveur. Si vous importez des utilisateurs sur le serveur (pas sur un site spécifique), les utilisateurs ne sont pas affectés à un site et sont importés en tant que Unlicensed.

**Remarque :** Sauf indication contraire, les directives spécifiées dans cette rubrique s’appliquent à Tableau Server lorsqu’il est configuré avec ou sans [pools d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm).

## Exigences de format de fichier CSV

Le fichier CSV destiné à l’importation d’utilisateurs présente les exigences de mise en forme suivantes :

- Aucune en-tête de colonne. Tableau Server part du principe que chaque ligne du fichier représente un utilisateur.
- Le format UTF-8 avec l’indicateur d’ordre des octets (IOO) n’est pris en charge que lors de l’importation sur des sites. Si vous importez dans Tableau Cloud Manager, utilisez le format UTF-8 et supprimez tous les IOO de vos fichiers.
    - Les encodages de caractères tels que BIG-5 doivent être convertis en UTF-8. Pour ce faire, ouvrez le fichier dans un éditeur de texte et utilisez la commande Enregistrer sous.
    - Si le caractère `@` est présent dans le champ **nom d’utilisateur** pour un usage autre qu’un séparateur de domaine, il doit être au format hexadécimal : `\0x40`. Par exemple, `user@fremont@mycompany.com` doit être `user\0x40fremont@mycompany.com`.

## Structure des colonnes requises dans le fichier CSV

Le fichier ne doit pas contenir de ligne d’en-tête. Il n’est pas nécessaire de remplir toutes les colonnes, mais la structure des colonnes requises doit être préservée en incluant tous les virgules de séparation attendues.

La structure des colonnes varie selon le produit et l’outil d’importation. Assurez-vous d’utiliser la structure appropriée pour votre environnement :

- **Tableau Cloud :** nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau administrateur, fonctionnalité de publication, adresse de courriel
- **Tableau Cloud avec Tableau Cloud Manager (TCM) :** URI du locataire ou du site, nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau administrateur, fonctionnalité de publication, type d’authentification
- **Tableau Server :** nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau administrateur, fonctionnalité de publication, adresse de courriel
- **Tableau Server utilisant des pools d’identités :** nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau administrateur, fonctionnalité de publication, adresse de courriel, nom du pool d’identités, identifiant

Pour plus d’informations sur les valeurs possibles pour chaque colonne, consultez la section Détails des colonnes ci-dessous.

> [!WARNING]
> 
> **Important :** l’ordre des colonnes est pertinent. La première colonne est traitée comme le nom d’utilisateur, la seconde comme le mot de passe, la troisième comme le nom d’affichage, et ainsi de suite, quel que soit le contenu des colonnes. Si vous omettez des valeurs pour un champ, vous devez continuer à utiliser des virgules comme délimiteurs de champs.

## Détails des colonnes pour Tableau Server

**Remarque** : Si vous n’êtes pas connecté à un site spécifique et que vous importez des utilisateurs au niveau du serveur, vous ne pouvez affecter que les rôles sur le site Administrateur de serveur et Unlicensed.

Structure des colonnes pour le fichier CSV : `username, password, display name, license level, admin level, publishing capability, email address`

### Détails des colonnes 

**Username :** _obligatoire_. Le nom de l’utilisateur.

- Si le serveur est configuré pour utiliser Active Directory, cette valeur doit correspondre à un utilisateur défini dans Active Directory. Si le nom d’utilisateur n’est pas unique dans tous les domaines, incluez le domaine dans le nom d’utilisateur (par exemple, `example\Adam` ou `adam@example`).
- Si vous ajoutez des utilisateurs à un [pool d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm), procédez comme suit :

- Si vous ajoutez un utilisateur à un pool d’identités dont le magasin d’identités est AD, prenez soin d’utiliser la valeur AD sAMAccountName comme nom d’utilisateur.
- Si vous ajoutez un utilisateur à un pool d’identités dont le magasin d’identités est LDAP, prenez soin d’utiliser la valeur de nom d’utilisateur LDAP comme nom d’utilisateur.

**Password :** le mot de passe de l’utilisateur. Cette colonne est obligatoire ou non selon la configuration du serveur :

- Authentification locale : _Obligatoire_. Le champ de mot de passe est obligatoire depuis Tableau Server 2024.2. Pour plus d’informations, consultez l’article de connaissances [Un « errorCode=134 » inattendu s’est produit lors de la tentative d’ajout d’utilisateurs via tabcmd dans Tableau Server 2024.2](https://help.salesforce.com/s/articleView?id=002277940&type=1).
- Active Directory : _Ignoré_. Il est recommandé de laisser cette colonne vide.

**Display name** : le nom d’affichage fait partie des informations permettant d’identifier un utilisateur sur le serveur. Cette colonne est utilisée ou ne l’est pas selon la configuration du serveur :

- Authentification locale : Si le nom d’affichage de l’utilisateur est déjà utilisé, Tableau Server met à jour l’information existante de l’utilisateur en fonction des paramètres figurant dans le fichier CSV.
- Active Directory : _Ignoré_. Il est recommandé de laisser cette colonne vide.

**License level :** on distingue les types **Creator**, **Explorer**, **Viewer** ou **Unlicensed**.

- Si le niveau de licence est Creator, la fonctionnalité de publication doit être Yes/True/1
- Si l’installation de votre serveur est basée sur le nombre d’utilisateurs, et que l’ajout d’utilisateurs entraîne un dépassement du seuil autorisé par votre licence, les utilisateurs sont ajoutés en tant qu’utilisateurs sans licence.
- Si vous utilisez `tabcmd` et que vous spécifiez la licence, mais que l’importation d’utilisateurs entraîne un dépassement du seuil autorisé par votre licence, les utilisateurs sont importés avec le rôle Utilisateurs sans licence.

**Administrator level** : la valeur peut être **System**, **Site** ou **None**. Il permet de déterminer si l’utilisateur est importé en tant qu’administrateur.

- System = Administrateur de serveur, Site = Administrateur de site, None = N’est pas un administrateur.
- Si vous n’êtes pas connecté à un site spécifique et que vous importez des utilisateurs au niveau du serveur, vous ne pouvez affecter que les rôles Administrateur de serveur et Unlicensed.
- Si vous utilisez l’interface utilisateur Web pour importer des utilisateurs, vous ne pourrez définir le rôle sur le site Administrateur sur System que si vous importez le fichier au niveau du serveur (Tous les sites). Si vous êtes connecté à un site spécifique, et si la colonne Administrateur pour un utilisateur du fichier CSV est définie sur System, Tableau Server importe l’utilisateur en tant qu’administrateur de site.

**Publishing capability** : peut être définie sur **Yes/True/1** ou **No/False/0**. Si vous utilisez l’interface utilisateur Web, la fonctionnalité de publication n’est utilisée que si vous lancez l’importation au moment où vous êtes connecté à un site spécifique.

- Si le niveau de licence est Creator, la fonctionnalité de publication doit être Yes/True/1
- Si le niveau de licence est Explorer, la fonctionnalité de publication détermine le rôle sur le site entre Explorer (peut publier) et Explorer
- Si le niveau de licence est Viewer ou si l’utilisateur n’a pas de licence, l’utilisateur ne pourra pas publier, quelle que soit la valeur de cette colonne

**Email address** : l’adresse de courriel fait partie des renseignements permettant d’identifier un utilisateur sur le serveur. Si l’adresse de courriel est déjà utilisée, Tableau Server met à jour l’information de l’utilisateur en fonction des paramètres figurant dans le fichier CSV.

Les colonnes restées vides doivent tout de même être délimitées par des virgules pour préserver leur structure.

### Pools d’identités

Si vous ajoutez des utilisateurs à un pool d’identités, les colonnes suivantes sont nécessaires en plus des colonnes standard :

Structure des colonnes pour le fichier CSV : `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`

Détails supplémentaires de la colonne :

**Nom du pool d’identité :** le nom du pool d’identités auquel vous souhaitez ajouter l’utilisateur. Si vous ajoutez des utilisateurs à un pool d’identités et que vous ne spécifiez pas le nom du pool d’identités, les utilisateurs sont ajoutés au pool initial (configuré par TSM), qui est l’ensemble des utilisateurs provisionnés dans TSM lors de la configuration de Tableau Server.

**Identifiant :** l’identifiant de l’utilisateur que vous souhaitez ajouter. Les identifiants ne sont utilisés qu’à des fins de correspondance d’identité. Pour plus d’informations, consultez [Noms d’utilisateur et identifiants dans Tableau](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm#usernames_identifiers).

- Authentification locale : _Facultatif_
- Active Directory ou LDAP : _Obligatoire_

#### Ajouter des utilisateurs en bloc avec des pools d’identités

Vous pouvez utiliser le processus d’importation CSV pour :

- Ajouter des utilisateurs en bloc à des pools d’identités supplémentaires. **Remarque :** Vous ne pouvez pas utiliser le processus d’importation CSV pour remplacer le pool d’identités auquel appartient déjà un utilisateur par un autre pool d’identités. Si vous ajoutez un utilisateur existant avec une valeur de pool d’identités différente, il sera ajouté à ce pool d’identités supplémentaire.
- Ajoutez en bloc des identifiants pour les utilisateurs qui ne les possèdent pas déjà. **Remarque :** Si vous ajoutez un identifiant différent pour un utilisateur dans le même pool, il ne remplacera pas l’identifiant existant de cet utilisateur. Au lieu de cela, un nouvel enregistrement d’identifiant sera créé pour cet utilisateur.

### Exemples d’importation de fichier CSV pour Tableau Server

> [!TIP]
> 
> **Astuce** : Retenez que la structure est : `username, password, display name, license level, admin level, publishing capability, email address`.

L’exemple suivant montre un fichier CSV contenant les informations de plusieurs utilisateurs.

henryw,henrypassword,Henry Wilson,Creator,None,yes,henryw@example.com  
freds,fredpassword,Fred Suzuki,Viewer,None,no,freds@example.com  
alanw,alanpassword,Alan Wang,Explorer,Site,yes,alanw@example.com  
michellek,michellepassword,Michelle Kim,Creator,System,yes,michellek@example.com

- Si vous importez ce fichier dans le cadre de la gestion d’un site, quatre utilisateurs sont ajoutés à ce site. Le paramètre `Administrator` pour l’utilisateur Michelle est `System`. Cependant, étant donné que vous importez les utilisateurs dans un site, Tableau Server configure l’utilisateur Michelle avec le rôle sur le site Administrateur de site - Creator. Trois de ces utilisateurs possèdent l’autorisation de publication.
- Si vous importez ce fichier dans le cadre de la gestion du serveur, quatre utilisateurs sont ajoutés au serveur, mais il ne sont ajoutés à aucun site. Un seul utilisateur est importé comme administrateur de serveur, les autres sont définis avec le rôle Unlicensed.

#### Exemples de pools d’identités

> [!TIP]
> 
> **Astuce** : Retenez que la structure est : `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`.

L’exemple suivant montre un fichier CSV contenant les renseignements de deux utilisateurs ajoutés à un pool d’identités.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki

L’exemple suivant montre un fichier CSV contenant les renseignements de deux utilisateurs ajoutés à un pool d’identités supplémentaire.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors 2,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors 2,fsuzuki

L’exemple suivant montre un fichier CSV contenant les renseignements de deux utilisateurs pour lesquels il n’existe pas d’identifiants.

janes,janepassword,Jane Smith,Viewer,None,yes,jsmith@myco.com,General Contractors,jwang  
laurar,laurapassword,Laura Rodriguez,Creator,None,no,lrodriguez@myco.com,General Contractors,jrodriguez

### Améliorer les performances pour les fichiers CSV volumineux traités par tabcmd

**Remarque :** ces paramètres s appliquent à Tableau Server versions 2022.1 et antérieures. Le service de recherche et d’indexation qu’ils affectent est obsolète à partir de la version 2022.3 et retiré (supprimé complètement) dans la version 2023.3.

Un administrateur de serveur peut activer des paramètres serveur permettant d’améliorer les performances lors de l’importation de fichiers CSV volumineux à l’aide des commandes tabcmd. Vous pouvez le faire en utilisant la commande `tsm configuration set` avec les options suivantes :

- `vizportal.csv_user_mgmt.index_site_users`
- `vizportal.csv_user_mgmt.bulk_index_users`
- `searchserver.index.bulk_query_user_groups`

En résumé, ces options indexent les utilisateurs une fois le fichier CSV traité, plutôt que de les traiter un par un lorsqu’ils sont ajoutés à la base de données du serveur. Ceci permet de réduire le nombre d’appels à la base de données et de limiter la quantité de mémoire nécessaire au traitement du fichier. Ces options `tsm configuration set` s’appliquent aux commandes `tabcmd createsiteusers`, `deletesiteusers`, `addusers` et `removeusers`.

Pour une description pour ces paramètres, consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm).

## Paramètres CSV et rôles sur le site

Les paramètres de niveau de licence, d’administrateur et de publication pour un utilisateur déterminent comment le rôle sur le site d’un utilisateur est défini pendant le processus d’importation. Voici comment les rôles sur le site doivent être saisis dans le fichier CSV.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Rôle sur le site</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Administrateur de serveur </b></p><p><i>Ce rôle n’est valide que si vous importez des utilisateurs tout en gérant le serveur (c.-à-d., en étant pas connecté à un site spécifique). </i></p></td><td>Toutefois, le rôle sur le site Administrateur de serveur prend toujours une licence Creator s’il y a en a une de disponible. S’il n’y a pas de licence Creator disponible, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/unlicensed.htm" class="xref">Résoudre les problèmes de licence</a> pour savoir comment Tableau Server traite ce problème.</td><td>System</td><td>True</td></tr><tr><td><p><b>Administrateur de site - Creator</b> ou <b>Administrateur de site - Explorer</b></p><p><i>Ces rôles ne sont valides que si vous importez des utilisateurs en étant connecté à un site spécifique.</i></p></td><td>Creator ou Explorer</td><td>Site</td><td>True</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>True</td></tr><tr><td><b>Explorer (peut publier)</b></td><td>Explorer</td><td>None</td><td>True</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>False</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>False</td></tr><tr><td><b>Sans licence</b></td><td>Sans licence</td><td>None</td><td>False</td></tr></tbody></table>