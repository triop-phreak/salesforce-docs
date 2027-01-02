---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8649092da4868b279c80564937fefd8076b17ad20d6ff979d2990f238b770898
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fbc5a59426b9fd681e736ff213e6bcb5a6ac75a5cde2d165afe31201cb835ed
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Passer au contenu principal](#main-content)

# SSL (Secure Sockets Layer)

Dans ces pages, nous utilisons le terme « SSL » pour désigner de manière générale la technologie de sécurité qui permet d’établir un lien crypté entre les serveurs Web et les clients.Cela inclut TLS (Transport Layer Security), le successeur de SSL et la technologie utilisée par Tableau Server.Pour utiliser SSL, vous devez installer un certificat SSL sur Tableau Server.

**Important :** à compter de la version 2025.2 (Tableau Desktop), de la version 2025.3 (Tableau Server) et de juin 2025 (Tableau Cloud), Tableau utilise OpenSSL 3.4.x et la sécurité de niveau 2.La sécurité de niveau 2 nécessite des clés de 2 048 bits ou plus.Les clés de sécurité existantes de niveau 1 ne fonctionneront plus et vous devrez générer et déployer une nouvelle paire de clés.Si vous avez généré des clés de 2 048 bits au minimum comme recommandé, aucune action n’est nécessaire.Pour plus d’informations, consultez [Générer une clé](https://help.tableau.com/current/server-linux/fr-fr/ssl_cert_create.htm#generate-key).

Vous pouvez configurer Tableau Server pour utiliser SSL des manières suivantes :

- Utilisez SSL pour le trafic HTTP externe depuis les clients (Tableau Desktop, navigateurs Web, API et tabcmd.exe) vers Tableau Server.
- Utilisez SSL mutuel (réciproque) entre les clients (Tableau Desktop, navigateurs Web, API et tabcmd.exe) et Tableau Server.Si vous utilisez SSL mutuel, chaque client a également besoin d’un certificat.
- Utilisez SSL pour le trafic HTTP entre les composants du serveur interne et le référentiel.Ce paramètre peut être configuré comme requis pour toutes les connexions, facultatif pour les connexions utilisateur ou désactivé pour toutes les connexions (non recommandé).
- Utilisez SSL pour la communication entre les composants et les services internes du serveur.Cette fonctionnalité a été ajoutée dans la version 2026.3.0.

**Remarque :** Tableau Server utilise SSL pour l’authentification utilisateur.SSL n’est pas utilisé pour gérer les permissions et les autorisations liées au contenu (sources de données et classeurs) hébergé sur Tableau Server.

## Autres articles de cette section