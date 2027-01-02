---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ba00b0b8f4a29e964c30ab40777595448e3f2daf06385b31fa2114974144809
title: Licences par souscription actualisables
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf5ec9915073837879800fb16f68b0ed4aea03b0d1cdaedec3dcde3f843464e8
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Passer au contenu principal](#main-content)

# Licences par souscription actualisables (USL)

Les licences par souscription actualisables simplifient les exigences de gestion des licences pour Tableau Server : vous n’avez plus à gérer plusieurs clés produit distinctes pour différents types de produits, capacités ou périodes de souscription.

## Comprendre les bases de la licence USL

Avec une licence USL, toutes les fonctionnalités et attributs sous licence de votre déploiement Tableau (son « Droit de licence ») sont activés sous la forme d’une seule clé produit unifiée.

De plus, la licence USL consolide la livraison des renouvellements de licence, des modules complémentaires et des modifications de droits ultérieurs dans des mises à jour qui sont apportées à cette clé produit unique et actualisable au fil du temps. Elle reflète ainsi systématiquement le droit de licence complet pour le déploiement auquel elle s’applique.

Vous pouvez considérer chaque mise à jour comme l’ajout d’une couche de nouveaux attributs à votre clé produit existante. Ces mises à jour par couches ont chacune un ID d’activation correspondant unique. Lorsque vous synchronisez votre installation de serveur avec le service de licences Tableau (en activant ou en actualisant votre clé produit), le dernier ID d’activation est extrait de votre installation de serveur locale afin de refléter le droit de licence mis à jour de votre déploiement.

Le processus requis pour extraire le dernier ID d’activation de votre clé produit diffère selon la connectivité Internet de votre déploiement.

## Activation d’une licence USL dans des environnements en ligne ou connectés

Dans les environnements en ligne ou connectés, la clé produit USL utilisée pour activer et déverrouiller le droit de licence pour votre déploiement demeure constante au fil du temps.

- En activant ou en actualisant simplement la clé produit de licence USL d’origine (représentée par le « Nom de la clé » dans le portail client Tableau), un environnement connecté extraira automatiquement le dernier ID d’activation actuel disponible pour votre droit de licence. Cette procédure est facilitée par la communication en direct avec les services de licences hébergés de Tableau.
- Pour les installations de serveur configurées pour utiliser le service de licences Authorization to Run (ATR) de Tableau, ces mises à jour sont téléchargées silencieusement en arrière-plan lors des vérifications périodiques du serveur auprès du service ATR.

## Activation d’USL dans des environnements hors ligne ou déconnectés

Dans les environnements hors ligne ou déconnectés, il n’y a pas de communication directe entre le serveur et les services de licences hébergés de Tableau. La clé produit USL ne peut donc pas être utilisée pour récupérer automatiquement les mises à jour des nouveaux ID d’activation.

- Au lieu de cela, les administrateurs doivent activer directement le dernier ID d’activation via le processus d’activation hors ligne de Tableau pour refléter les mises à jour des droits de licence du déploiement.
- Après qu’un nouvel ID d’activation est ajouté à votre droit de licence, aucun ID d’activation antérieur ne peut être utilisé pour l’activation. Ils deviennent fonctionnellement obsolètes.
- À cette fin, le dernier ID d’activation actuel est toujours reflété dans le Portail client Tableau en tant qu’« ID d’activation hors ligne » visible dans la vue Détails de la licence pour votre clé produit USL.
- Étant donné que de nouveaux ID d’activation sont générés pour toute mise à jour de votre droit de licence, l’ID d’activation hors ligne changera à plusieurs reprises au fil du temps.

> [!IMPORTANT]
> 
> **Important :** l’activation hors ligne de Tableau nécessite que les clients utilisent l’ID d’activation hors ligne le plus récent pour activer une nouvelle installation du logiciel.

### Gestion des mises à jour des droits de licence dans les environnements hors ligne

Dans un environnement déconnecté, vous devez utiliser l’ID d’activation hors ligne le plus récent lors de l’activation de votre clé produit USL. Il est donc important d’obtenir votre ID d’activation hors ligne le plus récent auprès du Portail client Tableau lorsque vous tentez d’activer une installation nouvelle ou existante de Tableau Server. Il se peut qu’il ne corresponde pas à celui que vous avez utilisé la fois précédente.

Les systèmes de mise en service de Salesforce se synchronisent périodiquement afin de garantir une exécution complète et précise, ce qui peut générer un nouvel ID d’activation hors ligne pour votre droit de licence, sans rapport avec un achat ou un renouvellement de souscription spécifique. _Avant_ toute modification de la licence active dans votre déploiement (notamment avant de déployer une nouvelle installation du logiciel serveur), consultez le Portail client pour vérifier l’ID d’activation hors ligne actuel et garantir une activation réussie.

Voici quelques points clés liés au cycle de vie de l’ID d’activation hors ligne :

- Une activation réussie _exige toujours :_
    
    1. La désactivation du précédent ID d’activation hors ligne et
    2. L’activation de l’actuel ID d’activation hors ligne.
    
    Pour les installations de serveur configurées pour utiliser le service ATR (hors ligne), la désactivation de l’ID d’activation hors ligne antérieur est gérée automatiquement.
- L’émission d’un nouvel ID d’activation hors ligne _empêchera de nouvelles_ activations avec un ancien ID d’activation hors ligne.
    
    Pour cette raison, assurez-vous de consulter le Portail client avant toute mise à jour de licence dans votre déploiement.
- L’émission d’un nouvel ID d’activation hors ligne _n’aura pas d’impact_ sur les environnements de serveur dans lesquels vous avez précédemment activé votre clé produit USL.
    
    - Ces installations ne refléteront pas votre droit de licence mis à jour tant que le nouvel ID d’activation hors ligne n’aura pas été directement appliqué.

### Instructions d’activation hors ligne de la licence USL

**Remarque** : lorsque vous utilisez le service ATR et activez une licence USL pour Tableau Server, vous pouvez utiliser soit le **nom de la clé** produit, soit **l’identifiant d’activation hors ligne**. Nous vous recommandons d’utiliser le nom de la clé parce que vous n’avez pas besoin de déterminer l’identifiant d’activation hors ligne.

Pour activer USL dans un environnement hors ligne ou déconnecté :

1. Identifiez l’actuel ID d’activation hors ligne pour votre déploiement de Tableau Server.
    
    Vous pouvez trouver l’ID d’activation hors ligne sur le portail client Tableau en accédant au volet Licences et en cliquant sur votre clé produit USL pour ouvrir la vue Détails de la licence. La chaîne de 20 chiffres est intitulée « ID d’activation hors ligne ». Pour plus de détails, consultez l’article de la Base de connaissances [Trouver la bonne clé pour l’activation hors ligne sur Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=fr-fr)
2. Activez la clé produit ou l’ID d’activation hors ligne sur Tableau Server, en fonction de votre méthode d’activation.
    
    Suivez les étapes pour activer Tableau Server hors ligne (applicables aux clés produit USL et pré-USL) dans [Activer Tableau Server hors ligne](https://help.tableau.com/current/server-linux/fr-fr/activate_off.htm).

### Mises à jour des droits de licence hors ligne USL

Les étapes requises pour modifier vos droits de licence dans un environnement hors ligne dépendent de votre méthode d’activation (ATR ou FNO hérité) et de votre version de Tableau Server.

- ATR _et_ version 2023.1.0 ou supérieure :
    
    L’activation hors ligne pour les modifications de licence avec ATR n’est pas prise en charge. Les licences doivent être supprimées localement de l’installation de Tableau Server et l’assistance doit désactiver manuellement la licence. Pour plus d’informations, consultez l’article de la Base de connaissances [Tableau Server 2023.1+ : Désactivation de licence hors ligne avec ATR non disponible](https://help.salesforce.com/s/articleView?id=001534333&type=1).
- Activation FNO héritée _ou_ toute version antérieure à 2023.1.0 :
    
    1. Obtention de l’ID d’activation hors ligne actuel à partir du Portail client
    2. Arrêtez Tableau Server :
        
        tsm stop
    3. Lancez une désactivation hors ligne de la clé activée existante sur le serveur. Cet ID d’activation hors ligne est désormais obsolète dans votre environnement. La désactivation hors ligne crée un fichier de demande de retour. Enregistrez ce fichier. Vous en aurez besoin à une étape future.
    4. Lancez une demande d’activation hors ligne pour le nouvel ID d’activation hors ligne. Il en résulte une demande d’activation. Enregistrez ce fichier pour l’étape suivante.
    5. Transférez à la fois le fichier de demande de retour et les fichiers de demande d’activation vers un ordinateur disposant d’un accès à Internet.
    6. Accédez à la [Page d’activation hors ligne](https://www.tableau.com/fr-fr/support/activation) et lancez deux demandes dans cet ordre :
        
        1. Téléchargez le fichier de demande de retour et téléchargez le fichier de réponse. Enregistrez et continuez.
        2. Téléchargez le fichier de demande d’activation et téléchargez le fichier de réponse. Enregistrez et continuez.
    7. Transférez le fichier de réponse de retour et le fichier de réponse d’activation vers l’ordinateur Tableau Server déconnecté.
    8. Appliquez le fichier de réponse de retour.
    9. Appliquez le fichier de réponses d’activation.
    10. Démarrez Tableau Server :
        
        tsm start