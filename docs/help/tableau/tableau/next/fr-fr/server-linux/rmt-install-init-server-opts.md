---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3002204210ac996ed5b09ebd88d47c0712f7e8be296aa72bacf5a53a7a97e1e
title: Options de script d’initialisation du Serveur RMT
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 575f4206ec872bb2dcc78b6b1fbb14831b1ecccff7577aaa1d1bcb9f28832d80
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Options de script d’initialisation du Serveur RMT

Après avoir installé le Serveur RMT, vous devez le initialiser. Par défaut, le seul indicateur requis que vous devez inclure lors de l’exécution du script d’initialisation est `--accepteula`. D’autres options vous permettent de personnaliser l’installation en fonction de votre environnement et des exigences de sécurité de votre entreprise.

\--accepteula

Obligatoire.

Indique que vous avez lu et accepté les termes du contrat de licence utilisateur final (EULA).

\-a <username>

Facultatif.

Ajoutez le nom d’utilisateur fourni aux groupes appropriés, au lieu de l’utilisateur exécutant le script d’initialisation. L’utilisateur peut ainsi accéder aux ressources appartenant aux groupes. Ce n’est pas la même chose que le compte Exécuter en tant qu’utilisateur.

Par défaut : l’utilisateur exécutant le script d’initialisation

\-f

Facultatif.

Ignorer les messages d’avertissement ou la vérification de la version de distribution.

\-h | -?

Facultatif.

Affiche le texte d’aide du script.

\-q

Facultatif.

Silencieux, suppression de la sortie sauf pour les erreurs et les avertissements.

\--debug

Facultatif.

Imprimez chaque commande au fur et à mesure de son exécution à des fins de débogage. Produit une sortie étendue.

\--default-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe qui autorise l’accès à l’Agent Tableau RMT. Si ce paramètre est spécifié, `--unprivileged-user` doit également être précisé.

\---disable-account-creation

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Les comptes/groupes qui n’existent pas ne seront pas créés. S’ils sont spécifiés, vous devez également spécifier le paramètre `--unprivileged-user` et une combinaison de `--default-group` et/ou d’autres paramètres `--rmt-<...>-group`. L’ID utilisateur et les groupes auxquels ces paramètres font référence doivent déjà exister.

\--enable-fips

**Version :** ajouté dans la version 2025.3.0. RHEL 8 Linux uniquement. Pour plus d’informations, consultez [Conformité FIPS dans Tableau Resource Monitoring Tool](https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-fips-compliance.htm).

Facultatif.

Activez le mode FIPS dans RMT lors de l’installation sur des ordinateurs RHEL 8.

\--rmt-authorized-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe qui possède le répertoire d’installation de base et le dossier `install_dir/prerequisites`. Si ce paramètre est spécifié, `--unprivileged-user` doit également être précisé.

Par défaut : valeur « `rmtmasterapp` » ou `--default-group`

\--rmt-config-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/master/config`. Si ce paramètre est spécifié, `--unprivileged-user` doit également être précisé.

Par défaut : valeur « `rmtmasterconfig` » ou `--default-group`

\--rmt-logs-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/master/logs`. Si ce paramètre est spécifié, `--unprivileged-user` doit également être précisé.

Par défaut : valeur « `rmtmasterlogs` » ou `--default-group`

\--rmt-openssl-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/prerequisites/openssl`.

Par défaut : valeur « `rmtopenssl` » ou `--default-group`

\--rmt-postgres-app-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/prerequisites/postgresql13`.

Par défaut : valeur « `rmtpostgresapp` » ou `--default-group`

\--rmt-postgres-data-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire install\_dir/master/logs. Si ce paramètre est spécifié, `--unprivileged-user` doit également être précisé.

Par défaut : valeur « `rmtmasterlogs` » ou `--default-group`

\--rmt-rabbitmq-app-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/prerequisites/rabbitmq`.

Par défaut : valeur « `rmtrabbitmqapp` » ou `--default-group`

\--rmt-rabbitmq-data-group=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du groupe propriétaire du répertoire `install_dir/data/rabbitmq`.

Par défaut : valeur « `rmtrabbitmqdata` » ou `--default-group`

\--unprivileged-user=<valeur>

**Version :** ajouté dans la version 2023.1.0.

Facultatif.

Nom du compte utilisateur non privilégié exécutant le Serveur principal RMT Tableau. Vous ne pouvez pas modifier le compte après l’initialisation de RMT.

Par défaut : « `tabrmt-master` »