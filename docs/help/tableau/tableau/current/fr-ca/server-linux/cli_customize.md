---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5f73edbb66ff76d8df9d0f781283efe6be701d9d17e91ad63fd6543bbd3d795
title: tsm customize
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3a9458a5eee43f8291f01016659f1552b97fdad3b8be5397e5ac9dcac4ed33d
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[Passer au contenu principal](#main-content)

# tsm customize

Vous pouvez utiliser la commande `tsm customize` pour personnaliser l’expérience du navigateur client de Tableau Server.

![Page Explorer de Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/custom_namelogo.png)

| Logo | Indicateur d’option | Taille minimale/taille maximale, en pixels | Taille recommandée, en pixels |
| --- | --- | --- | --- |
| **A** - Logo de l’onglet Fenêtre | ne peut pas être modifié | ne peut pas être modifié | ne peut pas être modifié |
| **B** - Nom du serveur | `--server-name` | ne s’applique pas | ne s’applique pas |
| **C** - Logo d’en-tête | `--header-logo` | 32 par 32 min, 160 par 160 max | 48 par 48 |
| **Non affiché** - Logo de connexion | `--signin-logo` | 3000 par 3000 max |   |
| Logo d’en-tête/Logo de connexion | `--logo` | 32 par 32 min, 160 par 160 max | 48 par 48 |
| **Non affiché** - Logo affiché lorsque le volet de navigation est minimisé | `--compact-logo` | 32 par 32 max | 32 par 32 |

Les fichiers image que vous utilisez devraient être au format GIF, JPEG ou PNG.

Les couleurs d’arrière-plan sur l’en-tête et la page de connexion ne sont pas identiques. Si vous utilisez la même image pour les deux emplacements (si vous utilisez l’option `--logo` par exemple), votre logo peut avoir un aspect différent selon l’endroit où il apparaît dans l’interface serveur.

Dans le cadre de votre plan de récupération après sinistre, nous vous recommandons de conserver une sauvegarde des fichiers d’images de personnalisation dans un emplacement sûr hors de Tableau Server. Les fichiers d’image que vous ajoutez à Tableau Server seront stockés et distribués sur d’autres nœuds par le service des fichiers client. Toutefois, les fichiers ne sont pas stockés dans un format récupérable. Consultez [Service des fichiers client Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_process_cfs.htm).

### Synopsis

`tsm customize [options] [global options]`

Après avoir exécuté la commande `customize`, vous devez exécuter la commande suivante pour appliquer les modifications :

`tsm pending-changes apply`

### Options

**Remarque :** utilisez le chemin d’accès et le nom du fichier image ne doit pas contenir d’espaces.

\--compact-logo <path-to-logo>

Facultatif.

Spécifiez le chemin d’accès du fichier image qui s’affichera lorsque la taille du volet de navigation est réduite. La taille maximale (et optimale) est de 32 par 32 pixels.

\--header-logo </path/to->

Facultatif.

Spécifiez le chemin d’accès du fichier image qui s’affichera uniquement dans l’en-tête.

\--logo <path-to-logo>

Facultatif.

Chemin d’accès d’un seul fichier image qui s’affichera à la fois pour l’en-tête et la fenêtre de connexion.

\--restore-defaults

Facultatif.

Réinitialisez toutes les options de personnalisation à leur état d’installation par défaut.

\--server-name <server\_name>

Facultatif.

Nom du serveur qui apparaît dans l’onglet Navigateur, les infobulles et les messages.

\--signin-logo <path-to-logo>

Facultatif.

Spécifiez le chemin d’accès du fichier image qui s’affichera uniquement pour la fenêtre de connexion.

## Options globales

\-h, --help

Facultatif.

Affichez l’aide de la commande.

\-p, --password <password>

Requis, en même temps que `-u` ou `--username` si aucune session n’est active.

Spécifiez le mot de passe de l’utilisateur spécifié dans `-u` ou `--username`.

Si le mot de passe inclut des espaces ou des caractères spéciaux, mettez-le entre guillemets :

`--password 'my password'`

\-s, --serveur https://<hostname>:8850</hostname>

Facultatif.

Utilisez l’adresse spécifiée pour Tableau Services Manager. L’URL doit commencer par `https`, inclure le port 8850 et utiliser le nom de serveur, et non l’adresse IP. Par exemple, `https://<tsm_hostname>:8850`. Si aucun serveur n’est spécifié, `https://<localhost | dnsname>:8850` est présupposé.

\--trust-admin-controller-cert

Facultatif.

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server-linux/fr-ca/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.