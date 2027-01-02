---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 332302d4493200de0916f75f75b8a4d0ae703ad37d297db66c469824452d960c
title: Installer Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aadea9e574be3e462831a6d6913da51622b7c4570891a60d3b67a38b3615875
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Installer Bridge

Tableau Bridge est un logiciel que vous pouvez installer et utiliser en conjonction avec Tableau Cloud. Installez toujours la version la plus récente de Bridge pour tirer parti des dernières mises à jour de sécurité et de fonctionnalités.

Tableau Bridge est disponible pour les installations Windows et Linux pour les conteneurs Docker.

**Remarque** : la prise en charge des jetons d’actualisation à usage unique (parfois appelés jetons d’actualisation en continu ou rotation des jetons d’actualisation) pour les connexions OAuth a été ajoutée dans Tableau Cloud avec la version 2025.2 (été 2025) et ajoutée dans Tableau Server avec la version 2025.3 si le fournisseur de la source de données le prend en charge. Ces étapes ne sont pas encore prises en charge sur les connexions Tableau Bridge à Tableau Cloud. Si vous utilisez la configuration OAuth externe pour la connexion, consultez la [documentation sur la configuration et l’utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documents de configuration OAuth") dans GitHub pour plus d’informations.

## Avant d’installer Bridge

Vous n’avez pas besoin d’une clé produit pour utiliser Bridge. L’utilisation de Bridge est soumise à votre contrat de licence de l’utilisateur final (CLUF). Les utilisateurs Bridge doivent être des utilisateurs autorisés de Tableau Cloud.

Vous pouvez retrouver toutes les versions disponibles sur la page de téléchargement des produits et notes de version [Tableau Bridge](https://www.tableau.com/fr-fr/support/releases/bridge).

### Accès réseau

Étant donné qu’il facilite les connexions entre vos données de réseau privé et Tableau Cloud, Bridge doit pouvoir effectuer des connexions sortantes via Internet. Après la connexion sortante initiale, la communication est bidirectionnelle.

#### Ports requis

Tableau Bridge utilise le port 443 pour effectuer des requêtes Internet sortantes vers Tableau Cloud et le port 80 pour la validation du certificat.

### Tableau et l’authentification multifacteur (MFA)

Bridge prend en charge l’authentification multifacteur (MFA). Pour plus d’informations sur Tableau avec MFA, consultez [À propos de l’authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/security_auth.htm#mfa_requirement).

### Pilotes de base de données

Bridge utilise des connecteurs Tableau pour se connecter à différentes bases de données afin que les données soient toujours à jour. Certains de ces connecteurs nécessitent que les pilotes communiquent avec les bases de données.

Pour obtenir les pilotes d’autres connecteurs pris en charge par le client, accédez à la page [Téléchargement de pilotes](http://www.tableau.com/fr-fr/support/drivers) sur le site Web de Tableau. Assurez-vous de filtrer la liste sur le système d’exploitation et d’utiliser les instructions énumérées pour la source de données.

## Autres articles de cette section