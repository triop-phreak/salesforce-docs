---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a674fb1c2669e87c3093c06a5b66b0e1ee36597a47995bf7ced7c7d5b4cdb788
title: À propos du client Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_client.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c308c6b779e5b1e55cf85f1fef31a656a0b7e7dfb0f77f55a2f55b17cf3305a9
description: Understand the Tableau Bridge client and its requirements for Windows and Linux.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# À propos du client Bridge

Cette rubrique décrit le client Bridge et les exigences relatives à son exécution et son utilisation. Dans la plupart des cas, l’administrateur de site est chargé de l’installation et de la gestion du client.

**Remarque** : la prise en charge des jetons d’actualisation à usage unique (parfois appelés jetons d’actualisation en continu ou rotation des jetons d’actualisation) pour les connexions OAuth a été ajoutée dans Tableau Cloud avec la version 2025.2 (été 2025) et ajoutée dans Tableau Server avec la version 2025.3 si le fournisseur de la source de données le prend en charge. Ces étapes ne sont pas encore prises en charge sur les connexions Tableau Bridge à Tableau Cloud. Si vous utilisez la configuration OAuth externe pour la connexion, consultez la [documentation sur la configuration et l’utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documents de configuration OAuth") dans GitHub pour plus d’informations.

## Présentation des clients pour Linux et Windows

- Le client Bridge est tenu d’activer la connectivité entre Tableau Cloud et les données de réseau privé.
- L’option Client connecté doit être activée pour que le site autorise les clients Tableau Bridge à s’exécuter sans surveillance et, si elle est activée, à prendre en charge l’authentification multifacteur avec l’authentification Tableau.
- Les sessions client sont gérées par des jetons d’actualisation qui sont générés après une connexion réussie à Tableau Cloud à partir du client Bridge. S’il n’a pas été utilisé dans les 14 jours, le jeton d’actualisation expire. Après l’expiration du jeton d’actualisation, une nouvelle connexion à Tableau Cloud est requise. Si un jeton d’actualisation est utilisé régulièrement, sa période d’expiration dépend du moment où un site a été activé. Les jetons d’actualisation générés sur les sites activés en juin 2023 (Tableau 2023.2) ou ultérieurement expirent après 180 jours. Les jetons d’actualisation générés sur tous les autres sites expirent après un an.
- Pour Windows, un seul client peut être installé sur un ordinateur. Pour Linux, un seul client peut être installé par conteneur au sein d’un cluster.
- Les pilotes de base de données appropriés doivent être installés sur l’ordinateur sur lequel le client s’exécute.
- Pour les connexions aux extraits, l’utilisateur connecté à Tableau Cloud depuis le client doit posséder un rôle sur le site Creator, Explorer (peut publier) ou l’un des deux types de rôle d’administrateur de site : Administrateur de site - Creator ou Administrateur de site - Explorer. Si l’utilisateur n’est pas un administrateur de site, il doit être le propriétaire du contenu.
- Pour les connexions en direct, l’utilisateur connecté à Tableau Cloud depuis le client doit posséder l’un des deux rôles d’administrateur de site : Administrateur de site - Creator ou Administrateur de site - Explorer.
- Pour maintenir les connexions en direct, les bases de données auxquelles le contenu Tableau se connecte et _ne peuvent pas_ être accessibles depuis l’Internet public.

### À propos du client Linux Bridge

Vous pouvez déployer le client Tableau Bridge dans un conteneur sous Linux. Pour utiliser Bridge sous Linux, vous devez créer une image Docker personnalisée, installer le package RPM, puis exécuter Bridge à partir de l’image du conteneur. Voir [Installer Bridge pour Linux pour les conteneurs](https://help.tableau.com/current/online/fr-fr/to_bridge_linux_install.htm).

### À propos du client Windows Bridge

Lorsque le client est en cours d’exécution, vous pouvez y accéder depuis la barre d’état système Windows sur l’ordinateur où il est installé.

![Une connexion Tableau Bridge à une source de données en ligne.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_client_overview.png)

Le client est composé des éléments suivants :

1. **Nom du client**, qui est également le nom de l’ordinateur sur lequel le client est installé.
2. **État de la connexion** indique si le client est connecté à Tableau Cloud.
3. **Site** : le site Tableau Cloud sur lequel le client est enregistré.
4. **Menu Paramètres**, qui contient des options pour désactiver les rapports d’erreur et dissocier un lient d’un site.
5. **Sources de données** : par défaut, cette zone affiche une liste des requêtes en direct avec équilibrage de charge (ou mise en pool) par les clients sur l’ensemble du site. Cette liste peut également contenir des sources de données qui ont été affectées à ce client spécifique à l’aide des (anciennes) programmations Bridge.
    
    **Remarque :** cette liste n’affiche pas les sources de données ou les connexions virtuelles actualisées avec les programmations d’actualisation Bridge. Pour voir les sources de données ou les connexions virtuelles actualisées avec les programmations d’actualisation Bridge, accédez à la page Travaux et filtrez sur Actualisations Bridge.
6. **État de la mise en pool** : indique si la source de données fait partie du pool de clients.
    - En direct : un statut En direct indique que la source de données dispose d’une connexion en direct et fait partie du pool de clients. **Remarque :** les connexions virtuelles avec des connexions en direct n’apparaissent pas dans cette liste.
    - Vide : un état vide indique que le client ne fait pas partie du pool. La raison est que la source de données utilise les (anciennes) programmations Bridge.
7. **Anciennes options** : ces options s’affichent lorsque vous les survolez et vous permettent de modifier ou d’afficher les informations de connexion, d’accéder à la programmation et d’exécuter une actualisation manuelle en survolant les sources de données qui utilisent les (anciennes) programmations Bridge.
8. **Mode Client** indique si le client s’exécute en tant qu’application ou en tant que service Windows. Pour plus d’informations, consultez la section ci-dessous.

### Exigences Windows pour les connexions aux extraits

- Pour actualiser les extraits, le client peut s’exécuter sous forme de service Windows ou en tant qu’application.
- Si vous configurez le client pour qu’il s’exécute en tant qu’application, les actualisations n’aboutissent que lorsque l’ordinateur est allumé, et que l’utilisateur Windows est connecté et exécute Bridge.
    
    Si l’ordinateur est éteint, si l’utilisateur se déconnecte de Windows ou s’il quitte le client, les mises à jour pour les sources de données ou connexions virtuelles s’exécutant sur ce client (via le pool ou manuellement) ne pourront pas accéder à Tableau Cloud, et les sources de données ou connexions virtuelles ne seront pas actualisées tant que l’utilisateur ne s’est pas reconnecté. Pendant ce temps, Tableau Cloud envoie des e-mails de notification d’échec de l’actualisation au propriétaire du contenu. Pour plus d’informations, consultez [Arrêter d’actualiser les données via Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_signout_unlink.htm).
- Pour mener à bien sans difficultés des actualisations de sources de données basées sur des fichiers, un client configuré pour s’exécuter en tant que service doit référencer le chemin d’accès UNC complet du fichier source, et non le chemin d’accès du lecteur mappé. Par exemple, utilisez « \\\\filesrv\\Data\\file.csv » au lieu de « C:\\Data\\file.csv ».
    
    Dans le cas d’un client qui a été configuré pour s’exécuter en tant qu’application, nous recommandons vivement que le client référence également le chemin d’accès UNC complet. Pour plus d’informations, consultez [Modifier le chemin d’accès du fichier pour une source de données](https://help.tableau.com/current/online/fr-fr/to_sync_client_settings.htm#file-path).

### Exigences Windows pour les connexions en direct

- Pour exécuter des requêtes en direct, le client peut s’exécuter sous forme de service Windows ou d’application Windows.

- Sur chaque site Tableau Cloud, il peut y avoir plusieurs clients gérant les connexions en direct. Ces clients peuvent également être utilisés pour actualiser les extraits.
- Si vous configurez le client pour qu’il s’exécute en tant qu’application, les requêtes en direct n’ont lieu que lorsque l’ordinateur est allumé, et que l’utilisateur Windows est connecté et exécute Bridge.
    
    Si l’ordinateur est éteint, si l’utilisateur se déconnecte de Windows ou s’il quitte le client, les mises à jour des sources de données ou des connexions virtuelles ne peuvent pas accéder à Tableau Cloud, et le contenu ne peut pas être gardé à jour.

### Mode Application versus mode Service

Le client peut fonctionner dans l’un des deux modes suivants : Application ou Service.

Le mode que le client peut exécuter dépend du compte utilisateur Windows sous lequel il s’exécute, des paramètres du site Tableau Cloud sur lequel le client est enregistré et des besoins généraux d’actualisation des données.

- **Application :** lorsque le client est configuré pour s’exécuter en mode Application, il s’exécute en tant qu’_application_ Windows.
    
    Dans ce mode, le client peut faciliter les requêtes en direct et les actualisations programmées du contenu qui se connecte aux données de réseau privé pendant que l’utilisateur dédié est connecté à Windows. Si l’utilisateur dédié se déconnecte de Windows, le client ne peut pas conserver les requêtes en direct et les actualisations d’extraits programmées.
- **Service :** lorsque le client est configuré pour s’exécuter en mode Service, il s’exécute en tant que _service_ Windows.
    
    Dans ce mode, le client s’exécute en continu, même si l’utilisateur est déconnecté de Windows. Le compte utilisateur Windows doit être membre du groupe d’administrateurs locaux pour exécuter le client en mode service. Le compte doit également pouvoir se connecter en tant qu’utilisateur et mettre en cache les informations d’identification. Ce mode est recommandé pour les clients mis en pool qui effectuent un équilibrage de charge entre les requêtes en ligne d’équilibre et les actualisations programmées. Le mode Service est le mode par défaut.

Conseils sur le mode

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Connexions aux extraits avec actualisation programmée</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Connexion en direct</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Mode Application</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li colspan="2">Configurez rapidement et validez l’option que le client garde à jour les contenus publiées.</li><li colspan="2">Ayez plus de contrôle sur le moment où le client exécute des tâches d’actualisation des données.</li><li colspan="2">N’exige pas que l’utilisateur soit un administrateur local sur l’ordinateur.</li><li colspan="2">Exige que l’utilisateur soit connecté à Windows.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;" rowspan="2">Mode Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li>Configurez le client une fois (si l’ordinateur a besoin de redémarrer, le client se reconnecte automatiquement à <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>).</li><li>Nécessite que le compte utilisateur Windows soit membre du groupe d’administrateurs locaux sur l’ordinateur. En outre, pour actualiser les sources de données basées sur des fichiers, le compte doit disposer d’un accès de domaine au lecteur réseau partagé où les données de fichiers sont hébergées.</li><li>N’exige pas que l’utilisateur soit connecté à Windows.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Recommandé pour l’équilibrage de charge des actualisations. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm" class="xref">Configurer les pools</a>.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Recommandé pour l’équilibrage de charge des requêtes en direct. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm" class="xref">Configurer les pools</a>.</p></td></tr></tbody></table>

### Exigences du client Windows

L’exécution et l’utilisation du client nécessite de respecter un ensemble d’exigences, ainsi que des exigences supplémentaires spécifiques aux tâches d’actualisation des données.

### Exigences de base

- Microsoft Windows 10 ou ultérieur, 64 bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Remarque :** Windows Server 2025 n’est pas encore pris en charge. Pour plus d’informations, consultez l’article de la Base de connaissances du produit [Tableau Server n’est pas compatible avec Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1).
- Tableau recommande d’installer le client Bridge sur un ordinateur dédié derrière votre pare-feu.
- L’ordinateur sur lequel le client s’exécute doit se trouver sur le même domaine Windows et avoir accès à la base de données sous-jacente spécifiée dans la source de données ou la connexion virtuelle.
- L’ordinateur et l’utilisateur Windows doivent tous deux avoir accès aux données sous-jacentes spécifiées dans la source de données ou la connexion virtuelle.
- L’option _Clients connectés_ de Tableau Cloud doit rester activée pour permettre au client de s’exécuter sans surveillance et, si elle est activée, prendre en charge l’authentification multifacteur avec l’authentification Tableau. Pour plus d’informations sur l’option Clients connectés, consultez [Exigence du client connecté pour Tableau Bridge](https://help.tableau.com/current/online/fr-fr/to_connected_clients.htm#bridge).

Pour plus d’informations, consultez [Capacité des pools](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#Pooling).

### Exigences supplémentaires pour le mode Service

- Pour exécuter le client en mode **Service**, le compte utilisateur Windows exécutant Bridge doit être un membre du groupe des administrateurs locaux sur l’ordinateur. L’utilisateur n’a pas besoin d’être connecté à Windows, par contre l’ordinateur doit être allumé avec Windows en cours d’exécution.
- Lorsque vous utilisez le client en mode Service et que vous vous connectez à des données de fichiers hébergées sur un lecteur réseau partagé, le compte doit obligatoirement avoir un accès de domaine au lecteur réseau partagé.

## Réparer un client s’exécutant en mode Service

Il peut arriver occasionnellement que les connexions de connexion cessent de fonctionner normalement pour une raison quelconque. Dans ce cas, une alerte s’affiche et fournit généralement des informations qui vous orientent vers la cause du problème. Toutefois, si Tableau Cloud ne peut pas fournir d’informations de dépannage dans l’alerte, et si vous exécutez Tableau Bridge en tant que service, vous pouvez utiliser la commande Réparer pour essayer de réinitialiser les connexions.

Pour réparer un client en mode Service, dans la barre d’état système Windows, cliquez avec le bouton droit sur l’icône Bridge et sélectionnez Réparer. Le service est alors arrêté puis redémarré, ce qui peut suffire à résoudre le problème.

## Fichiers temporaires

Les fichiers temporaires Bridge se trouvent dans le dossier `C:\Users\<username>\AppData\Local\Temp`.

Les fichiers temporaires sont régulièrement supprimés lorque vous vous connectez à Tableau Cloud ou fermez le client.

- Après une actualisation, les fichiers `TEMP_*` les sont supprimés.
- Les fichiers `hyper_` sont supprimés après la fermeture du client Bridge.
- Le dossier TableauTemp n’est pas supprimé en raison de la configuration système requise.

Le paramètre du client `cleanUpTempDirOnStartUp` détermine s’il faut supprimer les fichiers temporaires au démarrage du client Bridge. Lorsqu’il est défini sur « false », les fichiers temporaires ne sont pas supprimés.