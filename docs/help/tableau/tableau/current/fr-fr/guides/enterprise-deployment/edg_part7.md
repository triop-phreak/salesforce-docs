---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58ce26dcee11caf14ebca4d6400d85ac27953703cf620f1681737e7480af557c
title: Partie 7 - Validation, outils et dépannage
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/enterprise-deployment/edg_part7.md
canonical_url: https://help.tableau.com/current/guides/enterprise-deployment/fr-fr/edg_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6780a58112c9e8772a809dfa4897d0ac64852fddc84e4ba83d9f23618bc5b137
description: "Part 7: validate, troubleshoot, and recover the enterprise deployment, including failover."
---
[Passer au contenu principal](#main-content)

# Partie 7 - Validation, outils et dépannage

**Remarque** : Tableau ne met plus à jour le Guide de déploiement en entreprise. Nous recommandons toujours l’architecture de référence décrite ici comme modèle de déploiement valide pour Tableau Server dans AWS. Par contre, les procédures de configuration spécifiques peuvent avoir changé depuis la dernière mise à jour. Pour garantir l’exactitude, reportez-vous toujours à ces étapes avec la documentation d’[Aide de Tableau Server](https://help.tableau.com/current/server/fr-fr/get_started_server.htm) la plus récente.

Cette rubrique comprend les étapes de validation post-installation et des conseils de dépannage.

## Validation du système de basculement

Après avoir configuré votre déploiement, nous vous recommandons d’exécuter des tests de basculement simples pour valider la redondance du système.

Nous vous recommandons d’exécuter les étapes suivantes pour valider la fonctionnalité de basculement :

1. Arrêtez la première instance de passerelle indépendante (TSIG1). Tout le trafic entrant doit être acheminé via la deuxième instance de passerelle indépendante (TSIG2).
2. Redémarrez TSIG1 puis arrêtez TSIG2. Tout le trafic entrant doit passer par TSIG1.
3. Redémarrez TSIG2.
4. Arrêtez le Nœud 1 de Tableau Server. Tout le trafic du service Vizportal/Application basculera vers le Nœud 2.
    
    **Remarque** Depuis septembre 2022, la haute disponibilité du Nœud 1 a été compromise sur certaines versions de Tableau Server 2021.4 et versions ultérieures. Les connexions client échoueront si le Nœud 1 est en panne. Ce problème a été résolu dans ces versions de maintenance :  
      
    \- 2021.4.15 et versions ultérieures  
    \- 2022.1.11 et versions ultérieures  
    \- 2023.1.3 et versions ultérieures  
      
    Pour garantir que votre installation de Tableau Server à l’aide des activations ATR bénéficiera d’une période de grâce de 72 heures après la panne initiale du nœud, installez ou mettez à niveau vers l’une de ces versions. Pour plus de détails, voir [Tableau Server HA utilisant ATR n’a pas de délai de grâce après la défaillance initiale du nœud](https://kb.tableau.com/articles/issue/tableau-server-ha-using-atr-does-not-have-a-grace-period-after-the-initial-node-failure?lang=fr-fr "Article de la Base de connaissances Tableau sur l’échec de la haute disponibilité.") dans la Base de connaissances Tableau.
5. Redémarrez le Nœud 1 et arrêtez le Nœud 2. Tout le trafic du service Vizportal/Application basculera vers le Nœud 1.
6. Redémarrez le Nœud 2.

Dans ce contexte, l’arrêt ou le redémarrage s’effectue en éteignant le système d’exploitation ou la machine virtuelle sans tenter au préalable un arrêt progressif de l’application. L’objectif est de simuler une panne de matériel ou de machine virtuelle.

L’étape de validation minimale pour chaque test de basculement consiste à s’authentifier auprès d’un utilisateur et à effectuer des opérations d’affichage de base.

Vous pouvez obtenir une erreur de navigateur « Bad Request » lorsque vous tentez de vous connecter après un échec simulé. Il est possible que vous voyiez cette erreur même si vous effacez le cache du navigateur. Ce problème se produit souvent lorsque la navigateur met en cache des données d’une session précédente de l’IdP. Si cette erreur persiste même après que vous avez effacé le cache du navigateur local, essayez de valider le scénario Tableau en vous connectant avec un autre navigateur.

## Récupération automatisée du nœud initial

Tableau Server version 2021.2.4 et versions ultérieures inclut un script de récupération automatisée du nœud initial `auto-node-recovery` dans le répertoire des scripts (`/app/tableau_server/packages/scripts.<version>`).

Si vous rencontrez un problème avec le nœud initial et que des processus redondants s’exécutent sur le Nœud 2, il n’y a aucune garantie que Tableau Server continuera de fonctionner. Tableau Server peut continuer à s’exécuter jusqu’à 72 heures suivant la défaillance d’un nœud initial, avant que l’absence du service de licence n’affecte d’autres processus. Si tel est le cas, vos utilisateurs peuvent continuer à se connecter et également voir et utiliser leur contenu après la défaillance du nœud initial. Par contre, vous ne pourrez pas reconfigurer Tableau Server parce que vous n’aurez pas accès au contrôleur d’administration.

Même lorsqu’il est configuré avec des processus redondants, il est possible que Tableau Server cesse de fonctionner après l’échec du nœud initial.

Pour récupérer en cas d’échec du nœud initial (Nœud 1) :

1. Connectez-vous au Nœud 2 de Tableau Server.
2. Accédez au répertoire de scripts :
    
    cd /app/tableau\_server/packages/scripts.<version>
3. Exécutez la commande suivante pour lancer le script :
    
    sudo ./auto-node-recovery -p node1 -n node2 -k <license keys>
    
    Où `<license keys>` est une liste séparée par des virgules (sans espaces) des clés produit pour votre déploiement. Si vous n’avez pas accès à vos clés produit, accédez au [portail client Tableau](http://customer.tableausoftware.com/?_fsi=v45oWMAM) pour les récupérer. Par exemple :
    
    sudo ./auto-node-recovery -p node1 -n node2 -k TSB4-8675-309F-TW50-9RUS,TSNM-559N-ULL6-22VE-SIEN

Le script auto-node-recovery exécutera environ 20 étapes pour récupérer les services sur le Nœud 2. Chaque étape est affichée dans le terminal au fur et à mesure de la progression du script. Un statut plus détaillé est enregistré dans `/data/tableau_data/logs/app-controller-move.log`. Dans la plupart des environnements, l’exécution du script prend entre 35 et 45 minutes.

### Résolution des problèmes de récupération du nœud initial

Si la récupération de nœud échoue, vous pourrez trouver utile d’exécuter le script de manière interactive pour autoriser ou interdire des étapes discrètes du processus. Par exemple, si le script échoue au cours du processus, vous pouvez consulter le fichier journal, apporter des modifications à la configuration, puis réexécuter le script. Si vous exécutez le mode interactif, vous pouvez alors ignorer toutes les étapes jusqu’à ce que vous arriviez à l’étape qui a échoué.

Pour une exécution en mode interactif, ajoutez le commutateur `-i` pour passer à l’argument de script.

### Reconstitution du nœud défaillant

Après avoir exécuté le script, le Nœud 2 exécutera tous les services qui étaient auparavant sur l’hôte du Nœud 1 défaillant. Pour ajouter le Nœud 4, vous devez déployer un nouvel hôte Tableau Server avec le fichier bootstrap et le configurer comme vous l’avez fait pour le Nœud 2 d’origine, comme spécifié dans la Partie 4. Consultez [Configurer le Nœud 2](https://help.tableau.com/current/guides/enterprise-deployment/fr-fr/edg_part4.htm#Configur2).

## switchto

Le script switchto est un script conçu par Tim qui permet de passer facilement d’une fenêtre à l’autre.

1. Copiez le code suivant dans un fichier appelé `switchto` dans le répertoire de base de votre hôte Bastion.

#!/bin/bash
#-------------------------------------------------------------------
# switchto
#
# Helper function to simplify SSH into the various AWS hosts when
# following the Tableau Server Enterprise Deployment Guide (EDG).
#
# Place this file on your bastion host and provide your AWS hosts' 
# internal ip addresses or machine names here.
# Example: readonly NODE1="10.0.3.187"
#
readonly NODE1=""
readonly NODE2=""
readonly NODE3=""
readonly NODE4=""
readonly PGSQL=""
readonly PROXY1=""
readonly PROXY2=""
				
usage() {
echo "Usage: switchto.sh \[ node1 | node2 | node3 | node4 | pgsql | proxy1 | proxy2 \]"
}


ip=""

case $1 in
	node1)
		ip="$NODE1"
		;;
	node2)
		ip="$NODE2"
		;;
	node3)
		ip="$NODE3"
		;;
	node4)
		ip="$NODE4"
		;;
	pgsql)
		ip="$PGSQL"
		;;
	proxy1)
		ip="$PROXY1"
		;;
	proxy2)
		ip="$PROXY2"
		;;
	?)
		usage
		exit 0
		;;
	\*)
		echo "Unkown option $1."
		usage
		exit 1
		;;
esac

if \[\[ -z $ip \]\]; then
echo "You must first edit this file to provide the ip addresses of your AWS hosts."
exit 1
fi

ssh -A ec2-user@$ip

3. Mettez à jour les adresses IP dans le script pour les mapper à vos instances EC2, puis enregistrez le fichier.
4. Appliquez les autorisations au fichier de script :

sudo chmod +x switchto

Utilisation :

Pour passer à un hôte, exécutez la commande suivante :

`./switchto <target>`

Par exemple, pour passer au Nœud 1, exécutez la commande suivante :

`./switchto node1`

## Résolution des problèmes Tableau Server Independent Gateway

La configuration de la passerelle indépendante, d’Okta, de Mellon et de SAML sur Tableau Server peut être un processus sujet aux erreurs. La cause première la plus courante des échecs est une erreur de chaîne. Par exemple, une barre oblique finale (`/` ) sur les URL Okta spécifiées lors de la configuration peut provoquer une erreur de non-concordance liée à l’assertion SAML. Ceci n’est qu’un exemple. Lors de la configuration, il existe de nombreuses occasions de saisir une chaîne incorrecte dans l’une des applications.

### Redémarrer le service tableau-tsig

Commencez (et terminez) toujours le dépannage en redémarrant le service tableau-tsig sur les ordinateurs de la passerelle indépendante. Le redémarrage de ce service est rapide et déclenche souvent le chargement de la configuration mise à jour à partir de Tableau Server.

Exécutez les commandes suivantes pour mettre à jour l’ordinateur de la passerelle indépendante :

sudo su - tableau-tsig

systemctl --user restart tsig-httpd

exit

### Trouver les chaînes incorrectes

Si vous avez fait une erreur de chaîne (erreur de copier/coller, chaîne tronquée, etc.), prenez le temps de parcourir chacun des paramètres que vous avez configurés :

- Configuration de pré-authentification Okta. Examinez attentivement les URL que vous avez définies. Recherchez les barres obliques finales. Vérifiez HTTP versus HTTPS.
- Historique du shell pour la configuration SAML sur le Nœud 1. Vérifiez la commande `tsm authentication saml configure` que vous avez exécutée. Vérifiez que toutes les URL correspondent à celles que vous avez configurées dans Okta. Pendant que vous examinez l’historique du shell à partir du Nœud 1, vérifiez que les commandes `tsm configuration set` qui spécifient les chemins d’accès aux fichiers de configuration Mellon correspondent exactement aux chemins d’accès des fichiers où vous avez copié les fichiers sur la passerelle indépendante.
- Configuration de Mellon sur la passerelle indépendante. Dans l’historique du shell, vérifiez que vous avez créé les métadonnées avec la même chaîne d’URL que celle que vous avez configurée dans Okta et Tableau SAML. Vérifiez que tous les chemins spécifiés dans`/etc/mellon/conf.d/global.conf` sont corrects et que `MellonCookieDomain` est défini sur votre domaine racine, et non sur votre sous-domaine Tableau.

### Recherche dans les journaux pertinents

Si toutes les chaînes semblent correctement définies, vous devez inspecter les journaux pour détecter les erreurs.

Tableau Server consigne les erreurs et les événements dans des dizaines de fichiers journaux différents. La passerelle indépendante se connecte également à un ensemble de fichiers locaux. Nous vous recommandons d’inspecter ces journaux dans l’ordre suivant.

#### Fichiers journaux de la passerelle indépendante

L’emplacement par défaut des journaux de la passerelle indépendante est `/var/opt/tableau/tableau_tsig/logs`

- `access.log` : ce journal est utile dans la mesure où il contient des entrées qui affichent les connexions à partir des nœuds Tableau Server. Si vous obtenez des erreurs de passerelle (ne démarre pas) lorsque vous essayez de démarrer TSM et qu’il n’y a aucune entrée dans le fichier `access.log`, il y a un problème de connectivité de base. Vérifiez toujours la configuration du groupe de sécurité AWS dans un premier temps. Un autre problème courant est une faute de frappe dans `tsig.json`. Si vous effectuez une mise à jour de tsig.json, exécutez `tsm stop` avant d’exécuter `tsm topology external-services gateway update -c tsig.json`. Une fois tsig.json mis à jour, exécutez `tsm start`.
- `error.log` : entre autres entrées, ce journal inclut les erreurs SAML et Mellon.

#### Fichier journal de Tableau Server tabadminagent

L’ensemble de fichiers `tabadminagent` (et non `tabadmincontroller`) inclut les seuls fichiers journaux pertinents pour le dépannage des erreurs liées à la passerelle indépendante.

Vous devez trouver où les erreurs de passerelle indépendante ont été consignées dans `tabdminagent`. Ces erreurs peuvent se trouver sur n’importe quel nœud, mais elles ne se trouvent que sur un seul nœud. Effectuez les étapes suivantes sur chaque nœud du cluster Tableau Server jusqu’à ce que vous trouviez la chaîne « independent » :

1. Localisez l’emplacement du fichier journal tabadminagent sur les nœuds 1 à 4 de Tableau Server dans la configuration EDG :
    
    cd /data/tableau\_data/data/tabsvc/logs/tabadminagent
2. Ouvrez le dernier journal pour lire :
    
    less tabadminagent\_nodeN.log
    
    (remplacez N par le numéro de nœud)
3. Recherchez toutes les instances de « Independent » et « independent » en utilisant la chaîne de recherche suivante :
    
    /ndependent
    
    S’il n’y a pas de correspondance, passez au nœud suivant et répétez les étapes 1 à 3.
4. Lorsque vous obtenez une correspondance : `Shift + G` pour déplacer vers le bas et obtenir les derniers messages d’erreur.

### Recharger le fichier stub httpd

La passerelle indépendante gère la configuration du protocole httpd pour Apache. Une opération générique qui résout souvent les problèmes transitoires consiste à recharger le fichier stub httpd qui amorce la configuration Apache sous-jacente. Exécutez les commandes suivantes sur les deux instances de Ia passerelle indépendante.

1. Copiez le fichier stub dans httpd.conf :
    
    cp /var/opt/tableau/tableau\_tsig/config/httpd.conf.stub /var/opt/tableau/tableau\_tsig/config/httpd.conf
2. Redémarrez le service de passerelle indépendante :
    
    sudo su - tableau-tsig
    systemctl --user restart tsig-httpd
    exit

### Supprimer ou déplacer des fichiers journaux

La passerelle indépendante enregistre tous les événements d’accès. Vous devrez gérer le stockage des fichiers journaux pour éviter de remplir l’espace disque. Si votre disque est plein, la passerelle indépendante ne pourra pas écrire d’événements d’accès et le service échouera. Le message suivant sera consigné dans error.log sur la passerelle indépendante :

(28)No space left on device: \[client 10.0.2.209:54332\] AH00646: Error writing to /var/opt/tableau/tableau\_tsig/logs/access.%Y\_%m\_%d\_%H\_%M\_%S.log

Cet échec se traduira par un état `DEGRADED` pour le nœud `external` lorsque vous exécutez `tsm status -v` sur le Nœud 1 de Tableau. Le nœud `external` dans la sortie d’état fait référence à la passerelle indépendante.

Pour résoudre ce problème, supprimez ou déplacez les fichiers access.log hors du disque. Les fichiers access.log sont enregistrés sur `/var/opt/tableau/tableau_tsig/logs`. Après avoir effacé le disque, redémarrez le service tableau-tsig.

### Erreurs de navigateur

**Requête incorrecte** : une erreur courante pour ce scénario est une erreur « Bad Request » (Requête incorrecte) d’Okta. Ce problème se produit souvent lorsque le navigateur met en cache les données de la session Okta précédente. Par exemple, si vous gérez les applications Okta en tant qu’administrateur Okta, puis tenez d’accéder à Tableau à l’aide d’un autre compte compatible Okta, les données de session provenant des données de l’administrateur peuvent provoquer l’erreur « Bad Request ». Si cette erreur persiste même après la suppression du cache du navigateur local, essayez de valider le scénario Tableau en vous connectant avec un autre navigateur.

Une autre cause de l’erreur « Bad Request » est une faute de frappe dans l’une des nombreuses URL que vous entrez lors des processus de configuration Okta, Mellon et SAML. Vérifiez que vous avez entré tous ces éléments sans erreur.

Souvent le fichier `error.log` sur le serveur de la passerelle indépendante spécifie l’URL à l’origine de l’erreur.

**Introuvable - L’URL demandée était introuvable sur ce serveur** : cette erreur indique l’une des nombreuses erreurs de configuration possibles.

Si l’utilisateur est authentifié avec Okta, puis reçoit cette erreur, il est probable que vous ayez téléchargé l’application de pré-authentification Okta sur Tableau Server lorsque vous avez configuré SAML. Vérifiez que vous avez configuré les métadonnées de l’application Okta Tableau Server sur Tableau Server, et non pas les métadonnées de l’application de pré-authentification Okta

Autres étapes de résolution des problèmes :

- Passez en revue les paramètres de l’application de pré-authentification Okta. Assurez-vous que les protocoles HTTP vs HTTPS sont définis comme spécifié dans cette rubrique.
- Redémarrez tsig-httpd sur les deux serveurs de passerelle indépendants.
- Vérifiez que `sudo apachectl configtest` renvoie « Syntax OK » sur les deux passerelles indépendantes.
- Vérifiez que l’utilisateur test est affecté aux deux applications dans Okta.
- Vérifiez que l’adhérence est activée sur l’équilibreur de charge et les groupes cibles associés

### Vérifier la connexion TLS de Tableau Server à la passerelle indépendante

Utilisez la commande `wget` pour vérifier la connectivité et l’accès de Tableau Server à la passerelle indépendante. Des variantes de cette commande peuvent vous aider à comprendre si des problèmes de certificat causent des problèmes de connexion.

Par exemple, lancez la commande `wget` pour vérifier le protocole de maintenance (HK) à partir de Tableau Server ;

`wget https://ip-10-0-1-38.us-west-1.compute.internal:21319`

Créez l’URL avec la même adresse d’hôte que celle que vous avez incluse pour l’option d’hôte du fichier tsig.json. Spécifiez le protocole `https` et ajoutez l’URL avec le port HK `21319`.

Pour vérifier la connectivité et ignorer la vérification du certificat :

`wget https://ip-10-0-1-38.us-west-1.compute.internal:21319 --no-check-certificate`

Pour vérifier que le certificat CA racine pour TSIG est valide :

`wget https://ip-10-0-1-38.us-west-1.compute.internal:21319 --ca-certificate=tsigRootCA.pem`

Si Tableau est capable de communiquer, il peut y avoir des erreurs liées au contenu, mais il n’y aura pas d’erreurs liées à la connexion. Si Tableau ne parvient pas du tout à se connecter, commencez par vérifier la configuration du protocole dans les groupes de pare-feu/sécurité. Par exemple, les règles entrantes du groupe de sécurité où réside la passerelle indépendante doivent autoriser TCP 21319.