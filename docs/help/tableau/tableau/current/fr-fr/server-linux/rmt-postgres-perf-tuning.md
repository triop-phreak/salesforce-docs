---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67779392f72f0f4b1f92ec0a8e61ca7bd23a9574a81232b9e8c8603aa60c4346
title: Modifications matérielles du Serveur RMT - Ajustement de la base de données PostgreSQL
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 197f6c157ceb36b7a3740c554307ef27e3bf9e743d835f87045456fad9641a53
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Modifications matérielles du Serveur RMT - Ajustement de la base de données PostgreSQL

Il arrive que vous deviez mettre à niveau ou changer le matériel de l’ordinateur sur lequel vous avez installé le Serveur RMT. Chaque fois que vous apportez des modifications matérielles, spécifiquement à la mémoire et au processeur, il serait avantageux d’ajuster la base de données PostgreSQL sous-jacente qui est installée avec le Serveur RMT.

Lorsque vous installez le Serveur RMT, le programme d’installation configure la base de données PostgreSQL de manière à optimiser l’utilisation du matériel disponible sur l’ordinateur. Les optimisations incluent par exemple la gestion de la taille du tampon et du cache. La modification du matériel de votre ordinateur peut affecter les performances.

Utilisez les étapes suivantes pour que la configuration soit mise à jour de manière à refléter la modification du matériel :

1. Connectez-vous au Serveur RMT en tant qu’utilisateur avec un accès sudo complet.
2. Accédez au répertoire "master" et exécutez la commande suivante :
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    Vous devez voir un message indiquant que le fichier de configuration a été mis à jour. Il indiquera également qu’un redémarrage du service PostgreSQL est nécessaire pour que les modifications soient appliquées. Les mises à jour du fichier de configuration ne nécessitent pas d’immobiliser le serveur.
3. Redémarrez la base de données PostgreSQL. Vous pouvez le faire en-dehors des heures ouvrables lorsque le Resource Monitoring Tool n’est pas utilisé.