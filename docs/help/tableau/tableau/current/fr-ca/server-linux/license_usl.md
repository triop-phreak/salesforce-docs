---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e1a6bd7be9fb4ff785e755bcd2ccd14e549976d641c69255b550378540d85d1
title: Licences par souscription actualisables
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 548df799da154a492a8b907f81b1f7779c3fb7714d711517ead6320d693a3fc1
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Passer au contenu principal](#main-content)

# Licences par souscription actualisables (USL)

Les licences par souscription actualisables (Updatable Subscription Licensing, USL) simplifient les critères de gestion des licences pour Tableau Server en éliminant la nécessité de gérer plusieurs clés produit distinctes pour différents types de produits, capacités ou périodes de souscription.

## Comprendre les bases des USL

Avec les USL, l’ensemble des fonctionnalités et attributs sous licence de votre déploiement Tableau (son « Droit de licence ») sont mises en service sous la forme d’une seule clé produit unifiée.

De plus, les futurs renouvellements de licence, modules complémentaires et modifications de droits sont effectués collectivement avec l’USL sous forme de mises à jour. Ces dernières sont appliquées de façon continue sur cette clé produit unique et actualisable de manière à ce qu’elle reflète systématiquement le droit de licence complet pour le déploiement concerné.

Vous pouvez concevoir chaque mise à jour comme l’ajout d’une couche de nouveaux attributs à votre clé produit existante; ces mises à jour en couches disposent chacune d’un identifiant d’activation unique correspondant. Lorsque vous synchronisez votre installation Server avec le service de licences de Tableau (en activant ou en actualisant votre clé produit), le dernier identifiant d’activation est transféré vers votre installation Server locale pour refléter la mise à jour du droit de licence de votre déploiement.

Le processus requis pour obtenir l’identifiant d’activation le plus récent de votre clé produit diffère en fonction de la connectivité Internet de votre déploiement.

## Activer USL dans des environnements en ligne ou connectés

Dans les environnements en ligne ou connectés, la clé produit USL utilisée pour activer et déverrouiller le droit de licence pour votre déploiement ne change pas avec le temps.

- En activant ou en actualisant la clé produit USL d’origine (représentée par le « nom de la clé » dans le portail client Tableau), un environnement connecté extrait automatiquement le plus récent identifiant d’activation disponible pour votre droit de licence, grâce à la communication en direct avec les services de licences hébergés par Tableau.
- Pour les installations Server configurées pour utiliser le service de licences ATR (Authorization to Run, autorisation d’exécution du serveur) de Tableau, ces mises à jour sont téléchargées discrètement en arrière-plan lors des vérifications périodiques du serveur avec le service ATR.

## Activation USL dans des environnements hors ligne ou déconnectés

Dans les environnements hors ligne ou déconnectés, il n’y a aucune communication directe entre Server et les services de licences hébergés de Tableau. Il est donc impossible d’utiliser la clé produit USL pour obtenir automatiquement les nouvelles mises à jour de l’identifiant d’activation.

- Les administrateurs doivent plutôt activer directement le dernier identifiant d’activation par l’intermédiaire du processus d’activation hors ligne de Tableau pour refléter les mises à jour du droit de licence du déploiement.
- Après avoir ajouté un nouvel identifiant d’activation à votre droit de licence, aucun identifiant d’activation antérieur ne peut plus être utilisé pour l’activation; les identifiants antérieurs deviennent fonctionnellement obsolètes.
- À cet effet, l’identifiant d’activation le plus récent s’affiche systématiquement dans le portail client Tableau en tant qu’« Identifiant d’activation hors ligne » et est visible dans la vue Détails de la licence pour votre clé produit USL.
- De nouveaux identifiants d’activation étant générés pour chaque mise à jour de votre droit de licence, l’identifiant d’activation hors ligne changera à plusieurs reprises au fil du temps.

> [!IMPORTANT]
> 
> **Important :** L’activation hors ligne de Tableau nécessite que les clients utilisent l’identifiant d’activation hors ligne le plus récent pour activer toute nouvelle installation du logiciel.

### Gérer les mises à jour du droit de licence dans les environnements hors ligne

L’utilisation de l’identifiant d’activation hors ligne le plus récent étant requise lors de l’activation de votre clé produit USL dans un environnement déconnecté, il importe d’obtenir l’identifiant d’activation hors ligne actuel sur le Portail client de Tableau avant de tenter d’activer une installation nouvelle ou existante de Tableau Serveur. Il se peut qu’il ne corresponde pas au dernier identifiant que vous avez utilisé.

Les systèmes de mise en service de Salesforce se synchronisent périodiquement pour garantir une exécution complète et précise. Cette opération peut générer un nouvel identifiant d’activation hors ligne pour votre droit de licence, sans aucun lien avec un achat ou un renouvellement d’abonnement précis. Veillez à consulter le portail client _avant_ toute modification de la licence active dans votre déploiement, y compris avant de déployer toute nouvelle installation du logiciel serveur, pour confirmer l’identifiant d’activation hors ligne actuel et garantir le succès de l’activation.

Voici quelques éléments essentiels liés au cycle de vie de l’identifiant d’activation hors ligne :

- Pour réussir l’activation, _il faut toujours_
    
    1. désactiver l’identifiant d’activation hors ligne précédent, et
    2. activer l’identifiant d’activation hors ligne actuel.
    
    Pour les installations serveur configurées pour utiliser le service ATR (hors ligne), l’identifiant d’activation hors ligne précédent est désactivé automatiquement.
- L’octroi d’un nouvel identifiant d’activation hors ligne _empêche toute nouvelle_ activation utilisant un ancien identifiant d’activation hors ligne.
    
    Pour cette raison, prenez soin de consulter le portail client avant toute mise à jour de licence dans votre déploiement.
- L’octroi d’un nouvel identifiant d’activation hors ligne _n’aura aucune incidence_ sur un environnement serveur dans lequel vous avez déjà activé votre clé produit USL.
    
    - Ces installations ne tiendront pas compte de votre droit de licence mis à jour si vous n’appliquez pas directement le nouvel identifiant d’activation hors ligne.

### Instructions concernant l’activation hors ligne de la clé produit USL

**Remarque** : Lorsque vous utilisez le service ATR et activez une licence USL pour Tableau Server, vous pouvez utiliser soit le nom de la **clé** produit, soit **l’identifiant d’activation hors ligne**. Nous recommandons d’utiliser le nom de la clé, car vous n’avez pas besoin de déterminer l’identifiant d’activation hors ligne.

Pour activer la clé produit USL dans un environnement hors ligne ou déconnecté :

1. Repérez la clé produit ou l’identifiant d’activation hors ligne actuel de votre déploiement Tableau Server.
    
    L’identifiant d’activation hors ligne figure dans le portail client Tableau en accédant au volet Licences et en cliquant sur votre clé produit USL pour ouvrir la vue « Détails de la licence ». La chaîne de 20 chiffres est intitulée « Identifiant d’activation hors ligne ». Pour plus de détails, consultez l’article de la base de connaissances [Trouver la bonne clé pour l’activation hors ligne sur Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=fr-ca).
2. Activez la clé produit ou l’identifiant d’activation hors ligne pour Tableau Server, en fonction de votre méthode d’activation.
    
    Suivez les étapes pour activer Tableau Server hors ligne (applicables aux clés produit USL et pré-USL) dans [Activer Tableau Server hors ligne](https://help.tableau.com/current/server-linux/fr-ca/activate_off.htm).

### Mises à jour du droit de licence hors ligne de la clé produit USL

Les mesures à prendre pour modifier vos droits de licence dans un environnement hors ligne dépendent de votre méthode d’activation (ATR ou FNO existant) et de votre version de Tableau Server.

- ATR _et_ 2023.1.0 ou une version ultérieure :
    
    L’activation hors ligne pour les modifications de licence avec ATR n’est pas prise en charge. Les licences doivent être supprimées localement de l’installation de Tableau Server et le service d’assistance doit désactiver manuellement la licence. Pour plus d’informations, consultez l’article de la base de connaissances [Tableau Server 2023.1+ : Désactivation de licence hors ligne avec ATR non disponible](https://help.salesforce.com/s/articleView?id=001534333&type=1) .
- Activation du FNO existant _ou_ toute version antérieure à 2023.1.0 :
    
    1. Obtenir l’identifiant d’activation hors ligne actuel depuis le portail client
    2. Arrêtez Tableau Server :
        
        tsm stop
    3. Lancez une désactivation hors ligne de la clé activée existante sur le serveur. Cet identifiant d’activation hors ligne est désormais obsolète dans votre environnement. La désactivation hors ligne crée un fichier de demande de retour. Enregistrez ce fichier. Vous en aurez besoin à une étape ultérieure.
    4. Lancez une demande d’activation hors ligne pour le nouvel identifiant d’activation hors ligne. Cette opération génère une demande d’activation. Enregistrez ce fichier pour l’étape suivante.
    5. Transférez le fichier de demande de retour et le fichier de demande d’activation vers un ordinateur connecté à Internet.
    6. Accédez à la [page d’activation hors ligne](https://www.tableau.com/fr-ca/support/activation) et lancez deux demandes dans l’ordre suivant :
        
        1. Téléversez le fichier de demande de retour et le fichier de réponse. Enregistrez et continuez.
        2. Téléversez le fichier de demande d’activation et téléchargez le fichier de réponse. Enregistrez et continuez.
    7. Transférez le fichier de réponse de retour et le fichier de réponse d’activation vers l’ordinateur Tableau Server déconnecté.
    8. Appliquez le fichier de réponse de retour.
    9. Appliquez le fichier de réponse d’activation.
    10. Démarrez Tableau Server :
        
        tsm start