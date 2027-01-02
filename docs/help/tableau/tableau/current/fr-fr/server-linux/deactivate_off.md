---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de8525468ac7122bf0c97405a752e4edaa830ee504a0da300441608992f37bd6
title: Désactiver Tableau Server hors ligne
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/deactivate_off.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/deactivate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af9b2e86a0f71fd0d8f9a6bcb7b21dbc0e6f1879671f25ae99ad0ac82bb92989
description: Deactivate Tableau Server offline using a second internet-connected computer.
---
[Passer au contenu principal](#main-content)

# Désactiver Tableau Server hors ligne

Si Tableau Server n’a pas accès à Internet, vous pouvez utiliser les instructions de cette rubrique pour le désactiver. Vous aurez besoin d’un second ordinateur capable d’accéder à Internet pour mener à bien ce processus.

**Remarque :** à ce stade, vous ne pouvez pas désactiver Tableau Server 2023.1.0 ou version supérieure si le service ATR est activé sur votre déploiement Tableau Server. Pour plus d’informations, consultez l’article de la Base de connaissances [Tableau Server 2023.1+ : Désactivation de licence hors ligne avec ATR non disponible](https://help.salesforce.com/s/articleView?id=001534333&type=1).

1. Sur le nœud initial Tableau Server, créez un répertoire pour stocker le fichier de désactivation hors ligne qui est créé à l’étape suivante.
2. Connectez-vous à TSM en utilisant un compte d’administrateur TSM, puis exécutez la commande suivante :
    
    `tsm licenses get-offline-deactivation-file -k <productkey> -o <deactivation-file-directory>`
3. Déplacez le fichier `TableauOfflineDeactivationRequest.tlq` depuis le répertoire du fichier de désactivation que vous avez spécifié dans la commande précédente vers un ordinateur fiable ayant accès à Internet.
4. Sur l’ordinateur fiable ayant accès à Internet, ouvrez un navigateur Web et consultez la page [Activations de produits](http://www.tableau.com/fr-fr/support/drivers/activation) Tableau. Suivez les instructions de cette page pour envoyer votre fichier `TableauOfflineDeactivationRequest.tlq`.
    
    **Remarque :** ce processus ne fonctionnera pas avec le navigateur Microsoft Edge.
5. À l’invite, enregistrez le fichier de retour de clé produit (`return.tlr`) depuis la page **Activations de produit**s.
6. Déplacez le fichier de retour de clé produit (`return.tlr`) depuis l’ordinateur de confiance disposant d’un accès Internet au nœud initial Tableau Server exécutant le service du serveur de licences.
7. Connectez-vous à TSM en utilisant un compte d’administrateur TSM, puis exécutez la commande suivante :
    
    `tsm licenses deactivate -f <path-to-license-key-return-file>`
    
    `tsm restart`
    
    **Remarque** : l’étape `tsm restart` s’applique uniquement lorsque le serveur détient encore une ou plusieurs licences valides. Une fois toutes les licences désactivées, Tableau Server ne peut pas démarrer, et l’exécution de tsm restart entraîne le maintien du serveur dans un état dégradé.