---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ec3db00373ebf07724bb64dc6d02d18c2b3a2ade44cd34ba3a24be8512f6394
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ssl.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8171af446ed1d69e028e0c0e088b8f00850ccd90fef3fbc0094e70206db1ed5a
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Passer au contenu principal](#main-content)

# SSL (Secure Sockets Layer)

Dans ces pages, nous employons le terme « SSL » au sens large pour désigner la technologie de sécurité qui établit un lien chiffré entre les serveurs Web et les clients. Cela inclut TLS (Transport Layer Security), le successeur de SSL et la technologie utilisée par Tableau Server. Pour utiliser SSL, vous devez installer un certificat SSL sur Tableau Server.

**Important :** Depuis la version 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) et juin 2025 (Tableau Cloud), Tableau utilise OpenSSL 3.4.x et la sécurité de niveau 2. La sécurité de niveau 2 requiert des clés de 2 048 bits ou plus. Les clés de sécurité de niveau 1 existantes seront désactivées et vous devrez générer et déployer une nouvelle paire de clés. Si vous avez généré des clés d’au moins 2 048 bits comme recommandé, aucune action n’est nécessaire. Pour plus d’informations, consultez [Générer une clé](https://help.tableau.com/current/server/fr-ca/ssl_cert_create.htm#generate-key).

Vous pouvez configurer Tableau Server pour utiliser SSL des manières suivantes :

- Utilisez SSL pour le trafic HTTP externe entre les clients (Tableau Desktop, navigateurs Web, API, et tabcmd.exe) et Tableau Server.
- Utilisez SSL mutuel (réciproque) entre les clients (Tableau Desktop, navigateurs Web, API et tabcmd.exe) et Tableau Server. Si vous utilisez SSL mutuel, chaque client a également besoin d’un certificat.
- Utilisez SSL pour le trafic HTTP entre les composants internes du serveur et le référentiel. Ce paramètre peut être défini comme obligatoire pour toutes les connexions, facultatif pour les connexions utilisateur ou désactivé pour toutes les connexions (déconseillé).
- Utilisez SSL pour les communications entre les internes du serveur et les services. Cette fonctionnalité a été ajoutée dans la version 2026.3.0.

**Remarque :** Tableau Server utilise SSL pour l’authentification utilisateur. SSL n’est pas utilisé pour gérer les approbations et les autorisations liées au contenu (sources de données et classeurs) hébergé sur Tableau Server.

## Autres articles de cette section