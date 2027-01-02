---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a58d1b8d10948385eba85e6e2c14fe946240830199e0f74a076da1b71c00530
title: Exigences d’approbation de domaine pour les déploiements Active Directory
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/runas_domain.md
canonical_url: https://help.tableau.com/current/server/fr-ca/runas_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8902701adbb5866b0e332e6ccec896acd17ea58002aa15cf22b1d67d88a412fc
description: Understand domain trust requirements for Active Directory deployments of Tableau Server.
---
[Passer au contenu principal](#main-content)

# Exigences d’approbation de domaine pour les déploiements Active Directory

Lorsque vous exécutez Tableau Server dans un environnement Active Directory entre plusieurs domaines (soit dans la même forêt Active Directory soit dans des forêts différentes), certaines fonctionnalités de Tableau sont dépendantes de la relation de confiance entre les domaines. Par exemple, certains administrateurs gèrent les utilisateurs dans des domaines distincts d’où ils déploient des applications de serveur, comme Tableau Server. Dans d’autres structures, un déploiement de Tableau Server peut être partagé avec des partenaires externes ou avec différents partenaires au sein de l’entreprise. Enfin, les sources de données authentifiées par Windows, telles que SQL Server, MSAS ou Oracle, auxquelles Tableau Server se connecte peuvent aussi résider dans d’autres domaines.

Si possible, nous recommandons la configuration d’une relation de confiance bidirectionnelle entre tous les domaines qui interagissent avec Tableau Server. Sinon, Tableau Server peut être configuré de sorte à prendre en charge l’authentification des utilisateurs dans les cas où une relation de confiance unidirectionnelle a été configurée. Dans ce cas, la relation de confiance unidirectionnelle est prise en charge lorsque le domaine dans lequel Tableau Server est installé est configuré pour faire confiance au domaine où les comptes utilisateur résident.

L’illustration suivante représente une relation de confiance unidirectionnelle entre le domaine dans lequel Tableau Server est installé et celui où les comptes utilisateur résident :

![Deux triangles, intitulés respectivement « users.lan » et « dev.local », avec une flèche indiquant « confiance » dirigée vers l’ancienne.](/tableau/current/fr-ca/server/fr-ca/Img/runas_oneway_trust.png)

Dans ce cas de figure, Tableau Server est installé dans le domaine dev.local et les utilisateurs du domaine Active Directory users.lan sont importés dans Tableau Server. Une relation unidirectionnelle est nécessaire ici. En particulier, le domaine dev.local est configuré pour faire confiance au domaine users.lan. Les utilisateurs du domaine users.lan peuvent accéder à Tableau Server dans le domaine dev.local au moyen de leurs informations d’identification Active Directory ordinaires. Toutefois, il vous faudra peut-être modifier le surnom du domaine dans Tableau Server pour que les utilisateurs puissent se connecter avec. Consultez [Tableau Knowledge Base](http://kb.tableau.com/articles/Issue/users-from-new-domain-unable-to-log-in-and-do-not-appear-in-user-list?lang=fr-ca) pour plus d’informations.

Lorsque vous configurez Tableau Server pour ce scénario, spécifiez le domaine utilisateur principal durant l’installation. Consultez [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server/fr-ca/config_general.htm). Pour être sûr que Tableau Server puisse se connecter à d’autres domaines Active Directory, vous devez également spécifier d’autres domaines auxquels Tableau Server se connecte en définissant l’option `wgserver.domain.accept_list` avec TSM. Pour plus d’informations, consultez [wgserver.domain.accept\_list](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm#wgserver-domain-acceptlist).

Le compte Exécuter en tant que service doit également avoir un accès en lecture (interrogation) à chaque domaine depuis lequel les utilisateurs seront importés.

**Remarque :** Dans certains scénarios où le compte Exécuter en tant que service n’est pas autorisé à interroger un domaine secondaire hébergeant les utilisateurs, il peut être nécessaire de configurer la liaison LDAP avec un compte autorisé sur tous les domaines utilisateur. Pour ce faire, nous vous recommandons d’utiliser la liaison gssapi au lieu de la liaison simple. Pour plus d’informations, consultez [LDAP avec liaison GSSAPI (Kerberos)](https://help.tableau.com/current/server/fr-ca/plan_identity_store.htm#gssapi).

L’authentification unique Kerberos est prise en charge avec cette relation de confiance unidirectionnelle.

Consultez la [Gestion des utilisateurs dans les déploiements avec magasins d’identités externes](https://help.tableau.com/current/server/fr-ca/users_manage_ad.htm) pou comprendre comme le format des domaines multiples, des domaines, des noms de domaine, NetBIOS et du nom d’utilisateur Active Directory influence la gestion utilisateur de Tableau.

### Connexion à des données en direct dans des relations de confiance unidirectionnelles.

Dans une relation de confiance unidirectionnelle, les utilisateurs qui se connectent à Tableau Server peuvent se connecter aux données en direct hébergées dans le nuage ou dans un autre source de données locale qui ne dépend pas de l’authentification Windows.

Les sources de données nécessitant une authentification Windows sont parfois associées à d’autres contraintes d’authentification qui compliquent le cas de figure ou empêchent même les utilisateurs Tableau Server de se connecter. La raison est que Tableau Server utilise le compte Exécuter en tant que service pour l’authentification avec des sources de données de ce type. Si vous exécutez Tableau Server dans un domaine différent de celui des sources de données qui utilisent l’authentification Windows, vérifiez que le compte Exécuter en tant que service utilisé pour Tableau Server peut accéder à la source de données.