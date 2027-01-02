---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b6e0f1ec6a5a409c571d9d95f2a71779243c61816235811e56b9f81f1dbf26d
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c758f14f57f681b8657b12c3134308e0ecb5af4b70c2c5085d62875dcfa2a20c
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# SSL (Secure Sockets Layer)

Der Begriff „SSL“ suf diesen Seiten bezieht sich allgemein auf die Sicherheitstechnologie, die eine verschlüsselte Verbindung zwischen Webservern und Clients herstellt.Dies umfasst TLS (Transport Layer Security), den Nachfolger von SSL und die von Tableau Server verwendete Technologie.Zur Verwendung von SSL müssen Sie ein SSL-Zertifikat auf Tableau Server installieren.

**Wichtig:** Ab Version 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) und Juni 2025 (Tableau Cloud) verwendet Tableau OpenSSL 3.4.x und Level-2-Sicherheit.Level-2-Sicherheit erfordert Schlüssel mit 2048 Bit oder mehr.Vorhandene Level-1-Sicherheitsschlüssel funktionieren dann nicht mehr, und Sie müssen ein neues Schlüsselpaar generieren und bereitstellen.Wenn Sie wie empfohlen Schlüssel mit einer Länge von mindestens 2048 Bit generiert haben, ist keine Aktion erforderlich.Weitere Informationen finden Sie unter [Generieren eines Schlüssels](https://help.tableau.com/current/server-linux/de-de/ssl_cert_create.htm#generate-key).

Sie können Tableau Server für die Verwendung von SSL folgendermaßen konfigurieren:

- Verwendung von SSL für externen HTTP-Datenverkehr von Clients (Tableau Desktop, Webbrowser, APIs und tabcmd.exe) zu Tableau Server.
- Verwendung von gegenseitigem (bidirektionalem) SSL zwischen Clients (Tableau Desktop, Webbrowser, APIs und tabcmd.exe) und Tableau Server.Wenn gegenseitiges SSL verwendet wird, benötigt jeder Client außerdem ein Zertifikat.
- Verwendung von SSL für den HTTP-Datenverkehr zwischen internen Serverkomponenten und dem Repository.Sie können konfigurieren, ob SSL für alle Verbindungen erforderlich, für Benutzerverbindungen optional oder für alle Verbindungen deaktiviert sein soll (nicht empfohlen).
- Verwendung von SSL für die Kommunikation zwischen internen Serverkomponenten und Diensten.Diese Funktion wurde in Version 2026.3.0 hinzugefügt.

**Hinweis:** Tableau Server verwendet SSL für die Benutzerauthentifizierung.SSL wird nicht verwendet, um Berechtigungen und die Autorisierung für Inhalte (Datenquellen und Arbeitsmappen) zu verarbeiten, die auf Tableau Server gehostet werden.

## Andere Artikel in diesem Abschnitt