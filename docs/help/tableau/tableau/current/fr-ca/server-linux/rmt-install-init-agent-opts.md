---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 791594b85218d0e601df34632e4a90526dc3b4942fb5f7214a1b63c91f468301
title: Options de script d’initialisation de l’agent RMT
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80954a3dadea5e1b7564ea04fe823c4c171aad1d56b02ec26bf52aaf0691fc8c
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Options de script d’initialisation de l’agent RMT

Une fois l’agent RMT installé, vous devez initialiser l’agent. Par défaut, le seul indicateur requis que vous devez inclure lors de l’exécution du script d’initialisation est `--accepteula`. D’autres options vous permettent de personnaliser l’installation en fonction de votre environnement et des exigences de sécurité de votre entreprise.

## Options d’initialisation de l’agent RMT

\--accepteula

Obligatoire.

Indique que vous avez lu et accepté les conditions du contrat de licence de l’utilisateur final (CLUF).

\-a <username>

Facultatif.

Ajoutez le nom d’utilisateur fourni aux groupes concernés, plutôt que celui de l’utilisateur qui exécute le script d’initialisation. Cela permet à l’utilisateur d’accéder aux ressources détenues par les groupes. Ce n’est pas la même chose que le compte d’utilisateur Exécuter en tant que.

Par défaut : l’utilisateur exécutant le script d’initialisation

\-f

Facultatif.

Ignorer les messages d’avertissement ou la vérification de la version de distribution.

\-h | -?

Facultatif.

Affiche le texte d’aide du script.

\-q

Facultatif.

Silencieux, supprimer la sortie sauf pour les erreurs et les avertissements.

\--debug

Facultatif.

Imprimer chaque commande au fur et à mesure de son exécution à des fins de débogage. Génère un grand nombre de résultats.

\--default-group=<value>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe qui autorise l’accès à l’agent RMT de Tableau. Si ce paramètre est spécifié, alors `--unprivileged-user` doit également être spécifié.

\---disable-account-creation

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Les comptes/groupes qui n’existent pas ne seront pas créés. Si ce paramètre est spécifié, alors vous devez également spécifier le paramètre `--unprivileged-user` et une combinaison du paramètre `--default-group` et/ou d’autres paramètres `--rmt-<...>-group`. L’ID utilisateur et les groupes auxquels ces paramètres font référence doivent déjà exister.

\--rmt-authorized-group=<value>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire d’installation de la base d’installation et du dossier `install_dir/prerequisites`. Si ce paramètre est spécifié, alors `--unprivileged-user` doit également être spécifié.

Valeur par défaut : "`rmtagentapp`" ou `--default-group`

\--rmt-config-group=<value>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/agent/config`. Si ce paramètre est spécifié, alors `--unprivileged-user` doit également être spécifié.

Valeur par défaut : "`rmtagentconfig`" ou `--default-group`

\--rmt-logs-group=<value>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/agent/logs`. Si ce paramètre est spécifié, alors `--unprivileged-user` doit également être spécifié.

Valeur par défaut : "`rmtagentlogs`" ou `--default-group`

\--unprivileged-user=<value>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du compte utilisateur non privilégié utilisé pour exécuter l’agent RMT de Tableau. Vous ne pouvez pas modifier le compte après l’initialisation de RMT.

Valeur par défaut : "`tabrmt-agent`"