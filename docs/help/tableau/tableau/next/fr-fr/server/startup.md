---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2099d24c384cd7f8f9abe086bc7665315c0bc77093e5469d39c4647059618ef
title: Ajouter un compte Administrateur
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/startup.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92020a083852a7be0be2ca55ac60d499e7353ae0e7beec506c5e4d004631b6b4
description: Add the initial administrator account to activate Tableau Server.
---
[Passer au contenu principal](#main-content)

# Ajouter un compte Administrateur

La dernière étape pour activer Tableau Server consiste à ajouter le compte Administrateur initial. L’administrateur pourra accéder librement au serveur ; il pourra notamment gérer les utilisateurs, les groupes et les projets.

Le serveur doit être en cours d’exécution lorsque vous créez l’utilisateur administrateur initial.

Si vous avez configuré le magasin d’identités Tableau Server de manière à utiliser LDAP ou Active Directory, l’utilisateur administratif initial que vous spécifiez doit être un compte sur le répertoire. L’utilisateur administrateur initial est généralement distinct du compte utilisateur sur l’ordinateur personnel Tableau Server que vous utilisez pour exécuter `tsm`.

Toutefois, ces comptes peuvent être les mêmes si vous avez configuré le magasin d’identités Tableau Server de manière à utiliser Active Directory et que l’utilisateur administrateur initial est membre du groupe Administrateur local sur l’ordinateur Tableau Server.

## Conditions préalables

Avant de poursuivre avec les procédures décrites dans cette rubrique, vérifiez que les conditions préalables suivantes sont remplies comme décrit dans [Installer et configurer Tableau Server](https://help.tableau.com/v0.0/server/fr-fr/install_config_top.htm) :

- [Installer TSM](https://help.tableau.com/v0.0/server/fr-fr/setup.htm)
- [Activer et enregistrer Tableau Server](https://help.tableau.com/v0.0/server/fr-fr/activate.htm)
- [Configurer les paramètres du nœud initial](https://help.tableau.com/v0.0/server/fr-fr/config_general.htm)

Une fois l’initialisation de Tableau Server terminée, le programme d’installation affiche une page permettant de créer l’administrateur Tableau Server.

- Si vous avez configuré un magasin d’identités local lors de l’installation, spécifiez le nom et le mot de passe que vous souhaitez utiliser.
- Si vous avez configuré un magasin d’identités LDAP ou Active Directory lors de l’installation, vous devez spécifiez un compte utilisateur appartenant au répertoire.
- La valeur `username` ne peut pas inclure un arobase (@) à moins que le suffixe du nom d’utilisateur ne corresponde au domaine principal de Tableau Server. Par exemple, si Tableau Server se connecte au domaine « myco.com », il n’est pas possible d’utiliser un nom d’utilisateur « user@example.com@myco.com ».

Si vous effectuez une installation à distance, vous devez vous connecter à TSM sur l’ordinateur physique sur lequel Tableau Server est installé, ou vous pouvez vous connecter à distance à l’ordinateur et exécuter la commande tabcmd [initialuser](https://help.tableau.com/v0.0/server/fr-fr/tabcmd_cmd.htm#initialu) depuis un interpréteur.

Vous devez créer un compte administrateur initial pour Tableau Server.

- Si vous avez configuré un magasin d’identités local lors de l’installation, spécifiez le nom et le mot de passe que vous souhaitez utiliser.
- Si vous avez configuré un magasin d’identités LDAP ou Active Directory lors de l’installation, vous devez spécifiez un compte utilisateur appartenant au répertoire.
- La valeur `username` ne peut pas inclure un arobase (@) à moins que le suffixe du nom d’utilisateur ne corresponde au domaine principal de Tableau Server. Par exemple, si Tableau Server se connecte au domaine « myco.com », il n’est pas possible d’utiliser un nom d’utilisateur « user@example.com@myco.com ».

Pour créer l’utilisateur initial, exécutez la commande `tabcmd` suivante :

`tabcmd initialuser --server http://localhost --username "<new-admin-username>"`

Par exemple :

`tabcmd initialuser --server http://localhost --username "tableau-admin"`

Si vous exécutez le protocole HTTP sur un port autre que 80, indiquez le port après le nom d’hôte, par exemple : `--server http://localhost:8080`.

Après l’exécution de la commande, l’interpréteur vous invite à saisir un mot de passe d’administration.

## Étapes suivantes

Après avoir créé le compte d’administrateur Tableau Server, continuez votre déploiement en parcourant les rubriques de configuration dans [Tâches postérieures à l’installation](https://help.tableau.com/v0.0/server/fr-fr/config_post_install.htm).