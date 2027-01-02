---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fb6b4202235f7125d726742febc6307899876c79153ab4cc8b1d0b0ea3c8791
title: Entité shareProductUsageDataSettings
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77c212bb01c04001fb58b218b1ba5d4aa3fd66584e644d66075a9a1a60b74829
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Passer au contenu principal](#main-content)

# Entité shareProductUsageDataSettings

Avant de configurer cette entité, consultez la section [Données d’utilisation du produit](https://help.tableau.com/v0.0/server-linux/fr-ca/config_general.htm#product_data) pour mieux comprendre le comportement et les données d’utilisation collectées par Tableau. (Les valeurs de bases de données confidentielles ne sont jamais incluses.)

Utilisez le modèle du fichier de configuration ci-dessous pour créer un fichier json. Après avoir rempli les options avec les valeurs appropriées, transmettez le fichier json et appliquez les paramètres avec les commandes suivantes :

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).

## Modèle de configuration

Utilisez ce modèle pour configurer les paramètres de données d’utilisation du produit.

**Important :** toutes les options d’entité sont sensibles à la casse.

Pour plus d’explications sur les fichiers de configuration, les entités et les clés, consultez [Exemple de fichier de configuration](https://help.tableau.com/v0.0/server-linux/fr-ca/config_file_example.htm).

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