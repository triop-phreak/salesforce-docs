---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46425a07441b44de896829496f0218bc3a40f75f1d8c1b43e2fe4f9e06cb522e
title: Référence de ligne de commande ATRDiag.exe
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c59b50705a65148ca34d94cd47757387d769a582c081718901a7cb4566f2a0e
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

![Fenêtre d’invite de commande avec les détails des attributs.](/tableau/next/fr-ca/server-linux/fr-ca/Img/atrdiag_product_tableau_server.png)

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