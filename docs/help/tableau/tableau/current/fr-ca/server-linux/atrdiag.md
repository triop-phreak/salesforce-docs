---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 168efd7f061edf8869ce304ce4c4d58a09c4f3b9395a5338ac79bd7040a0520d
title: Référence de ligne de commande ATRDiag.exe
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 670be8db1a462f31b826af264c77912ebeab78237f9fb965f7acaabb83843f52
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[Passer au contenu principal](#main-content)

# Référence de ligne de commande ATRDiag.exe

Vous pouvez utiliser l’utilitaire de ligne de commande ATRDiag pour gérer les problèmes d’octroi de licence liés à Gestion des licences basée sur la connexion et aux fonctionnalités du service ATR.

## Synopsis

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**Remarque  :** les options ATRDiag sont toutes insensibles à la casse.

## Options

`-dumpATR`

Affichez une autorisation ATR valide sur l’invite de commande (si présent). Utilisez `-version/-product/-subProduct/-version` pour contrôler quel service ATR est vidé si plus d’un est valide.

`-showAll`

Énumérez le contenu du registre pour voir les services ATR disponibles (certains pourraient ne pas être valides).

`-showVerbose`

Énumérez le contenu du registre et utilisez `-version/-product/-subProduct/-version` à fournir par produit.

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

Par défaut  : "Tableau Desktop". Doit spécifier "Tableau Server" pour afficher le service ATR du serveur.

Par exemple : `atrdiag -product "Tableau Server"`

![Fenêtre d’invite de commande avec les détails des attributs.](/tableau/current/fr-ca/server-linux/fr-ca/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

Par défaut  : "Professional".

`-container`

Mode conteneur, uniquement pour Tableau Server. Doit spécifier `-product "Tableau Server"`.

`-serverDataPath`

Emplacement des données serveur en mode Conteneur. Par défaut : `"/var/opt/tableau/tableau_server/"`.

`-version {version}`

Pas de paramètre par défaut. Une valeur valide pour ce champ est "Tableau 2021.1".

`-setVersion {version}`

Conserver une valeur par défaut pour -version.

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

Afficher l’information du fichier journal du service ATR.

`-status`

Indiquer l’état de la fonctionnalité ATR (activée ou désactivée), le serveur de licences et videz le service ATR.

`-deleteAllATRs`

Supprimer tous les services ATR présents sur l’ordinateur.

`-deleteInvalidATRs`

Supprimer tous les services ATR non valides.

`-deleteATR {atrIdToDelete}`

Supprimer un service ATR par identité.

`-enableATRFeature`

Activer la fonctionnalité ATR. Vous devez l’exécuter en tant qu’administrateur. À utiliser sur Tableau Desktop uniquement.

`-disableATRFeature`

Désactiver la fonctionnalité ATR. Vous devez l’exécuter en tant qu’administrateur. À utiliser sur Tableau Desktop uniquement.

`-enableLBLMFeature`

Activer Gestion des licences basée sur la connexion (LBLM). Vous devez l’exécuter en tant qu’administrateur.

`-disableLBLMFeature`

Désactiver Gestion des licences basée sur la connexion (LBLM). Vous devez l’exécuter en tant qu’administrateur.

`-requireLBLMFeature`

Définir la fonctionnalité Gestion des licences basée sur la connexion (LBLM) sur obligatoire. Vous devez l’exécuter en tant qu’administrateur.

`-setDuration {seconds}`

Définir `ATRRequestedDurationSeconds` sur des secondes. Vous devez l’exécuter en tant qu’administrateur.

## Options globales

`-h, --help`

Facultatif.

Affichez l’aide de la commande.