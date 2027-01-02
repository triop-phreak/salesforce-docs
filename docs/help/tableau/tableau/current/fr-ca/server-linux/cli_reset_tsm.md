---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6aca9bfa73b9a1e58e1cc0398e3461457c6d86af128c0a78a222269bc53a2483
title: tsm reset
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 237abc0bf0864d38a69ed8152a8b10638f93b87938e2cf05c158f4654f974f85
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Passer au contenu principal](#main-content)

# tsm reset

Utilisez la commande `tsm reset` pour effacer l’utilisateur administrateur initial afin de pouvoir en entrer un nouveau. Après avoir exécuté `tsm reset`, vous devez exécuter à nouveau la commande `tabcmd [initialuser](https://help.tableau.com/current/server-linux/fr-ca/tabcmd_cmd.htm#initialu)` pour créer un nouvel administrateur initial. Le nouveau nom ne peut pas être le même nom d’utilisateur que le précédent utilisateur administrateur.

Pour utiliser l’utilisateur administrateur initial existant :

1. Exécutez `tsm reset` pour réinitialiser l’utilisateur initial existant.
2. Exécutez `tabcmd initialuser` pour créer un nouvel administrateur initial.
3. Exécutez `tsm reset` pour réinitialiser le nouvel utilisateur administrateur.
4. Exécutez `tabcmd initialuser` pour recréer l’administrateur initial d’origine.

Si votre entreprise utilise Active Directory ou LDAP pour le magasin d’identités Tableau, le compte et le mot de passe que vous spécifiez doivent correspondre à un compte dans le répertoire.

### Synopsis

`tsm reset[option] [global options]`

### Option

\-d,--delete-all-sessions

Facultatif.

Supprimez toutes les sessions utilisateur actives lors de la réinitialisation du serveur.

\--request-timeout <timeout in seconds>

Facultatif.

Attendez la durée spécifiée d’exécution de la commande. La valeur par défaut est 1800 (30 minutes).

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