---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4c223eead74b7e28ea47447fe96f84109c6d04f49dad1ac330921e5e5027192
title: Afficher le statut des processus du serveur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/service_viewstatus.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae0c3fd106aebe87912d7ce120d62ddc44d2b9a6f9035adeb1af680bad71d205
description: View Tableau Server process status using TSM CLI or web UI.
---
[Passer au contenu principal](#main-content)

# Afficher le statut des processus du serveur

Vous pouvez afficher l’état du processus du serveur en exécutant une commande de l’interface en ligne de commande TSM ou en accédant à l’interface utilisateur Web TSM ou aux pages d’administration sur Tableau Server.

## Affichage de l’état d’un processus avec l’interface en ligne de commande TSM

Exécutez la commande suivante :

`tsm status -v`

Cette commande affiche tous les processus configurés sur l’instance et leur état correspondant.

## Affichage de l’état du processus dans l’interface utilisateur Web

Deux emplacements sont prévus dans Tableau Server ou Tableau Services Manager (TSM) où les administrateurs peuvent afficher l’état des processus Tableau. Vous pourrez peut-être accéder à l’un de ces emplacements ou aux deux, selon la configuration de votre compte et du serveur. La plupart des informations sur l’état des processus sont dupliquées dans les deux pages d’état. Cette section décrit chaque page et identifie les éléments uniques pour chacune d’elles.

**Remarque** Les pages d’état affichées dans les deux emplacements de l’interface utilisateur Web présentent un sous-ensemble des processus totaux configurés sur un nœud donné. Pour afficher tous les processus, vous devez exécuter la commande de l’interface en ligne de commande TSM `tsm status -v`.

- La page d’état de Tableau Services Manager (TSM) est accessible dans TSM et peut être consultée par les administrateurs TSM. Vous devez pouvoir vous connecter à TSM pour voir cette page. Pour des informations sur la connexion à TSM, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-ca/sign_in_tsm.htm).
- La page d’état de Tableau Server s’affiche dans l’interface utilisateur Web de Tableau Server et est accessible par les administrateurs Tableau Server. Cette page inclut les processus Tableau Server et fournit des liens vers la documentation de résolution des problèmes dans le cas où un processus ne se déroule pas comme prévu. Si vous survolez l’indicateur d’état d’un processus avec votre curseur, une infobulle affiche le nom du nœud et le port sur lequel le processus s’exécute. La page d’état de Tableau Server n’affiche pas les processus TSM. Pour des informations sur la connexion à Tableau Server en tant qu’administrateur, consultez [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/sign_in_server_admin.htm).

### Page d’état de Tableau Services Manager (TSM)

La page d’état de TSM vous indique l’état des processus du serveur, y compris le contrôleur TSM et le serveur de licences. Ces deux processus ne s’affichent pas dans la page d’état de Tableau Server.

![Une table qui affiche l’état des processus sur trois nœuds de serveur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/statusTSM.png)

Les indicateurs de statut possibles sont répertoriés dans la partie inférieure de la table :

![Cinq icônes d’état du système : actif, occupé, dégradé, erreur et arrêté.](/tableau/current/fr-ca/server-linux/fr-ca/Img/statusTSM-icons.png)

### Page d’état de Tableau Server

![État des processus du serveur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/statusServer.png)

Les indicateurs de statut possibles sont répertoriés dans la partie inférieure de la table :

![Six marqueurs d’état différents : actif, occupé, passif, sans licence, panne et indisponible.](/tableau/current/fr-ca/server-linux/fr-ca/Img/statusServer-icons.png)

Lorsque Tableau Server fonctionne correctement, la plupart des processus sont affichés avec l’état Actif, Occupé ou Passif (référentiel) :

- **Actif** : le processus fonctionne comme prévu. Consultez Stockage de fichiers dans [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server-linux/fr-ca/service_status_troubleshoot.htm) pour des détails sur les états actifs possibles.
- **Occupé** : le processus est en train d’exécuter une tâche. Consultez Stockage de fichiers et Référentiel dans [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server-linux/fr-ca/service_status_troubleshoot.htm) pour plus d’informations.
- **Passif :** le référentiel est en mode passif ou un processus ne peut pas recevoir de trafic. Consultez Référentiel et index et serveur de recherche dans [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server-linux/fr-ca/service_status_troubleshoot.htm) pour plus d’informations.
- **Sans licence :** le processus est sans licence.
- **En panne :** le processus est en panne. Les implications diffèrent selon le processus.
- **Statut non disponible** : Tableau Server ne peut pas déterminer le statut du processus.

S’il existe des informations supplémentaires, un message est affiché en dessous de l’icône d’état et fournit des liens vers la documentation appropriée :

![Le fichier est prêt à être supprimé.](/tableau/current/fr-ca/server-linux/fr-ca/Img/status_filestore_ready.png)

**Remarque :** Tableau Server est conçu pour s’auto-corriger. Si un service ou un processus cesse de répondre ou tombe en panne, Tableau Server tente de le redémarrer. Cette opération peut prendre entre 15 et 30 minutes. Il peut donc être contre-productif de réagir immédiatement aux alertes de service ou de processus, en particulier dans une installation avec des services redondants susceptibles de gérer des demandes pendant qu’un autre service redémarre.

Pour plus d’informations sur la résolution des problèmes liés au statut du processus, consultez [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server-linux/fr-ca/service_status_troubleshoot.htm).

### Nœud externe

Certains processus peuvent être configurés à l’extérieur de Tableau Server. Par exemple, le stockage de fichiers peut être configuré sur un SAN ou un NAS, le référentiel peut être déployé sur une instance AWS RDS. Dans ce cas, la page d’état de Tableau Server affichera ces processus sur le **nœud externe** avec le statut **E**, et la page d’état de Tableau Services Manager (TSM) affichera ces processus sur **externe** avec une coche pour indiquer que le processus est configuré en externe.

**La page d’état de Tableau Server Manager (TSM) montrant le stockage de fichiers configuré en externe à Tableau Server :**

![Volet d’état de Tableau Server Manager avec un magasin de stockage de fichiers externe sélectionné.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-status-external-file-store.png)

**La page d’état de Tableau Server montrant le stockage de fichiers configuré en externe à Tableau Server :**

![Une table qui montre l’état actuel des processus Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/server-status-external-file-store.png)

## Autres articles de cette section