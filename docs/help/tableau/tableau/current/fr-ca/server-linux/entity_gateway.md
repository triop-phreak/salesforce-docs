---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e0eb0506838a1c3a066d0a936d9d339b1cde403c652399214babf8937aec1e5
title: Entité gatewaySettings
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/entity_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/entity_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01112c1a4d5949adab912dc6b5d5607584693de481e0bc20a0c5926e0760a7b3
description: Reference for the gatewaySettings entity to configure the Tableau Server gateway via JSON.
---
[Passer au contenu principal](#main-content)

# Entité gatewaySettings

Vous devez configurer les paramètres de passerelle pour l’ordinateur Tableau Server.

Utilisez le modèle du fichier de configuration ci-dessous pour créer un fichier json. Après avoir rempli les options avec les valeurs appropriées, transmettez le fichier json et appliquez les paramètres avec les commandes suivantes :

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).

### Paramètres de passerelle

Les paramètres de passerelle dans le modèle ci-dessous spécifient les paramètres HTTP pour Tableau Server. Nous vous recommandons d’utiliser SSL/TLS. Tableau Server est codé de manière irréversible pour utiliser le port 443 pour SSL/TLS. De ce fait, si vous activez SSL, vous n’avez pas besoin de mettre à niveau l’entité gatewaySettings.

### Modèle de configuration

Utilisez ce modèle pour configurer les paramètres de passerelle.

**Important :** toutes les options d’entité sont sensibles à la casse.

Pour plus d’explications sur les fichiers de configuration, les entités et les clés, consultez [Exemple de fichier de configuration](https://help.tableau.com/current/server-linux/fr-ca/config_file_example.htm).

{
  "configEntities": {
	 "gatewaySettings": {
	  "\_type": "gatewaySettingsType",
	   "port": 80,
	   "sslRedirectEnabled": true,
	   "publicHost": "localhost"
	 }
	}			
 }

### Référence du fichier de configuration

Cette table indique toutes les options pouvant être incluses avec l’ensemble d’entité `"gatewaySettings"`.

\_type

Obligatoire.

Valeur : `"gatewaySettingsType"`

Ne pas modifier.

port

Spécifie le port HTTP. Le port par défaut est le port 80.

sslRedirectEnabled

Options : `true` ou `false`.

publicHost

Spécifie le nom d’hôte pour le service http/s.

trustedIPs

Spécifie les adresses IP de confiance qui communiquent avec Tableau Server. Les adresses IP de confiance incluent les serveurs proxy en amont et les serveurs utilisés pour l’authentification de confiance avec Tableau Server. Consultez [Configuration des proxys et des équilibreurs de charge pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/proxy.htm) et [Ajout d’adresses IP ou de noms d’hôte de confiance à Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trustIP.htm).

Si vous exécutez Tableau Server dans un groupement, tous les autres nœuds du groupement sont automatiquement inclus dans le fichier de configuration correspondant mis à jour par cette entité. Ainsi, si vous spécifiez une nouvelle valeur pour `trustedIPs`, vous devez inclure les adresses IP pour les autres nœuds dans la valeur.

Cette option prend une liste de chaînes, ce qui nécessite de transmettre chaque IP ou hôte entre guillemets, en les séparant par une virgule (sans espace) et entre parenthèses. Par exemple : `["192.168.1.101","192.168.1.102","192.168.1.103"]` ou `["webserv1","webserv2","webserv3"]`.

trustedHosts

Spécifie les adresses IP de confiance qui communiquent avec Tableau Server. En général, cette valeur contient une liste de serveurs proxy en amont. Les valeurs dans trustedHosts sont utilisées pour déterminer les cibles des demandes des clients.

Si vous exécutez Tableau Server dans un groupement, tous les autres nœuds du groupement sont automatiquement inclus dans le fichier de configuration correspondant mis à jour par cette entité. Ainsi, si vous spécifiez une nouvelle valeur pour `trustedIPs`, vous devez inclure les adresses IP pour les autres nœuds dans la valeur.

Cette option prend une liste de chaînes, ce qui nécessite de transmettre chaque IP ou hôte entre guillemets, en les séparant par une virgule (sans espace) et entre parenthèses. Par exemple : `["192.168.1.101","192.168.1.102","192.168.1.103"]` ou `["webserv1","webserv2","webserv3"]`.