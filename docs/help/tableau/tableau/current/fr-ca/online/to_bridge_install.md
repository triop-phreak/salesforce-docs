---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bf46ca81457da5acc1bd9eaf3940534968f064528976015525b24121281cfc3
title: Installer Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6c3ca4be82d0345a4affc036e2e43b0e690050ee66fc86d2ca2a2280869cd3d
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Installer Bridge

Tableau Bridge est un logiciel que vous pouvez installer et utiliser en collaboration avec Tableau Cloud. Installez toujours la version la plus récente de Bridge pour tirer parti des dernières mises à jour de sécurité et de fonctionnalités.

Tableau Bridge est disponible pour les installations Windows et Linux pour les conteneurs Docker.

**Remarque** : La prise en charge des jetons d’actualisation à usage unique (parfois appelés jetons d’actualisation à usage unique, jetons d’actualisation en continu ou rotation des jetons d’actualisation) pour les connexions OAuth a été ajoutée dans Tableau Cloud avec la version 2025.2 (Été 2025) et ajoutée dans Tableau Server avec la version 2025.3, à condition que le fournisseur d’identité de la source de données le permette. Ceux-ci ne sont pas encore pris en charge pour les connexions Tableau Bridge à Tableau Cloud. Si vous utilisez la configuration OAuth externe pour la connexion, consultez la documentation GitHub sur la [Configuration et l’utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documents de configuration OAuth") pour en savoir plus.

## Avant d’installer Bridge

Vous n’avez pas besoin d’une clé produit pour utiliser Bridge. L’utilisation de Bridge est soumise à votre Contrat de licence de l’utilisateur final (CLUF). Les utilisateurs Bridge doivent être des utilisateurs autorisés de Tableau Cloud.

Vous pouvez retrouver toutes les versions disponibles sur la page Téléchargement de produits et notes de version de [Tableau Bridge](https://www.tableau.com/fr-ca/support/releases/bridge).

### Accès réseau

Étant donné que Bridge facilite les connexions entre les données de votre réseau privé et Tableau Cloud, il nécessite la possibilité d’établir des connexions sortantes via Internet. Après avoir établi la première connexion sortante, la communication est bidirectionnelle.

#### Ports requis

Tableau Bridge utilise le port 443 pour effectuer des requêtes Internet sortantes vers Tableau Cloud et le port 80 pour la validation du certificat.

### Tableau avec MFA

Bridge prend en charge l’authentification multifacteur (MFA). Pour plus d’information sur Tableau avec MFA, consultez [À propos de l’authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-ca/security_auth.htm#mfa_requirement).

### Pilotes de base de données

Bridge utilise des connecteurs Tableau pour se connecter à différentes bases de données afin que les données soient toujours à jour. Certains de ces connecteurs nécessitent que les pilotes communiquent avec les bases de données.

Pour obtenir les pilotes des connecteurs pris en charge par le client, accédez à la page [Téléchargement de pilotes](http://www.tableau.com/fr-ca/support/drivers) sur le site Web de Tableau. Assurez-vous de filtrer la liste du système d’exploitation et d’utiliser les instructions énumérées pour la source de données.

## Autres articles de cette section