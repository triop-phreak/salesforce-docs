---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70c5e8b1a7cfb2b72275c79c040d7fda34b1aaa6f7c2d6901984700755dbcd29
title: Kerberos
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 827a7a6bd9aee85db45ec874c17180ec988904dd6387c32787c142764aaa2a08
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Kerberos

Kerberos ist ein Drei-Wege-Authentifizierungsprotokoll, das auf der Nutzung eines vertrauenswürdigen Drittanbieter-Netzwerkservice beruht, der als Key Distribution Center (KDC) bezeichnet wird. Dieser Service verifiziert die Identität von Computern und ermöglicht sichere Verbindungen zwischen den Computern über den Austausch von _Tickets_. Diese Tickets ermöglichen eine gegenseitige Authentifizierung zwischen Computern oder Diensten, um zu überprüfen, ob ein Computer oder Dienst berechtigt ist, auf den anderen zuzugreifen.

Tableau Server unterstützt die Kerberos-Authentifizierung in einer Active Directory Kerberos-Umgebung, wobei die Authentifizierung von Tableau Server über Kerberos erfolgt.

**Hinweise:** 

- Die Kerberos-Unterstützung in Tableau Server dient der Benutzerauthentifizierung. Es verarbeitet keine internen Berechtigungen und Autorisierungen für Tableau Server-Inhalte wie Arbeitsmappen.
- Identitätspools, ein Tool zur Ergänzung und Unterstützung zusätzlicher Optionen für die Benutzerbereitstellungs- und -authentifizierung, die Sie möglicherweise in Ihrer Organisation benötigen, unterstützen nur OIDC-Authentifizierung (OpenID Connect). Weitere Informationen finden Sie unter [Bereitstellen und Authentifizieren von Benutzern mithilfe von Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm).

## Funktionsweise von Kerberos

Wenn Sie Tableau Server in einer Active Directory-Umgebung für Kerberos konfigurieren, fungiert der Domänencontroller auch als Kerberos Key Distribution Center (KDC). Er sendet Ticket Granting Tickets an andere Knoten in der Domäne. Durch das KDC authentifizierte Benutzer müssen sich nicht weiter authentifizieren, wenn sie eine Verbindung zu Tableau Server herstellen.

Unten ist ein Diagramm des Authentifizierungsprozesses abgebildet.

![Ein Diagramm, das den Authentifizierungsprozess für einen Tableau Server-Benutzer veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/1ball.png" alt="Ein blauer Kreis mit einer weißen Zahl 1 in der Mitte."></td><td>Der Benutzer meldet sich bei seiner Active Directory-Domäne an.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="Ein blauer Kreis mit einer weißen Zahl 2 in der Mitte."></td><td>Das Kerberos KDC authentifiziert den Benutzer und sendet ein Ticket Granting Ticket (TGT) an den Computer des Benutzers.</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/3ball.png" alt="Ein blauer Kreis mit einer weißen Zahl 3 in der Mitte."></td><td>Der Benutzer stellt über <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder einen Webbrowser eine Verbindung zu Tableau Server her.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/4ball.png" alt="Ein blauer Kreis mit einer weißen Zahl 4 in der Mitte."></td><td><p>Tableau Server authentifiziert den Benutzer.</p></td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt