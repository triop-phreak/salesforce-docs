---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 218f2fd238c105eab81456b994f22f31cf9c814eb541d69d49641988247204d4
title: Funktionsweise der gegenseitigen SSL-Authentifizierung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d99e142fbf24862af5f8dfbb025a1ec61f9a5ebcf90510187777b98d39003ead
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Funktionsweise der gegenseitigen SSL-Authentifizierung

Die Authentifizierung mit gegenseitigem (bidirektionalem) SSL bietet eine Kombination aus verschlüsseltem Datenstrom, gegenseitiger Authentifizierung von Server und Client und direktem Zugriff. Zum Verwenden von gegenseitigem SSL mit Tableau Server benötigen Sie Folgendes:

- Externes SSL konfiguriert auf Tableau Server.
- Ein vertrauenswürdiges von einer Zertifizierungsstelle ausgestelltes SSL-Zertifikat für Tableau Server. Die Datei ist eine Verkettung von CA-Zertifikatsdateien. Eine CA ist eine _Zertifizierungsstelle_, die Zertifikate für die Clientcomputer ausstellt, die eine Verbindung mit Tableau Server herstellen. Durch das Hochladen der CA-Zertifikatsdatei wird eine Vertrauenssituation hergestellt, die es Tableau Server ermöglicht, die einzelnen Zertifikate zu authentifizieren, die von den Clientcomputern angezeigt werden.
- Ein Zertifikat auf jedem Client, der eine Verbindung zu Tableau Server herstellt.
- Ein Tableau Server\-Element, das für die Verwendung der gegenseitigen SSL konfiguriert ist.

Tableau ServerUnd der Client überprüft, ob jeder andere über ein gültiges Zertifikat verfügt, und Tableau Server authentifiziert den Benutzer anhand des im Clientzertifikat angegebenen Benutzernamens.

Die nachfolgende Abbildung zeigt die Abfolge beim gegenseitigen SSL im Detail.

![Ein Diagramm, das den Kommunikationsprozess zwischen einem Tableau Server-Benutzer und dem Tableau Server zeigt.](/tableau/next/de-de/server-linux/de-de/Img/ssl_mutual02.png)

1. Der Benutzer navigiert zu Tableau Server.
2. Tableau Server sendet sein SSL-Zertifikat an den Client-Computer.
3. Der Client-Computer überprüft das Tableau Server\-Zertifikat.
4. Der Client-Computer sendet sein Zertifikat an Tableau Server.
5. Tableau Server überprüft das Client-Zertifikat.
6. Tableau Server verweist auf den Benutzernamen im Clientzertifikat zum Authentifizieren des Benutzers.