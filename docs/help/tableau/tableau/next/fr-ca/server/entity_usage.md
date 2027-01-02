---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9363a575fe4dec622b824f8f1f86ab005f0582052d39b876c1fee04446c5fc95
title: Entité shareProductUsageDataSettings
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/entity_usage.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0e82260c26dd8a08ace9a5ee9334831ff84a83adfb6fabf3db6222de2fb63b2
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Passer au contenu principal](#main-content)

# Entité shareProductUsageDataSettings

Avant de configurer cette entité, consultez la section [Données d’utilisation du produit](https://help.tableau.com/v0.0/server/fr-ca/config_general.htm#product_data) pour mieux comprendre le comportement et les données d’utilisation collectées par Tableau. (Les valeurs de bases de données confidentielles ne sont jamais incluses.)

Utilisez le modèle du fichier de configuration ci-dessous pour créer un fichier json. Après avoir rempli les options avec les valeurs appropriées, transmettez le fichier json et appliquez les paramètres avec les commandes suivantes :

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/v0.0/server/fr-ca/cli_pending-changes.htm#pending-changes-apply).

## Modèle de configuration

Utilisez ce modèle pour configurer les paramètres de données d’utilisation du produit.

**Important :** toutes les options d’entité sont sensibles à la casse.

Pour plus d’explications sur les fichiers de configuration, les entités et les clés, consultez [Exemple de fichier de configuration](https://help.tableau.com/v0.0/server/fr-ca/config_file_example.htm).

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Référence du fichier de configuration

La liste suivante indique toutes les options pouvant être incluses avec l’ensemble d’entité `"shareProductUsageDataSettings"`  :

\_type

Valeur requise : `shareProductUsageDataSettingsType`

enabled

Options : `true` ou `false`

La valeur par défaut, `true`, partage les données d’utilisation du produit depuis votre serveur avec Tableau.