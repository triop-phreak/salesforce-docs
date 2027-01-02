---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 501940b3f2a3cb0c40a6e096325121b0dcb41adca2c11d7c6ee291a143b0d487
title: Vérifier les autorisations de dossier
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/fr-ca/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2a047572645a1974b6eccfc6f17f43d5ef457a58fbfb11b989540c1713ac56a
description: Understand folder permissions required by the Run As service account.
---
[Passer au contenu principal](#main-content)

# Vérifier les autorisations de dossier

Le compte sur lequel le service Tableau Server s’exécute est appelé le compte Exécuter en tant que service. Le compte Exécuter en tant que service a besoin d’autorisations pour des ressources de dossier spécifiques sur l’ordinateur Windows.

Cette rubrique fournit les informations suivantes :

- Ensemble des autorisations requises par le compte Exécuter en tant que service.
- Informations sur l’installation de Tableau Server sur des emplacements autres que par défaut.
- Comment réappliquer les autorisations sur un compte existant Exécuter en tant que service à l’aide de TSM.

Dans cette rubrique, le lecteur sur lequel Windows est installé est appelé _lecteur système_. Le lecteur système équivaut à la variable d’environnement Windows, `%WINDIR%`. Le lecteur sur lequel Tableau Server est installé est appelé _lecteur d’installation_.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Ressource</th><th>Lecteur système ou d’installation</th><th>Chemin d’accès au fichier</th><th>Autorisations requises</th></tr><tr><td>dossier</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Lire, répertorier le contenu des dossiers</td></tr><tr><td>exécutable</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Lecture et exécution</td></tr><tr><td>Racine du lecteur</td><td>installation</td><td>racine, par exemple, <code>Local Disk (C:)</code></td><td>Lire, répertorier le contenu des dossiers</td></tr><tr><td>dossier</td><td>installation</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Modifier</td></tr><tr><td>dossier</td><td>installation (sur le lecteur système)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Modifier</td></tr><tr><td>dossier</td><td>installation (sur un lecteur autre que le lecteur système)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Modifier</td></tr></tbody></table>

Lorsque vous mettez à jour le compte Exécuter en tant que service dans TSM, un processus en arrière-plan configure les autorisations de dossier sur l’ordinateur Tableau pour le compte Exécuter en tant que service que vous spécifiez.

Dans ce cas, lorsque vous effectuez l’installation sur le lecteur système dans le dossier par défaut (C:\\Program Files\\Tableau), la configuration des autorisations de dossier sera traitée par TSM. Vous n’avez pas besoin de vérifier ou de modifier des autorisations de dossier pour ce scénario. Si vous installez Tableau Server sur un autre lecteur, vous devez configurer manuellement certaines autorisations.

## Installation dans un emplacement autre que par défaut

Si vous installez Tableau Server à un emplacement autre que par défaut sur un lecteur différent, vous devez configurer les autorisations sur le dossier d’installation du compte Exécuter en tant que service ainsi que les comptes locaux prédéfinis : Service local Network Service et système,.

Le tableau suivant décrit les autorisations appliquées si vous installez Tableau Server sur un emplacement non par défaut. Toutes ces autorisations sont définies sur le dossier d’installation et sont héritées par les sous-dossiers et fichiers du dossier d’installation. Ces autorisations sont configurées par le programme d’installation de Tableau et sont également reconfigurées chaque fois que vous mettez à niveau Tableau Server vers une nouvelle version. La modification des autorisations sur ces dossiers peut altérer les fonctionnalités.

Pour plus d’informations sur les différents comptes utilisés par Tableau Server, consultez [Comptes et autorisations Windows](https://help.tableau.com/current/server/fr-ca/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Configurez les autorisations pour ce compte&nbsp;:</th><th>Autorisations requises</th></tr><tr><td>Compte utilisateur utilisé pour installer et mettre à niveau Tableau Server</td><td>Contrôle total</td></tr><tr><td>Compte utilisateur utilisé pour exécuter les commandes TSM</td><td>Contrôle total</td></tr><tr><td>Compte système</td><td>Contrôle total</td></tr><tr><td>Exécuter en tant que compte de service, service réseau et service local</td><td>Lecture et exécution</td></tr></tbody></table>

## Réapplication des autorisations de dossier

Dans certaines organisations, la stratégie de sécurité ou autres solutions de gestion du système sont utilisées pour normaliser les autorisations et les comptes sur les serveurs d’applications. Si votre entreprise utilise une solution de ce type, veillez à configurer le système afin de gérer les autorisations de dossier requises par le compte Exécuter en tant que service. Si les autorisations de dossier pour le compte Exécuter en tant que service ont été modifiées, vous pouvez utiliser TSM pour réappliquer les autorisations. Consultez [Modification d’un compte de domaine existant Exécuter en tant que service en un compte différent](https://help.tableau.com/current/server/fr-ca/runas_acct.htm#Reapplyi).