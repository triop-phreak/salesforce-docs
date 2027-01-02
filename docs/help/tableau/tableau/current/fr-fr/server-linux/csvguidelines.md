---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e7be78343e2bd8ef3da491d4a080f5b25409ffe2665f694160058a861b07c36
title: Recommandations relatives au fichier d’importation CSV
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/csvguidelines.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2b7c0833cd278873564773b58eee980d2c3c9b3b6d4c80de272421d8b4ca1ec
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Passer au contenu principal](#main-content)

# Recommandations relatives au fichier d’importation CSV

Vous pouvez ajouter des utilisateurs en bloc en créant un fichier CSV (valeurs séparées par des virgules) qui contient les informations utilisateur, puis en l’important. Vous pouvez inclure des attributs dans le fichier CSV, comme le niveau de licence et l’accès à la publication, afin de les appliquer aux utilisateurs au moment où vous les importez.

Cette rubrique couvre les détails du fichier CSV lui-même. Pour importer des utilisateurs à l’aide du fichier CSV, vous pouvez :

- Utiliser les pages d’administration de serveur ou de site. Pour plus d’informations, consultez [Importer des utilisateurs](https://help.tableau.com/current/server-linux/fr-fr/users_import.htm).
- Utiliser l’utilitaire `tabcmd`. Pour plus d’informations, consultez [createsiteusers nomfichier.csv](https://help.tableau.com/current/server-linux/fr-fr/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).

Vous pouvez importer des utilisateurs au niveau du site ou du serveur. Si vous importez des utilisateurs sur le serveur (pas sur un site spécifique), les utilisateurs ne sont pas affectés à un site et sont importés en tant que Unlicensed.

**Remarque :** sauf indication contraire, les recommandations spécifiées dans cette rubrique s’appliquent à Tableau Server lorsqu’il est configuré avec ou sans [pools d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm).

## Exigences de format de fichier CSV

Le fichier CSV destiné à l’importation d’utilisateurs présente les exigences de mise en forme suivantes :

- Pas d’en-têtes de colonne. Tableau Server part du principe que chaque ligne du fichier représente un utilisateur.
- Le format UTF-8 avec l’indicateur d’ordre des octets (BOM) n’est pris en charge que lors de l’importation sur des sites. Si vous importez dans Tableau Cloud Manager, utilisez le format UTF-8 et supprimez tout BOM de vos fichiers.
    - Les codages de caractères tels que BIG-5 doivent être convertis en UTF-8. Pour ce faire, ouvrez le fichier dans un éditeur de texte et utilisez la commande Enregistrer sous.
    - Si le caractère `@` est présent dans le champ **nom d’utilisateur** pour autre chose qu’un séparateur de domaine, il doit être au format hexadécimal : `\0x40`. Par exemple, `user@fremont@mycompany.com` doit être `user\0x40fremont@mycompany.com`.

## Structure de colonnes requise dans le fichier CSV

Le fichier ne doit pas contenir de ligne d’en-tête. Il n’est pas nécessaire que toutes les colonnes soient remplies, mais la structure de colonnes requise doit être préservée en incluant tous les délimiteurs de virgules attendus.

La structure des colonnes varie selon le produit et l’outil d’importation. Assurez-vous d’utiliser la structure adaptée à votre environnement :

- **Tableau Cloud :** nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau de l’administrateur, fonctionnalité de publication, adresse e-mail
- **Tableau Cloud avec Tableau Cloud Manager (TCM) :** URL du locataire ou du site, nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau de l’administrateur, fonctionnalité de publication, adresse e-mail, type d’authentification
- **Tableau Server :** nom d’utilisateur, mot de passe, nom d’affichage, niveau de licence, niveau de l’administrateur, fonctionnalité de publication, adresse e-mail
- **Tableau Server utilisant des pool d’identités :** nom d’utilisateur, mot de passe, nom d’affichage, niveau de l’administrateur, fonctionnalité de publication, adresse e-mail, nom du pool d’identités, identificateur

Consultez la section Détails de la colonne ci-dessous pour plus d’informations sur les valeurs possibles pour chaque colonne.

> [!WARNING]
> 
> **Important :** l’ordre des colonnes est pertinent. La première colonne est traitée comme le nom d’utilisateur, la seconde comme le mot de passe, la troisième comme le nom d’affichage, et ainsi de suite, quel que soit le contenu des colonnes. Si vous omettez des valeurs pour un champ, vous devez continuer à utiliser des virgules comme délimiteurs de champs.

## Détails des colonnes pour Tableau Server

**Remarque** : si vous n’êtes pas connecté à un site spécifique et que vous importez des utilisateurs au niveau du serveur, vous ne pouvez affecter que les rôles sur le site Administrateur de serveur et Unlicensed.

Structure des colonnes pour le fichier CSV : `username, password, display name, license level, admin level, publishing capability, email address`

### Détails des colonnes 

**Username :** _obligatoire_. Le nom de l’utilisateur.

- Si le serveur est configuré pour utiliser Active Directory, cette valeur doit correspondre à un utilisateur défini dans Active Directory. Si le nom d’utilisateur n’est pas unique dans tous les domaines, vous devez inclure le domaine dans le nom d’utilisateur (par exemple, `example\Adam` ou `adam@example`).
- Si vous ajoutez des utilisateurs à un [pool d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm), vérifiez les points suivants :

- Si vous ajoutez un utilisateur à un pool d’identités qui utilise AD comme magasin d’identités, assurez-vous d’utiliser la valeur AD sAMAccountName comme nom d’utilisateur.
- Si vous ajoutez un utilisateur à un pool d’identités qui utilise LDAP comme magasin d’identités, assurez-vous d’utiliser la valeur de nom d’utilisateur LDAP comme nom d’utilisateur.

**Password :** le mot de passe de l’utilisateur. La configuration du serveur détermine si cette colonne est obligatoire ou non :

- Authentification locale : _Obligatoire_. L’entrée en vigueur du champ de mot de passe obligatoire a commencé dans Tableau Server 2024.2. Pour plus d’informations, consultez l’article (en anglais) [Un « code d’erreur=134 » inattendu se produit lors de la tentative d’ajout d’utilisateurs via tabcmd dans Tableau Server 2024.2](https://help.salesforce.com/s/articleView?id=002277940&type=1) dans la Base de connaissances.
- Active Directory : _Ignoré_. Il est recommandé de laisser cette colonne vide.

**Display name :** le nom d’affichage fait partie des informations permettant d’identifier un utilisateur sur le serveur. La configuration du serveur détermine si cette colonne est utilisée ou non :

- Authentification locale : si le nom d’affichage de l’utilisateur est déjà utilisé, Tableau Server met à jour les informations existantes de l’utilisateur avec les paramètres dans le fichier CSV.
- Active Directory : _Ignoré_. Il est recommandé de laisser cette colonne vide.

**License level :** peut être **Creator**, **Explorer**, **Viewer** ou **Unlicensed**.

- Si le niveau de licence est Creator, la fonctionnalité de publication doit être « Yes/True/1 »
- Si l’installation de votre serveur est basée sur le nombre d’utilisateurs et que l’ajout d’utilisateurs entraîne un dépassement du seuil autorisé par votre licence, les utilisateurs sont ajoutés en tant qu’utilisateurs sans licence.
- Si vous utilisez `tabcmd` et que vous spécifiez la licence, mais que l’importation d’utilisateurs entraîne un dépassement des limites de votre licence, les utilisateurs sont importés en tant qu’utilisateurs sans licence.

**Administrator level** : peut être **System**, **Site** ou **None** et détermine si l’utilisateur est importé en tant qu’administrateur.

- System = Administrateur système, Site = Administrateur de site et None = Pas un administrateur.
- Si vous n’êtes pas connecté à un site spécifique et que vous importez des utilisateurs au niveau du serveur, vous ne pouvez attribuer que les rôles Administrateur de serveur et Unlicensed.
- Si vous utilisez l’interface utilisateur Web pour importer des utilisateurs, vous pouvez définir le rôle d’administrateur sur System uniquement si vous importez le fichier au niveau du serveur (Tous les sites). Si vous êtes connecté à un site spécifique, et si la colonne Administrateur pour un utilisateur du fichier CSV est définie sur System, Tableau Server importe l’utilisateur en tant qu’administrateur de site.

**Publishing capability :** peut être **Yes/True/1** ou **No/False/0**. Si vous utilisez l’interface utilisateur Web, la fonctionnalité de publication n’est utilisée que si vous lancez l’importation au moment où vous êtes connecté à un site spécifique.

- Si le niveau de licence est Creator, la fonctionnalité de publication doit être « Yes/True/1 »
- Si le niveau de licence est Explorer, la valeur de la fonctionnalité de publication est ce qui distingue les rôles sur le site Explorer (peut publier) et Explorer
- Si le niveau de licence est Viewer ou Unlicensed, l’utilisateur ne sera pas en mesure de publier, quelle que soit la valeur de cette colonne

**Email address :** l’adresse e-mail fait partie des informations permettant d’identifier un utilisateur sur le serveur. Si l’adresse e-mail est déjà utilisée, Tableau Server met à jour les informations de l’utilisateur en fonction des paramètres figurant dans le fichier CSV.

Les colonnes laissées vides doivent toujours être délimitées par des virgules afin de préserver la structure de la colonne.

### Pools d’identités

Si vous ajoutez des utilisateurs à un pool d’identités, les colonnes suivantes sont nécessaires en plus des colonnes standards :

Structure des colonnes pour le fichier CSV : `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`

Détails supplémentaires des colonnes :

**Nom du pool d’identités :** le nom du pool d’identités auquel vous souhaitez ajouter l’utilisateur. Si vous ajoutez des utilisateurs à un pool d’identités et que vous ne spécifiez pas le nom du pool d’identités, les utilisateurs sont ajoutés au pool initial (configuré avec TSM), à savoir l’ensemble d’utilisateurs provisionnés dans TSM lors de la configuration de Tableau Server.

**Identificateur :** l’identificateur de l’utilisateur que vous souhaitez ajouter. Les identificateurs ne sont utilisés qu’à des fins de correspondance d’identité. Pour plus d’informations, voir [Noms d’utilisateur et identifiants dans Tableau](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm#usernames_identifiers).

- Authentification locale : _Facultatif_
- Active Directory ou LDAP : _Obligatoire_

#### Ajouter des utilisateurs en bloc avec des pools d’identités

Vous pouvez utiliser le processus d’importation CSV pour :

- Ajouter des utilisateurs en bloc à des pools d’identités supplémentaires. **Remarque :** vous ne pouvez pas utiliser le processus d’importation CSV pour remplacer le pool d’identités auquel appartient déjà un utilisateur par un autre pool d’identités. Si vous ajoutez un utilisateur existant avec une valeur de pool d’identités différente, il sera ajouté à ce pool d’identités supplémentaire.
- Ajoutez en bloc des identifiants pour les utilisateurs qui n’en possèdent pas encore. **Remarque :** si vous ajoutez un identifiant différent pour un utilisateur dans le même pool, il ne remplacera pas l’identifiant existant pour cet utilisateur. Au lieu de cela, un nouvel enregistrement d’identifiant sera créé pour cet utilisateur.

### Exemples d’importation de fichier CSV pour Tableau Server

> [!TIP]
> 
> **Conseil**: n’oubliez pas que la structure est la suivante : `username, password, display name, license level, admin level, publishing capability, email address`.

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
> **Conseil**: n’oubliez pas que la structure est la suivante : `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`.

L’exemple suivant montre un fichier CSV contenant les informations de deux utilisateurs qui ont été ajoutés à un pool d’identités.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki

L’exemple suivant montre un fichier CSV contenant les informations de deux utilisateurs qui ont été ajoutés à un pool d’identités supplémentaire.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors 2,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors 2,fsuzuki

L’exemple suivant montre un fichier CSV contenant les informations de deux utilisateurs sans identifiants existants.

janes,janepassword,Jane Smith,Viewer,None,yes,jsmith@myco.com,General Contractors,jwang  
laurar,laurapassword,Laura Rodriguez,Creator,None,no,lrodriguez@myco.com,General Contractors,jrodriguez

### Améliorer les performances pour les fichiers CSV volumineux traités par tabcmd

**Remarque :** ces paramètres s’appliquent à Tableau Server à version 2022.1 et antérieure. Le service de recherche et d’indexation qu’ils affectent est obsolète depuis la version 2022.3 et hors d’usage (complètement supprimé) dans la version 2023.3.

Un administrateur de serveur peut activer des paramètres serveur permettant d’améliorer les performances lors de l’importation de fichiers CSV volumineux à l’aide des commandes tabcmd. Vous pouvez le faire en utilisant la commande `tsm configuration set` avec les options suivantes :

- `vizportal.csv_user_mgmt.index_site_users`
- `vizportal.csv_user_mgmt.bulk_index_users`
- `searchserver.index.bulk_query_user_groups`

En résumé, ces options indexent les utilisateurs une fois le fichier CSV traité, plutôt que de les traiter un par un lorsqu’ils sont ajoutés à la base de données du serveur. Ceci permet de réduire le nombre d’appels à la base de données et de limiter la quantité de mémoire nécessaire au traitement du fichier. Ces options `tsm configuration set` s’appliquent aux commandes `tabcmd createsiteusers`, `deletesiteusers`, `addusers` et `removeusers`.

Pour une description pour ces paramètres, consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm).

## Paramètres CSV et rôles sur le site

Les paramètres de niveau de licence, d’administrateur et de publication pour un utilisateur déterminent comment le rôle sur le site d’un utilisateur est défini pendant le processus d’importation. Le récapitulatif ci-dessous montre comment les rôles sur le site doivent être capturés dans le fichier CSV.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Rôle sur le site</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Administrateur de serveur </b></p><p><i>Ce rôle n’est valide que si vous importez des utilisateurs tout en gérant le serveur (à savoir, si vous n’êtes pas connecté à un site spécifique). </i></p></td><td>Tout rôle, mais le rôle sur le site Administrateur de serveur utilise toujours une licence Creator s’il y a en a une de disponible. S’il n’y a pas de licence Creator disponible, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/unlicensed.htm" class="xref">Résoudre les problèmes de licence</a> pour savoir comment Tableau Server traite ce problème.</td><td>System</td><td>True</td></tr><tr><td><p><b>Administrateur de site - Creator</b> ou <b>Administrateur de site - Explorer</b></p><p><i>Ces rôles ne sont valides que si vous importez des utilisateurs en étant connecté à un site spécifique.</i></p></td><td>Creator ou Explorer</td><td>Site</td><td>True</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>True</td></tr><tr><td><b>Explorer (peut publier)</b></td><td>Explorer</td><td>None</td><td>True</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>False</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>False</td></tr><tr><td><b>Unlicensed</b></td><td>Unlicensed</td><td>None</td><td>False</td></tr></tbody></table>