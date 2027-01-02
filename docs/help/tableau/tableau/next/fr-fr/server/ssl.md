---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 450a00e20c8d8360e89970fd6716c0bfb9de9056c5b47b4102af0d4c3e6a66fc
title: SSL (Secure Sockets Layer)
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/ssl.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eff0ed8cbb84c745c2403b3f8acb944855828e75dba3ea6e2da9ea79f7715178
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Passer au contenu principal](#main-content)

# SSL (Secure Sockets Layer)

Dans ces pages, nous utilisons le terme « SSL » pour désigner de manière générale la technologie de sécurité qui permet d’établir un lien crypté entre les serveurs Web et les clients.Cela inclut TLS (Transport Layer Security), le successeur de SSL et la technologie utilisée par Tableau Server.Pour utiliser SSL, vous devez installer un certificat SSL sur Tableau Server.

**Important :** à compter de la version 2025.2 (Tableau Desktop), de la version 2025.3 (Tableau Server) et de juin 2025 (Tableau Cloud), Tableau utilise OpenSSL 3.4.x et la sécurité de niveau 2.La sécurité de niveau 2 nécessite des clés de 2 048 bits ou plus.Les clés de sécurité existantes de niveau 1 ne fonctionneront plus et vous devrez générer et déployer une nouvelle paire de clés.Si vous avez généré des clés de 2 048 bits au minimum comme recommandé, aucune action n’est nécessaire.Pour plus d’informations, consultez [Générer une clé](https://help.tableau.com/v0.0/server/fr-fr/ssl_cert_create.htm#generate-key).

Vous pouvez configurer Tableau Server pour utiliser SSL des manières suivantes :

- Utilisez SSL pour le trafic HTTP externe depuis les clients (Tableau Desktop, navigateurs Web, API et tabcmd.exe) vers Tableau Server.
- Utilisez SSL mutuel (réciproque) entre les clients (Tableau Desktop, navigateurs Web, API et tabcmd.exe) et Tableau Server.Si vous utilisez SSL mutuel, chaque client a également besoin d’un certificat.
- Utilisez SSL pour le trafic HTTP entre les composants du serveur interne et le référentiel.Ce paramètre peut être configuré comme requis pour toutes les connexions, facultatif pour les connexions utilisateur ou désactivé pour toutes les connexions (non recommandé).
- Utilisez SSL pour la communication entre les composants et les services internes du serveur.Cette fonctionnalité a été ajoutée dans la version 2026.3.0.

**Remarque :** Tableau Server utilise SSL pour l’authentification utilisateur.SSL n’est pas utilisé pour gérer les permissions et les autorisations liées au contenu (sources de données et classeurs) hébergé sur Tableau Server.

## Autres articles de cette section