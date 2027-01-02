---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8325b4387df4e0caa4cf282dcdc090866a5f71b1eb7cb216022e25932c31aea1
title: Ajouter un compte Administrateur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/startup.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1195f69110b82b028660183933546f600e261b0ee29a2a232166794bb063cd38
description: Add the initial administrator account to activate Tableau Server.
---
[Passer au contenu principal](#main-content)

# Ajouter un compte Administrateur

La dernière étape pour activer Tableau Server consiste à ajouter le compte Administrateur initial. L’administrateur pourra accéder librement au serveur ; il pourra notamment gérer les utilisateurs, les groupes et les projets.

Le serveur doit être en cours d’exécution lorsque vous créez l’utilisateur administrateur initial.

Si vous avez configuré le magasin d’identités Tableau Server de manière à utiliser LDAP ou Active Directory, l’utilisateur administratif initial que vous spécifiez doit être un compte sur le répertoire. L’utilisateur administrateur initial est généralement distinct du compte utilisateur sur l’ordinateur personnel Tableau Server que vous utilisez pour exécuter `tsm`.

Toutefois, ces comptes peuvent être les mêmes si vous avez configuré le magasin d’identités Tableau Server de manière à utiliser LDAP ou Active Directory et que l’utilisateur administrateur initial est membre du groupe `tsmadmin` sur l’ordinateur Tableau Server.

## Conditions préalables

Avant de poursuivre avec les procédures décrites dans cette rubrique, vérifiez que les conditions préalables suivantes sont remplies comme décrit dans [Installer et configurer Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/install_config_top.htm) :

- [Installer et initialiser TSM](https://help.tableau.com/current/server-linux/fr-fr/setup.htm)
- [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/activate.htm)
- [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server-linux/fr-fr/config_general.htm)

Une fois l’initialisation de Tableau Server terminée, le programme d’installation affiche une page permettant de créer l’administrateur Tableau Server.

- Si vous avez configuré un magasin d’identités local lors de l’installation, spécifiez le nom et le mot de passe que vous souhaitez utiliser.
- Si vous avez configuré un magasin d’identités LDAP ou Active Directory lors de l’installation, vous devez spécifiez un compte utilisateur appartenant au répertoire.
- La valeur `username` ne peut pas inclure un arobase (@) à moins que le suffixe du nom d’utilisateur ne corresponde au domaine principal de Tableau Server. Par exemple, si Tableau Server se connecte au domaine « myco.com », il n’est pas possible d’utiliser un nom d’utilisateur « user@example.com@myco.com ».

Si vous effectuez une installation à distance, vous devez vous connecter à TSM sur l’ordinateur physique sur lequel Tableau Server est installé, ou vous pouvez vous connecter à distance à l’ordinateur et exécuter la commande tabcmd [initialuser](https://help.tableau.com/current/server-linux/fr-fr/tabcmd_cmd.htm#initialu) depuis un interpréteur.

Vous devez créer un compte administrateur initial pour Tableau Server.

- Si vous avez configuré un magasin d’identités local lors de l’installation, spécifiez le nom et le mot de passe que vous souhaitez utiliser.
- Si vous avez configuré un magasin d’identités LDAP ou Active Directory lors de l’installation, vous devez spécifiez un compte utilisateur appartenant au répertoire.
- La valeur `username` ne peut pas inclure un arobase (@) à moins que le suffixe du nom d’utilisateur ne corresponde au domaine principal de Tableau Server. Par exemple, si Tableau Server se connecte au domaine « myco.com », il n’est pas possible d’utiliser un nom d’utilisateur « user@example.com@myco.com ».

Pour créer l’utilisateur initial, exécutez la commande `tabcmd` suivante :

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

Par exemple :

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

Si vous exécutez le protocole HTTP sur un port autre que 80, indiquez le port après le nom d’hôte, par exemple : `--server http://localhost:8080`.

Après l’exécution de la commande, l’interpréteur vous invite à saisir un mot de passe d’administration.

## Étapes suivantes

Après avoir créé le compte d’administrateur Tableau Server, continuez votre déploiement en parcourant les rubriques de configuration dans [Tâches postérieures à l’installation](https://help.tableau.com/current/server-linux/fr-fr/config_post_install.htm).

**Important** : vous devez installer les pilotes PostgreSQL si vous souhaitez utiliser les vues administratives intégrées. Vous trouverez des liens vers les pilotes et des instructions d’installation pour tous les connecteurs pris en charge dans la [page Téléchargement des pilotes](https://www.tableau.com/fr-fr/support/drivers).