---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2de0781d19218e5512bfbf94e140534fcc0af6a028844f8f1478d2ac2d28eb6f
title: Configuration des proxys et des équilibreurs de charge pour Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/proxy.md
canonical_url: https://help.tableau.com/current/server/fr-ca/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a251344e5f1c9d43684618a0631145724ad06052671e3ceaef605b0d3269e54
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configuration des proxys et des équilibreurs de charge pour Tableau Server

Dans la plupart des entreprises, Tableau Server doit communiquer avec Internet.Tableau Server a été conçu pour fonctionner à l’intérieur d’un réseau interne protégé.Ne configurez pas Tableau Server directement sur Internet ou dans une DMZ.Au lieu de cela, les communications entre votre réseau et Internet doivent utiliser un intermédiaire via des serveurs proxy.Les serveurs proxy de transfert arbitrent le trafic depuis l’intérieur du réseau vers des cibles sur Internet.Les serveurs proxy inverses et les équilibreurs de charge servent d’intermédiaire au trafic entre Internet vers les cibles au sein du réseau.

## Qui devrait lire cet article?

Cet article s’adresse aux professionnels informatiques avec une expérience de la mise en réseau générale, de l’équilibrage de charge et des solutions proxy de passerelle.Cet article décrit la manière et le moment où Tableau nécessite un accès Internet, et décrit comment configurer votre réseau et Tableau pour utiliser les serveurs proxy et les équilibreurs de charge pour un accès à Internet.Il existe plusieurs solutions tiers disponibles. Par conséquent, une partie du contenu de l’article est forcément générique.

Avant de configurer un serveur proxy, consultez [Communication avec Internet](https://help.tableau.com/current/server/fr-ca/plan_network.htm).

## Configurer un serveur proxy de transfert

Pour activer la communication de Tableau Server vers Internet, déployez Tableau Server derrière un serveur de proxy de transfert.Lorsque Tableau Server doit accéder à Internet, il n’envoie pas la requête directement depuis Internet.À la place, il envoie la requête vers le proxy de transfert, qui à son tour, transfère la requête.Les proxy de transfert aident les administrateurs à gérer le trafic provenant d’Internet pour les tâches telles que l’équilibrage de charge, le blocage d’accès aux sites, etc.

Si vous utilisez un proxy de transfert, vous devez configurer les ordinateurs qui exécutent Tableau Server dans le réseau pour envoyer le trafic vers le proxy de transfert.Tableau Server ne prend pas en charge l’authentification par relais activé ou par proxy manuel.

Si vous exécutez l’authentification OpenID avec une solution de proxy de transfert, des configurations supplémentaires sont requises.Consultez [Configurer OpenID pour qu’il fonctionne avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/openid_auth_server_config.htm#Configur).

### Configurer Tableau Server sur Windows pour qu’il utilise un proxy de transfert

Les étapes de configuration des options Internet sur l’ordinateur Tableau Server dépendent du scénario correspondant à votre entreprise, parmi lesquels :

- **Votre organisation n’utilise pas une solution de proxy de transfert**.Si votre organisation n’utilise pas une solution de proxy et que l’ordinateur où vous installez Tableau Server peut communiquer avec Internet, vous n’avez pas besoin de suivre les procédures ici.
- **Une solution proxy est déployée et les fichiers de configuration automatiques définissent les paramètres de connexion**.Si votre organisation utilise des fichiers de configuration automatiques (tels que les fichiers PAC ou `.ins`) pour spécifier les informations de connexion Internet, vous pouvez utiliser ces informations dans la boîte de dialogue des flux sur le Web dans Windows.Pour plus d’informations, consultez l’article [Enable Automatic Detection and Configuration of Browser Settings](https://technet.microsoft.com/fr-ca/library/bb496465.aspx) (Activer la détection et la configuration automatiques des paramètres du navigateur) sur le site de support Microsoft.
- **Une solution proxy est installée mais les fichiers de configuration automatiques ne sont pas déployés**.Dans ce cas de figure, vous devez configurer les paramètres LAN sur l’ordinateur Windows exécutant Tableau Server afin que les connexions à votre serveur proxy soient exécutées dans le contexte de sécurité associé au compte Exécuter en tant qu’utilisateur.Vous devez également configurer `localhost` et les autres instances internes Tableau Server en tant qu’exceptions.

La procédure suivante décrit les étapes pour le dernier scénario—une solution proxy sans fichiers de configuration automatiques, où Tableau Server fonctionne sous Windows.

**Remarque :** si vous utilisez une installation distribuée de Tableau Server, effectuez les procédures suivantes sur le nœud du serveur initial et sur chaque nœud supplémentaire.

#### Étape 1 : Ajouter le compte Exécuter en tant que service au groupe Administrateurs locaux

Pour cette procédure, vous devez vous connecter à l’ordinateur Tableau Server avec un compte Exécuter en tant que service.Par défaut, la politique « se connecter localement » ne s’applique pas au compte Exécuter en tant que service.Vous devez donc ajouter provisoirement le compte Exécuter en tant que service au groupe Administrateurs locaux.

Si vous n’avez pas encore installé Tableau Server sur l’ordinateur, consultez [Modifier le compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-ca/runas_acct.htm).Si vous avez déjà installé Tableau Server et configuré le compte Exécuter en tant que service, vous pouvez déterminer le nom du compte Exécuter en tant que service en vous connectant à l’interface utilisateur Web TSM.Le compte Exécuter en tant que service de Tableau Server est répertorié dans l’onglet Sécurité de la fenêtre Configuration.Consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/sign_in_tsm.htm).

Ajoutez le compte Exécuter en tant que service au groupe Administrateurs locaux en suivant les étapes de la rubrique [Ajouter un membre à un groupe local](https://technet.microsoft.com/fr-ca/library/cc739265\(v=ws.10\).aspx) sur le site Web de Microsoft.Lorsque vous avez terminé de configurer les informations de proxy de transfert, vous supprimerez le compte Exécuter en tant que service du groupe Administrateurs locaux.

#### Étape 2 : Configurer le serveur proxy avec les paramètres LAN de Windows

1. À l’aide du compte Exécuter en tant que service, connectez-vous à l’ordinateur où Tableau Server est installé ou sera installé.
2. Ouvrez la boîte de dialogue Paramètres du réseau local.(Pour accéder rapidement à cette boîte de dialogue, recherchez `Internet Options` dans le menu Démarrer de Windows.Dans la boîte de dialogue Propriétés Internet, sélectionnez l’onglet Connexions, puis cliquez sur Paramètres LAN.)
3. Sous Serveur proxy, sélectionnez Utiliser un serveur proxy pour le réseau, entrez l’adresse du serveur proxy, puis sélectionnez Contourner le serveur proxy pour les adresses locales.

![Une boîte de dialogue avec des options permettant de configurer un réseau local.](/tableau/current/fr-ca/server/fr-ca/Img/proxy_forward_ie_lan_settings_config.png)

Laissez cette boîte de dialogue ouverte et passez à l’étape suivante.

#### Étape 3 : Ajouter des exceptions pour contourner le serveur proxy

Ajoutez des exceptions à cette configuration proxy pour garantir que toutes les communications au sein d’un groupement Tableau Server local (si vous en disposez d’un actuellement ou en disposerez d’un ultérieurement) ne transitent pas par le serveur proxy.

1. Dans la boîte de dialogue Paramètres LAN, cliquez sur Avancé.(Ce bouton n’est disponible que si vous avez activé l’option permettant d’utiliser un serveur proxy pour le LAN.)
2. Dans la boîte de dialogue Paramètres du serveur proxy, dans le champ Exceptions, entrez ce qui suit :
    
    - `localhost`
    - Les noms de serveur et les adresses IP des autres ordinateurs Tableau Server appartenant au même groupement.
    
    Utilisez des points-virgules pour séparer les éléments.
3. Fermez les boîtes de dialogue Paramètres du proxy et Paramètres du réseau local (LAN).
4. Dans la boîte de dialogue Propriétés Internet, cliquez sur OK pour appliquer les paramètres.

Restez connecté à l’ordinateur et passez à l’étape suivante.

#### Étape 4 : Vérifier que les paramètres de proxy n’entrent pas en conflit avec les variables d’environnement Windows

Certaines entreprises configurent les paramètres proxy de transfert comme variables d’environnement dans le système d’exploitation Windows.Si ces paramètres sont configurés sur l’ordinateur qui exécutent Tableau Server, vous devez vérifier qu’ils ne sont pas en conflit avec les configurations effectuées jusque-là.

Cette vérification est importante si votre version de Tableau Server est activée pour prendre en charge l’octroi de licences ATR.L’octroi de licences ATR est activée par défaut dans Tableau Server version 2021.4 et versions ultérieures.

1. Sur l’ordinateur personnel exécutant Tableau Server, entrez « Paramètres système avancés » dans la zone de recherche puis cliquez sur Entrée pour ouvrir la zone **Propriétés système**.
2. Dans l’onglet **Avancé**, cliquez sur **Variables d’environnement**.
3. Faites défiler le champ **Variables système**.
    
    Si `http_proxy` ou `https_proxy` est spécifié, vérifiez que les valeurs ne sont pas en conflit avec l’adresse du serveur proxy configurée à l’étape suivante.
    
    - Si les paramètres existants ne sont pas en conflit, passez à « Étape 5 : Tester la configuration du proxy ».
    - Si les paramètres existants entrent en conflit, créez une nouvelle variable nommée `no_proxy` et entrez :
        
        - le nom d’hôte,
        - Adresse IP
        
        Par exemple, `localhost,192.168.0.10`.Pour plus d’informations, consultez l’article de Microsoft MSDN, [Set Environment Variables](https://msdn.microsoft.com/fr-ca/library/hh272656\(v=vs.120\).aspx) (Définir des variables d’environnement).
4. Cliquez sur **OK**.

#### Étape 5 : Vérifier que les paramètres de proxy WinHTTP n’entrent pas en conflit avec les paramètres de réseau local de Windows

Si Server ATR est activé (il est activé par défaut dans Tableau Server 2021.4 ou version ultérieure), vérifiez que le proxy WinHTTP est configuré et n’entre pas en conflit avec les paramètres LAN de Windows.

1. À l’aide du compte Exécuter en tant que service, connectez-vous à l’ordinateur où Tableau Server est installé ou sera installé.
2. Ouvrez l’invite de commande et utilisez la commande suivante pour confirmer la configuration actuelle :
    
    `netsh winhttp show proxy`
3. Configurez le proxy pour WinHTTP à l’aide de l’une des méthodes suivantes :
    
    - Utilisez la commande suivante si vous importez la configuration à partir des paramètres LAN de Windows :
        
        `netsh winhttp import proxy source=ie`
    - Utilisez la commande suivante pour configurer le proxy WinHTTP séparément :
        
        `netsh winhttp set proxy _<proxy server>__<proxy bypass list>_`
    
    Pour plus d’informations, consultez [Configurer manuellement le serveur proxy à l’aide de la commande netsh](https://docs.microsoft.com/fr-ca/microsoft-365/security/defender-endpoint/configure-proxy-internet?view=o365-worldwide#configure-the-proxy-server-manually-using-netsh-command) sur le site Web de Microsoft.
4. Vérifiez que les paramètres de proxy n’entrent pas en conflit avec d’autres configurations de proxy Windows.

#### Étape 6 : Tester la configuration du proxy

Pour tester les nouvelles configurations, tout en étant connecté avec le compte Exécuter en tant que service sur l’ordinateur Tableau Server, ouvrez un navigateur Web et testez les URL Tableau suivantes :

[`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json)et [`https://api.mapbox.com/`](https://api.mapbox.com/) vous invitent à télécharger un fichier json.

#### Étape 7 : Supprimer le compte Exécuter en tant que service du groupe Administrateurs locaux

Après avoir testé les paramètres proxy, supprimez le compte Exécuter en tant que service du groupe Administrateurs locaux.Si vous laissez le compte Exécuter en tant que service dans le groupe d’administrateurs, vous élevez inutilement les droits d’accès du groupe Exécuter en tant que service et augmentez les risques pour la sécurité.

Redémarrez Tableau Server pour vous assurer que toutes les modifications ont été appliquées.

## Utilitaire de rapports sur les pannes serveur

Si votre entreprise utilise un serveur proxy pour se connecter à Internet, vous devez configurer l’utilitaire de rapports sur les pannes serveur de Tableau Server pour utiliser le proxy.Même si vous avez déjà configuré Tableau Server pour utiliser un proxy, vous devez également configurer l’utilitaire de rapports sur les pannes serveur séparément.Pour configurer le proxy pour l’utilitaire de rapports sur les pannes serveur, consultez [Configurer l’utilitaire de rapports sur les pannes serveur](https://help.tableau.com/current/server/fr-ca/crashdata_server_config_keys.htm).

## Comment fonctionne un proxy inverse et un équilibreur de charge avec Tableau Server

Les proxys inverses et les équilibreurs de charge sont des serveurs qui reçoivent des requêtes de clients externes (Internet) et les transfèrent à Tableau Server.Avec ces solutions, Tableau Server est disponible à Internet sans avoir à exposer l’adresse IP individuelle de cette instance Tableau Server spécifique sur Internet.Elles peuvent également agir comme des périphériques d’authentification et de passage direct, pour qu’aucune donnée ne soit stockée où des personnes extérieures à l’entreprise pourraient les obtenir.Cette exigence vaut particulièrement pour les organisations qui sont soumises à diverses réglementations sur la protection de la vie privée, telles que PCI, HIPAA ou SOX.

Le schéma suivant montre le chemin de communication lorsqu’un client envoie une demande à Tableau Server qui est configuré pour fonctionner avec un proxy inverse et/ou un équilibreur de charge (LB).

![Schéma du flux de données entre un ordinateur, le nuage et un serveur.](/tableau/current/fr-ca/server/fr-ca/Img/everybody_client_access_reverse_proxy.PNG)

1. Un client externe initie une connexion vers Tableau Server.Le client utilise l’URL publique qui a été configurée pour le serveur proxy inverse/LB, par exemple `https://tableau.example.com`.(Le client ne sait pas qu’il accède à un proxy inverse/LB.)
2. Le proxy inverse mappe cette requête, qui à son tour la transforme en requête Tableau Server.Dans certains scénarios, vous pouvez configurer le serveur proxy inverse de manière à ce qu’il authentifie le client (à l’aide de SSL/TLS) comme condition préalable à la transmission de la demande à Tableau Server.
3. Tableau Server reçoit la demande et envoie sa réponse au proxy inverse/LB.
4. Le proxy inverse/LB renvoie le contenu au client.Le client, de son côté, ne voit qu’une interaction avec Tableau Server, et ne peut pas savoir que la communication est passée par un ou des serveurs intermédiaires.

## TLS/SSL

Selon votre scénario de passerelle, vous devriez envisager de configurer les serveurs proxy inverses et d’équilibreurs de charge de manière à ce qu’ils utilisent TLS/SSL pour tout trafic externe à votre réseau.Ces mesures contribuent à assurer confidentialité, intégrité du contenu et authentification.Sauf si vous avez déployé d’autres mesures de sécurité pour protéger le trafic entre votre passerelle Internet et Tableau Server, nous vous recommandons également de configurer SSL entre le proxy de passerelle et Tableau Server.Vous pouvez utiliser des certificats internes ou auto-signés pour chiffrer le trafic entre les instances Tableau Server et les autres ordinateurs internes.

## Accès mobile

Tableau Server ajoute un en-tête X à toutes les réponses HTTP pour les sessions Tableau Mobile.Par défaut, la plupart des solutions proxy conservent les en-têtes X.Si votre solution passerelle ne conserve pas les en-têtes X, vous aurez besoin de configurer votre serveur proxy et équilibreur de charge de manière à conserver l’en-tête suivant pour toutes les réponses HTTP pour les sessions des clients Mobile : `X-Tableau: Tableau Server`.

Si vous avez configuré l’authentification au niveau de la passerelle, votre serveur proxy/LB doit répondre aux demandes HTTP Tableau Mobile avec une réponse HTTP 302.La réponse 302 doit inclure une redirection vers la page de connexion du fournisseur d’identité.Pour afficher un diagramme décrivant la séquence d’authentification 302, consultez [Séquence d’authentification Tableau Mobile](https://community.tableau.com/s/question/0D54T00000G54tDSAR/tableau-mobile-reverse-proxy-authentication-sequence) dans la communauté Tableau.

## Proxy inverse, équilibreur de charge et authentification utilisateur

Tableau Server authentifiera toujours les utilisateurs.Ceci signifie que même si vous authentifiez les connexions entrantes au niveau de la passerelle de votre organisation, Tableau Server authentifiera toujours l’utilisateur.

Toutefois, tous les clients ne prennent pas en charge l’authentification utilisateur avec une solution passerelle :

- Pour les navigateurs Web pris en charge, vous pouvez utiliser SAML, OpenID Connect, Kerberos, les billets de confiance ou l’authentification manuelle avec proxy inverse/LB.
- Tableau Mobile prend en charge SAML ou l’authentification manuelle avec proxy inverse/LB.La version iOS de Tableau Mobile prend également en charge Kerberos ou l’authentification manuelle avec proxy inverse/LB.La même recommandation ci-dessus s’applique.
- Tableau Prep ne prend pas en charge l’authentification avec proxy inverse ou équilibreur de charge.Pour un accès à distance, utilisez une solution VPN ou configurez vos services passerelle pour acheminer le trafic de Tableau Prep directement vers Tableau Server pour l’authentification.
- Tableau Desktop prend en charge l’authentification avec un proxy inverse à condition qu’un module d’authentification effectue une pré-authentification sur le proxy inverse avant que le trafic ne soit acheminé vers Tableau Server pour l’authentification finale.Pour plus d’informations, consultez [Partie 5 - Configuration du niveau Web](https://help.tableau.com/current/guides/enterprise-deployment/fr-ca/edg_part5.htm) du _Guide de déploiement de Tableau Server Enterprise_ et [Configurer le module d’authentification avec une passerelle indépendante](https://help.tableau.com/current/server/fr-ca/server_tsig_configure_auth_mod.htm).

Si votre entreprise s’authentifie avec Active Directory :

- Active Directory avec l’option Activer l’ouverture de session automatique (SSPI) n’est pas pris en charge avec un proxy inverse.
- Tableau Server doit être configuré pour un proxy inverse avant de configurer Tableau Server pour Kerberos.Pour plus d’informations, consultez [Configurer Kerberos](https://help.tableau.com/current/server/fr-ca/config_kerberos.htm).

## Configurer Tableau Server pour qu’il fonctionne avec un serveur proxy inverse et/ou un équilibreur de charge

Avant de configurer Tableau Server, vous devez rassembler les informations suivantes relatives à la configuration du serveur proxy.Pour configurer Tableau Server, vous utilisez la commande `tsm configuration set`.Les informations que vous devez collecter correspondent aux options dont vous aurez besoin lors de l’exécution de `tsm`.

La plupart des options tsm suivantes sont également utilisées pour configurer les déploiements Tableau Server fonctionnant derrière un équilibreur de charge.Pour plus d’informations, consultez [Ajouter un équilibreur de charge](https://help.tableau.com/current/server/fr-ca/distrib_lb.htm).

<table class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><thead><tr><th>Élément</th><th>Description</th><th>Option <code>tsm configuration set</code> correspondante</th></tr></thead><tbody><tr><td style="font-weight: normal;"><span style="font-weight: normal;">Adresse IP</span> ou <code>CNAME</code></td><td><p>Vous pouvez saisir une adresse IP ou un CNAME pour cette option.</p><p>L’adresse ou les adresses IP publiques des serveurs proxy et d’équilibreur de charge.Cette adresse doit être au format IPv4, par exemple <code>203.0.113.0</code>, et elle doit être statique.</p><p>Si vous ne pouvez pas fournir une IP statique, ou si vous utilisez des serveurs proxy dans le nuage ou des équilibrages de charge externes, vous pouvez spécifier la valeur CNAME (nom canonique) DNS que les clients utiliseront pour se connecter à Tableau Server.Cette valeur CNAME doit être configurée sur votre solution de proxy inverse pour communiquer avec Tableau Server.</p></td><td><code>gateway.trusted</code></td></tr><tr><td>FQDN</td><td>Le nom de domaine qualifié complet que les personnes utilisent pour accéder à Tableau Server, par exemple <code>tableau.example.com</code>.Tableau Server ne prend pas en charge le changement de contexte pour cette option.Par exemple, l’URL suivante n’est pas prise en charge&nbsp;: <code>example.com/tableau</code>.</td><td><code>gateway.public.host</code></td></tr><tr><td>Non-FQDN</td><td>Tout nom de sous-domaine pour les serveurs proxy ou LB.Dans l’exemple <code>tableau.example.com</code>, le nom de sous-domaine est <code>tableau</code>.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Alias</td><td>Nom(s) d’hôte alternatif(s) public(s) pour les serveurs proxy ou LB.Dans la plupart des cas, les alias sont conçus à l’aide de valeurs CNAME.Il s’agirait par exemple d’un serveur proxy <code>bigbox.example.com</code> et des entrées CNAME <code>ftp.example.com</code> et <code>www.example.com</code>.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Ports</td><td>Les numéros de port pour le trafic du client vers le serveur proxy inverse.</td><td><p><code>gateway.public.port</code></p></td></tr></tbody></table>

Si vous utilisez une installation distribuée de Tableau Server, exécutez les commandes `tsm` suivantes sur le nœud initial de votre groupement.

1. Entrez la commande suivante pour définir le nom de domaine qualifié complet que les clients utiliseront pour atteindre Tableau Server par le biais des serveurs proxy et/ou LB, où `name` est le nom de domaine qualifié complet :
    
    `tsm configuration set -k gateway.public.host -v "_name_"`
    
    Par exemple, si `https://tableau.example.com` est l’adresse à taper dans la barre d’adresse d’un navigateur pour accéder à Tableau Server, entrez cette commande :
    
    `tsm configuration set -k gateway.public.host -v "tableau.example.com"`
2. Entrez la commande suivante pour définir l’adresse ou le CNAME des serveurs proxy et/ou LB, où `server_address` correspond à l’adresse IPv4 ou à la valeur CNAME :
    
    `tsm configuration set -k gateway.trusted -v "_server_ip_address_"`
    
    Si votre organisation utilise plusieurs serveurs proxy er/ou serveurs LB, entrez plusieurs adresses IPv4, séparées par une virgule.Les plages IP ne sont pas prises en charge.Pour améliorer le démarrage et l’initialisation de Tableau Server, minimisez le nombre d’entrées pour `gateway.trusted`.
3. Saisissez la commande suivante pour spécifier des noms alternatifs pour les serveurs proxy/LB, par exemple leurs noms de domaine qualifié complets, des noms qui ne sont pas des noms de domaine qualifiés complets et des alias.S’il y a plus d’un nom, séparez les noms par des virgules.
    
    `tsm configuration set -k gateway.trusted_hosts -v "_name1_, _name2_, _name3_"`
    
    Par exemple :
    
    `tsm configuration set -k gateway.trusted_hosts -v "proxy1.example.com, proxy1, ftp.example.com, www.example.com"`
4. Si le serveur proxy utilise SSL pour communiquer avec Internet, exécutez la commande suivante, qui indique à Tableau que le serveur de proxy inverse utilise le port 443 au lieu du port 80 :
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **Remarque :** si le serveur proxy utilise SSL pour communiquer avec Tableau Server, SSL doit être configuré et activé sur Tableau Server.
5. Entrez la commande suivante pour appliquer le changement de configuration :
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-ca/cli_pending-changes.htm#pending-changes-apply).

## Configurer le serveur proxy inverse ou d’équilibreur de charge pour qu’il fonctionne avec Tableau Server

Lorsqu’un client accède à Tableau Server via un proxy inverse ou un équilibreur de charge, spécifiez les en-têtes de message qui doivent être conservés (ou ajoutés).Plus précisément, tous les serveurs dans la chaîne de message doivent être représentés dans les paramètres `gateway.trusted` et `gateway.trusted_hosts`.

Le graphique suivant affiche des en-têtes d’exemple pour une chaîne de message à saut unique, où le serveur proxy communique directement avec Tableau Server :

![Un diagramme illustrant le flux de données d’un client vers Tableau via un serveur proxy.](/tableau/current/fr-ca/server/fr-ca/Img/everybody_client_access_config.png)

Le graphique suivant affiche des en-têtes d’exemple pour une chaîne à plusieurs sauts, où le message transite par deux serveurs proxy avant de se connecter à Tableau Server :

![Un diagramme des en-têtes transmis d’un client au serveur, via deux serveurs proxy.](/tableau/current/fr-ca/server/fr-ca/Img/proxy_reverse_headers.png)

Le tableau suivant décrit ce que sont ces en-têtes et la manière dont ils sont associés aux paramètres de configuration sur Tableau Server :

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="font-weight: bold;">En-têtes</td><td><b>Description</b></td><td><b>Paramètres Tableau Server associés</b></td></tr><tr><td><code>REMOTE_ADDR</code> et <code>X-FORWARDED-FOR</code> (<code>XFF</code>)</td><td>Tableau Server a besoin de ces en-têtes pour déterminer l’adresse IP&nbsp;de l’origine des requêtes.L’en-tête <code>X-FORWARDED-FOR</code> doit présenter la chaîne d’adresse IP vers Tableau Server pour que les connexions aient lieu.</td><td>L’adresse IP&nbsp;que vous définissez dans <code>gateway.trusted</code> doit correspondre à l’adresse IP présentée dans <code>REMOTE_ADDR</code>. Si vous avez envoyé plusieurs adresses dans <code>gateway.trusted</code>, l’une d’elles doit correspondre à l’adresse IP présentée dans <code>REMOTE_ADDR</code>.</td></tr><tr><td><code>HOST</code> et <code>X-FORWARDED&nbsp;HOST</code> (<code>XFH</code>)</td><td>Ces en-têtes sont utilisés pour générer des liens absolus vers Tableau Server lorsqu’il répond au client.L’en-tête <code>X-FORWARDED-HOST</code> doit présenter les noms d’hôtes à Tableau Server pour que les connexions aient lieu.</td><td>Les noms d’hôtes qui sont présentés dans l’en-tête <code>X-FORWARDED-HOST</code> doivent être inclus dans les noms d’hôtes que vous spécifiez dans <code>gateway.trusted_hosts</code>.</td></tr><tr><td><code>X-FORWARDED-PROTO</code> (<code>XFP</code>)</td><td>Cet en-tête est requis si SSL est activé pour le trafic du client vers le proxy, mais pas pour le trafic du proxy vers Tableau Server.<p>Les en-têtes <code> X-FORWARDED-PROTO</code> jouent un rôle important pour les scénarios où HTTP ou HTTPS n’est pas conservé à chaque étape de la route du message.Par exemple, si le proxy inverse requiert SSL pour les demandes extérieures, mais que le trafic entre le proxy inverse et Tableau Server n’est pas configuré pour utiliser SSL, les en-têtes <code>X-FORWARDED-PROTO</code> sont requis.Certaines solutions de proxy ajoutent automatiquement les en-têtes <code>X-FORWARDED-PROTO</code>, tandis que d’autres ne le font pas.Au bout du compte, selon votre solution de proxy, vous devrez peut-être configurer le transfert de port de manière à ce que la demande soit traduite du port 443 vers le port 80.</p><p>Article connexe de la Base de connaissances&nbsp;: <a href="https://help.salesforce.com/s/articleView?id=001474173&amp;type=1" target="_blank">Erreur «&nbsp;Unable to Sign In&nbsp;» et «&nbsp;Invalid username or password&nbsp;» avec SAML après la mise à niveau</a>.</p></td><td><p>La configuration de port sur le proxy inverse (connexions entrantes du client et connexions sortantes vers Tableau Server) doit être spécifié dans les paramètres correspondants&nbsp;: <code>gateway.public.port</code>, qui est le port que les clients utilisent pour se connecter au proxy.</p><p>Si le serveur proxy utilise SSL pour communiquer avec Tableau Server, SSL doit être configuré et activé sur Tableau Server.</p></td></tr></tbody></table>

## Valider la configuration du proxy inverse et de l’équilibreur de charge

Pour valider la configuration de entre la passerelle et Tableau Server, publiez des classeurs et des sources de données en utilisant la création Web Tableau Server ou Tableau Desktop.Si vous vous connectez avec un navigateur Web à Tableau Server depuis Internet, vérifiez que vous utilisez un [navigateur recommandé](https://www.tableau.com/fr-ca/products/techspecs#server).Publiez et visualisez les classeurs utilisant des sources de données existantes ainsi que des sources de données que vous avez publiées.Utilisez les liens ci-dessous pour vous familiariser avec la connexion à Tableau Server en tant qu’utilisateur final.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 65%;"><col style="width: 35%;"></colgroup><tbody><tr><th>Tâche</th><th>Documentation</th></tr><tr><td>Présentation de la création Web.</td><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/web_author_home.htm" target="_blank">Utiliser Tableau sur le Web</a></td></tr><tr><td>Connectez-vous à Tableau Server depuis <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou un navigateur Web.</td><td><a href="https://help.tableau.com/current/pro/online/windows/fr-ca/sign_in_server.htm" target="_blank">Se connecter à Tableau Server ou Tableau Online</a></td></tr><tr><td>Publiez un classeur sur Tableau Server.</td><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_howto.htm" target="_blank">Publier un classeur</a></td></tr><tr><td>Publiez une source de données.</td><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm" target="_blank">Publier une source de données</a></td></tr><tr><td>Ouvrir le classeur depuis Tableau Server.</td><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/environ_workbooksandsheets_workbooks.htm#open-from-server" target="_blank">Ouverture de classeurs depuis le serveur</a></td></tr><tr><td>Déconnecter le serveur (avec Desktop).</td><td><a href="https://help.tableau.com/current/pro/online/windows/fr-ca/sign_in_server.htm" target="_blank">Se connecter à Tableau Server ou Tableau Online</a></td></tr><tr><td>Téléchargez un classeur depuis un navigateur Web.</td><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/export.htm" target="_blank">Télécharger des classeurs</a></td></tr><tr><td>S’assurer que tabcmd (d’un client non serveur) fonctionne.</td><td><a href="https://help.tableau.com/current/server/fr-ca/tabcmd.htm">tabcmd</a></td></tr></tbody></table>

## Rubriques associées

- [Exigences d’accès Internet pour Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_proxy.htm)
- [Ajouter un équilibreur de charge](https://help.tableau.com/current/server/fr-ca/distrib_lb.htm)