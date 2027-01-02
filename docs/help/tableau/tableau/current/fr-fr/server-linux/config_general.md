---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0f8042d0eb283cfc2578d4b2ba28aebcf5c345c09d2b925bf817d4cd24efd5e
title: Configurer les paramètres du nœud initial
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_general.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8389aa58137901132897d4bb5d9f32a335b84b73964874fb01964cfd4477e0c2
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres du nœud initial

Cette rubrique décrit comment configurer des paramètres serveur essentiels dans le cadre du processus d’installation initiale de Tableau Server.

## Conditions préalables

Avant de poursuivre avec les procédures décrites dans cette rubrique, vérifiez que les conditions préalables suivantes sont remplies comme décrit dans [Installer et configurer Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/install_config_top.htm) :

- [Installer et initialiser TSM](https://help.tableau.com/current/server-linux/fr-fr/setup.htm)
- [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/activate.htm)

Vous devrez peut-être aussi configurer votre pare-feu local pour le trafic Tableau Server. Consultez [Configurer le pare-feu local](https://help.tableau.com/current/server-linux/fr-fr/config_firewall_linux.htm)

Une fois que vous avez activé et enregistré Tableau Server, le programme d’installation affiche la page Installation.

**Remarque** : si vous avez besoin de configurer Tableau Server pour la connexion à un répertoire LDAP qui n’est pas Active Directory, vous devez utiliser l’interface en ligne de commande TSM.

![Un formulaire de configuration qui vous permet de définir le magasin d’identités, le port de passerelle, les données d’utilisation du produit et les exemples de classeurs.](/tableau/current/fr-fr/server-linux/fr-fr/Img/config_setup_default_lin.png)

### Paramètres du magasin d’identités

Vous devez configurer les paramètres du magasin d’identités pour l’ordinateur Tableau Server. Le magasin d’identités gère les comptes Tableau Server. Vous pouvez configurer le magasin d’identités de manière à le synchroniser avec un répertoire externe (par exemple OpenLDAP ou Active Directory) ou vous pouvez configurer le magasin d’identités pour qu’il gère et stocke les comptes sur Tableau Server. Si vous comptez utiliser une solution d’authentification unique (OpenID, SAML, Kerberos, etc), consultez les rubriques suivantes avant de configurer le magasin d’identités :

- [Magasin d’identités](https://help.tableau.com/current/server-linux/fr-fr/plan_identity_store.htm)
- [Authentification](https://help.tableau.com/current/server-linux/fr-fr/security_auth.htm)

**Important** : une fois que vous avez configuré et appliqué les paramètres du magasin d’identités, vous ne pouvez plus les modifier.

Si vous sélectionnez Active Directory, Tableau Server renseigne les champs Domaine et NetBIOS depuis l’ordinateur sur lequel vous exécutez le programme d’installation. Dans certains cas, le programme d’installation peut ne pas afficher ces attributs. Pour plus d’informations sur la manière dont Tableau Server se connecte et communique avec Active Directory, consultez [Gestion des utilisateurs dans les déploiements avec magasins d’identités externes](https://help.tableau.com/current/server-linux/fr-fr/users_manage_ad.htm).

Tableau Server exige un accès en lecture à Active Directory.

Vous pouvez utiliser la liaison simple ou la liaison GSSAPI pour authentifier Tableau Server avec Active Directory. Si Tableau Server a besoin d’accéder à des domaines en dehors du domaine où vous effectuez l’installation, vous devrez créer des comptes de liaison en double. Voir [Dupliquer des comptes de liaison pour l’approbation de domaine](https://help.tableau.com/current/server-linux/fr-fr/runas_domain.htm#Duplicat).

Nous vous recommandons de configurer une chaîne cryptée pour LDAP. Consultez [Configurer le canal crypté vers le magasin d’identités externe LDAP](https://help.tableau.com/current/server-linux/fr-fr/config_encrypt_ldap.htm).

**Liaison simple LDAP**

![Fenêtre du magasin d’identités avec un message indiquant que vous ne pouvez pas modifier le magasin d’identités après l’initialisation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tsm-ui-setup-id-store-ad-linux.png)

Si vous utilisez la liaison simple pour vous authentifier avec Active Directory, entrez un nom de domaine et un mot de passe.

**Liaison GSSAPI LDAP**

![Fenêtre du magasin d’identités avec un message indiquant que vous ne pouvez pas modifier le magasin d’identités après l’initialisation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tsm-ui-setup-id-store-ad-linux-gssapi.png)

Pour une liaison avec GSSAPI, vous pouvez utiliser une liaison avec des informations d’identification ou avec un fichier keytab. Si vous utilisez un fichier keytab, nous vous recommandons de créer un keytab spécifiquement pour le service Tableau Server. Consultez [Comprendre la configuration requise du fichier keytab](https://help.tableau.com/current/server-linux/fr-fr/kerberos_keytab.htm).

### Port de passerelle

Le port par défaut pour l’accès Web à Tableau Server (via HTTP) est le port 80. Si le programme d’installation détermine que le port 80 est en cours d’utilisation lorsque vous installez Tableau Server pour la première fois, un port alternatif (par exemple le port 8000) est utilisé et affiché dans la zone du numéro de port.

Vous pouvez souhaiter modifier le port pour d’autres besoins de réseau, par exemple si vous utilisez un pare-feu ou un proxy matériel en amont de l’hôte Tableau Server, ce qui peut rendre l’exécution d’un système dorsal sur le port 80 non souhaitable.

![Le numéro de port de la passerelle par défaut est 80.](/tableau/current/fr-fr/server-linux/fr-fr/Img/config_setup_gw.png)

### Données d’utilisation du produit

Par défaut, Tableau Server partage les données d’utilisation avec Tableau, ce qui nous aide à mieux comprendre comment vous utilisez nos produits, à améliorer votre expérience globale et à concevoir des fonctionnalités hautement intelligentes qui renforcent l’efficacité de Tableau.

Désélectionnez cette option si vous ne voulez pas que les données d’utilisation soient envoyées à Tableau.

![Option permettant de désactiver la possibilité d’envoyer des données d’utilisation à Tableau.](/tableau/current/fr-fr/server-linux/fr-fr/Img/config_setup_prod_usage.png)

Vous pouvez également modifier ce paramètre après l’installation, dans l’onglet Maintenance TSM de l’interface utilisateur Web TSM ou à l’aide de l’interface CLI TSM. Pour plus d’informations, consultez [Données d’utilisation du serveur](https://help.tableau.com/current/server-linux/fr-fr/usage_data_server.htm).

### Installation d’un exemple de classeur

Par défaut, Tableau Server installe des exemples de classeurs dans le site par défaut lorsque vous initialisez le serveur.

![Boîte de dialogue de configuration avec option permettant d’inclure des exemples de classeurs.](/tableau/current/fr-fr/server-linux/fr-fr/Img/config_setup_samples.png)

Sinon, vous pouvez publier des exemples après l’installation en utilisant la commande tabcmd [publishsamples](https://help.tableau.com/current/server-linux/fr-fr/tabcmd_cmd.htm#publishsamples).

### Initialisation de l’installation

Après avoir configuré les options sur cette page, cliquez sur Initialiser.

Le processus d’initialisation peut demander un certain temps. Une fois l’initialisation terminée, la page suivante s’affiche :

![Boîte de dialogue indiquant la réussite de l’initialisation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/config_setup_initialize_complete.png)

Tout d’abord, configurez le magasin d’identités, les paramètres de la passerelle et l’installation de l’exemple de classeur. Ensuite, appliquez les modifications, vérifiez éventuellement votre connexion LDAP, puis initialisez Tableau Server

### Configurer les paramètres du magasin d’identités

Vous devez configurer les paramètres du magasin d’identités pour l’ordinateur Tableau Server.

**Important** : une fois que vous avez configuré et appliqué les paramètres du magasin d’identités, vous ne pouvez plus les modifier.

Utilisez le modèle json dans [Entité identityStore](https://help.tableau.com/current/server-linux/fr-fr/entity_identity_store.htm) pour créer un fichier json. Après avoir rempli les options avec les valeurs appropriées, vous pouvez transmettre le fichier json avec cette commande :

`tsm settings import -f path-to-file.json`.

### Configurer les paramètres de passerelle (facultatif)

Selon les exigences de votre réseau, vous devrez peut-être configurer les paramètres de passerelle pour l’ordinateur Tableau Server. Par exemple, si vous activez SSL ou que vous configurez l’accès à Tableau Server avec un proxy inverse, vous devrez peut-être configurer les paramètres de passerelle. Consultez [Entité gatewaySettings](https://help.tableau.com/current/server-linux/fr-fr/entity_gateway.htm) pour plus d’informations.

Utilisez le modèle json dans [Entité gatewaySettings](https://help.tableau.com/current/server-linux/fr-fr/entity_gateway.htm) pour créer un fichier json. Après avoir rempli les options avec les valeurs appropriées, vous pouvez transmettre le fichier json avec cette commande :

`tsm settings import -f path-to-json-file.json`.

### Configurer les données d’utilisation du produit (facultatif)

Par défaut, Tableau Server partage les données d’utilisation avec Tableau pour nous aider à mieux comprendre comment vous utilisez nos produits. Ces informations nous aident à améliorer votre expérience globale et à concevoir des fonctionnalités hautement intelligentes qui renforcent l’efficacité de Tableau.

Tableau ne recueille que des données de comportement et d’utilisation, jamais les valeurs de vos bases de données confidentielles, et vos données d’utilisation ne sont jamais partagées ni vendues. Notre seul objectif est d’améliorer votre expérience Tableau.

Si vous ne voulez pas partager les données d’utilisation du produit, utilisez le modèle json dans l’[Entité shareProductUsageDataSettings](https://help.tableau.com/current/server-linux/fr-fr/entity_usage.htm) pour créer un fichier json, et spécifiez une valeur de `false`. Transmettez ensuite le fichier json avec cette commande :

`tsm settings import -f path-to-json-file.json`.

Vous pouvez également modifier ce paramètre après l’installation, dans l’onglet Maintenance TSM ou à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez [Données d’utilisation du serveur](https://help.tableau.com/current/server-linux/fr-fr/usage_data_server.htm).

### Configurer l’installation des exemples de classeur (facultatif)

Par défaut, Tableau Server installe des exemples de classeurs dans le site par défaut lorsque vous initialisez le serveur.

Si vous ne souhaitez pas installe des exemples de classeurs pendant l’installation, exécutez la commande suivante :

`tsm configuration set -k install.component.samples -v false`

Vous pouvez publier des exemples après l’installation en utilisant la commande tabcmd [publishsamples](https://help.tableau.com/current/server-linux/fr-fr/tabcmd_cmd.htm#publishsamples).

### Appliquer les changements de configuration en attente

Maintenant que vous avez créé et paramétré la configuration initiale, vous devez l’appliquer. Lorsque vous appliquez des changements de configuration, tsm vérifie les paramètres que vous avez configurés avant de les valider.

Pour appliquer des changements de configuration à Tableau Server, exécutez cette commande :

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply).

Une fois cette commande terminée, les processus TSM s’exécute et Tableau Server est configuré mais ne s’exécute pas.

### Vérifier la configuration LDAP (facultatif)

Si votre magasin d’identités utilise LDAP, nous vous recommandons de vérifier la connectivité LDAP avant de vous connecter.

Pour cela, exécutez les commandes suivantes avant d’initialiser le serveur :

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

Les noms des utilisateurs et des groupes doivent être des noms valides existant sur le serveur LDAP auquel vous vous connectez. Si votre connexion LDAP est configurée correctement, les attributs d’utilisateur et de groupe seront retournés à l’interpréteur de commandes. Si votre connexion n’est pas correctement configurée, une erreur sera retournée.

### Initialiser et démarrer Tableau Server

- Pour initialiser et démarrer Tableau Server, utilisez l’option `--start-server` :
    
    `tsm initialize --start-server --request-timeout 1800`
    
    Ceci vous permet de gagner du temps en laissant le serveur s’exécuter après l’initialisation.
- Si vous comptez reconfigurer Tableau Server après l’initialisation, laissez l’option `--start-server` désactivée :
    
    `tsm initialize --request-timeout 1800`
    
    Ceci arrête le serveur après l’initialisation.

Démarrez Tableau Server. Si vous n’avez pas utilisé l’option `--start-server` pendant l’initialisation et que vous avez fini de configurer Tableau Server, utilisez cette commande pour démarrer le serveur :

`tsm start --request-timeout 900`

**Remarque :** si vous rencontrez des expirations de délai lors de l’installation ou de la configuration de Tableau Server, vous devrez peut-être spécifier un délai d’expiration plus long. Pour plus d’informations, consultez [L’installation échoue du fait de l’expiration du délai](https://help.tableau.com/current/server-linux/fr-fr/troubleshoot_linux.htm#InstallTimeout).

## Étape suivante

Une fois l’initialisation terminée, créez le compte utilisateur de Tableau Server. Consultez [Ajouter un compte Administrateur](https://help.tableau.com/current/server-linux/fr-fr/startup.htm).

## Autres articles de cette section