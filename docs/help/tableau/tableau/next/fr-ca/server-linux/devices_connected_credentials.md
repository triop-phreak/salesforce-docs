---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81e8cb417a56b924efbebcc025539dcd48d0dbc26a6115b1420a993dfa39cf59
title: Désactiver l’authentification client automatique
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c976ae27e507f3fa8192eba8d8adee283c62dc2a551f435bdcac7b7b7cfb077
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Désactiver l’authentification client automatique

Une fois que les clients connectés à Tableau (p. ex., Tableau Desktop, Tableau Mobile, Tableau Prep Builder, etc.) et les jetons d’accès personnel (PAT) se sont correctement identifiés sur Tableau Server, ils sont automatiquement authentifiés à l’avenir. Les sessions clientes connectées et les PAT sont gérés par les jetons d’actualisation .

Par défaut, les jetons d’actualisation sont réinitialisés après une année. Si un jeton d’actualisation n’a pas été utilisé dans les 14 jours, il expire. En tant qu’administrateur du serveur, vous pouvez modifier ces valeurs en définissant les options `refresh_token.absolute_expiry_in_seconds` et `refresh_token.idle_expiry_in_seconds`. Consultez [Options tsm configuration set](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_configuration-set_tsm.htm).

En tant qu’administrateur Tableau Server, vous pouvez également désactiver l’authentification automatique pour les clients connectés. Dans ce cas, l’expiration de session est uniquement régie par le comportement de session Tableau Server, qui gère les sessions de création Web. Voir [9\. Vérifier la configuration de la durée de vie de la session](https://help.tableau.com/v0.0/server-linux/fr-ca/security_harden.htm#9.). Les sessions de création Web ne sont pas considérées comme un « client connecté » et n’utilisent pas de jetons d’actualisation .

Pour déconnecter immédiatement les clients connectés de Tableau Server et demander aux utilisateurs de s’identifier à chaque fois qu’ils se connectent :

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Dans le menu du site, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
3. Sous Clients connectés, décochez la case Autoriser les clients à se connecter automatiquement à Tableau Server.
4. Cliquez sur le bouton Enregistrer en haut ou en bas de la page.

**Remarque :** ce paramètre décrit ci-dessus s’applique uniquement aux clients connectés et n’affecte pas la création et le rachat de PAT.