---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68d4120c96bea695253afa5dcc16315689cb1af3c13da6649108aebe1876d638
title: Référence de ligne de commande ATRDiag.exe
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6471b055e5845a22bf5cdda484cee9a9f76c525d0568c9bea16b110e8fff946c
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[Passer au contenu principal](#main-content)

# Référence de ligne de commande ATRDiag.exe

Vous pouvez utiliser l’utilitaire de la ligne de commande ATRDiag pour gérer les problèmes de licence liés à Gestion des licences basée sur la connexion et aux fonctionnalités du service ATR (Authorization-To-Run).

## Synopsis

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**Remarque :** les options ATRDiag sont toutes insensibles à la casse.

## Options

`-dumpATR`

Affichez une autorisation ATR valide sur l’invite de commande (si présent). Utilisez `-version/-product/-subProduct/-version` pour contrôler quelle autorisation ATR est vidée si plus d’une est valide.

`-showAll`

Énumérez le contenu du registre pour voir les ATR disponibles (certaines pourraient ne pas être valides).

`-showVerbose`

Énumérez le contenu du registre et utilisez `-version/-product/-subProduct/-version` pour fournir par produit.

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

Par défaut : "Tableau Desktop". Doit spécifier "Tableau Server" pour afficher l’ATR du serveur.

Par exemple : `atrdiag -product "Tableau Server"`

![Fenêtre d’invite de commande avec les détails des attributs.](/tableau/current/fr-fr/server-linux/fr-fr/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

Par défaut : "Professional".

`-container`

Mode conteneur, uniquement pour Tableau Server. Doit spécifier `-product "Tableau Server"`.

`-serverDataPath`

Emplacement des données serveur en mode Conteneur. Par défaut : `"/var/opt/tableau/tableau_server/"`.

`-version {version}`

Pas de paramètre par défaut. Une valeur valide pour ce champ est "Tableau 2021.1".

`-setVersion {version}`

Conserver une valeur par défaut pour -version.

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

Afficher les informations du journal ATR.

`-status`

Indiquer l’état de la fonctionnalité ATR (activée ou désactivée), le serveur de licences et videz l’ATR.

`-deleteAllATRs`

Supprimer toutes les ATR présentes sur l’ordinateur.

`-deleteInvalidATRs`

Supprimer toutes les ATR non valides.

`-deleteATR {atrIdToDelete}`

Supprimer une ATR par identité.

`-enableATRFeature`

Activer la fonctionnalité ATR. Vous devez l’exécuter en tant qu’administrateur. A utiliser sur Tableau Desktop uniquement.

`-disableATRFeature`

Désactiver la fonctionnalité ATR. Vous devez l’exécuter en tant qu’administrateur. A utiliser sur Tableau Desktop uniquement.

`-enableLBLMFeature`

Activer Gestion des licences basée sur la connexion(LBLM). Vous devez l’exécuter en tant qu’administrateur.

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