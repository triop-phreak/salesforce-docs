---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07e4100e94392a6a632d600b13fc85eecde990b4b5ce8014034e85a4873f35a0
title: Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9351ed3eee5446138095234c57896de1e739a453f712e5854db3d411198edbc
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration

Ab Tableau Server 2022.1 ermöglichen mit Tableau verbundene Apps eine nahtlose und sichere Authentifizierung, indem sie eine explizite Vertrauensbeziehung zwischen Ihrer Tableau Server\-Site und externen Anwendungen ermöglichen, in die Tableau-Inhalte eingebettet sind. Tableau erweiterte die Funktionen von verbundenen Apps um die Unterstützung der REST-API-Autorisierung. Seit Oktober 2023 wird außerdem die REST-API-Autorisierung über verbundene Apps von der Tableau-Metadaten-API respektiert. Seit Februar 2025 wird vom Tableau Server VizQL-Datendienst außerdem die REST-API-Autorisierung über verbundene Apps respektiert.

**Note:** Mit Tableau verbundene Apps und mit Salesforce verbundene Apps sind unterschiedlich und bieten unterschiedliche Funktionen. Derzeit sind mit Tableau verbundene Apps für die Einbettung von Tableau-Ansichten und -Metriken in externen Anwendungen optimiert und werden zur Autorisierung des Zugriffs auf die Tableau-REST-API verwendet. (Im Oktober 2023 hat Tableau die Möglichkeit zum Einbetten von Metriken in Tableau Cloud und Tableau Server Version 2023.3 eingestellt.)

Es gibt zwei Arten von verbundenen Apps, die Sie konfigurieren können: Direct Trust oder OAuth 2.0 Trust.

### Direkte Vertrauensstellung

Mit _Direct Trust_ ist Folgendes möglich:

- Einschränkung des Zugriffs darauf, welche Inhalte eingebettet werden können und wo diese eingebettet werden können
- Möglichkeit des Zugriffs von Benutzern auf eingebettete Inhalte über Single Sign-On (SSO), ohne dass eine Integration mit einem Identitätsanbieter (IdP) erforderlich ist
- Möglichkeit für Benutzer, sich direkt von Ihrer externen Anwendung aus zu authentifizieren
- Programmgesteuertes Autorisieren von Zugriff auf die Tableau-REST API und die Tableau-Metadaten-API (ab Tableau Server Oktober 2023) im Namen des Benutzers mithilfe eines JSON-Webtokens (JWT).
- Programmgesteuertes Autorisieren von Zugriff auf die Tableau-REST API und den Tableau VizQL-Datendienst (ab Tableau Server Februar 2025) im Namen des Benutzers mithilfe eines JSON-Webtokens (JWT).
- Festlegung der Tableau-REST-API-Funktionen, die Benutzer oder Anwendungen ausführen können
- Aktivieren zusätzlicher Funktionen, wie zum Beispiel:
    - Dynamisch Gruppenmitgliedschaft mithilfe von Assertionen (ab Tableau Server 2024.2)
    - Benutzerattributfunktionen (ab Tableau Server 2025.1)
    - Externe Token für SCIM (ab Tableau Server 2025.3)

Weitere Informationen zu dieser Art von verbundenen Apps finden Sie unter [Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung](https://help.tableau.com/current/server-linux/de-de/connected_apps_direct.htm).

### OAuth 2.0-Vertrauensstellung

_OAuth 2.0-Vertrauensstellung_ bietet Ihnen die folgenden Möglichkeiten:

- Einschränkung des Zugriffs darauf, welche Inhalte eingebettet werden können und wo diese eingebettet werden können
- Möglichkeit des Zugriffs von Benutzern auf eingebettete Inhalte mithilfe von Single Sign-On (SSO) über Ihren Identitätsanbieter (IdP)
- Bereitstellung des Zugriffs über das OAuth 2.0-Standardprotokoll
- Programmgesteuertes Autorisieren des Zugriffs auf die Tableau-REST API und die Metadaten-API (ab Tableau Server Oktober 2023) im Namen des Benutzers
- Programmgesteuertes Autorisieren des Zugriffs auf die Tableau-REST API und den VizQL-Datendienst (ab Tableau Server Oktober 2025) im Namen des Benutzers
- Festlegung der Tableau-REST-API-Funktionen, die Benutzer oder Anwendungen ausführen können
- Aktivieren zusätzlicher Funktionen, wie zum Beispiel:
    - Dynamisch Gruppenmitgliedschaft mithilfe von Assertionen (ab Tableau Server 2024.2)
    - Benutzerattributfunktionen (ab Tableau Server 2025.1)
    - Externe Token für SCIM (ab Tableau Server 2025.3)

Weitere Informationen zu dieser Art von verbundenen Apps finden Sie unter [Konfigurieren von verbundenen Apps mit OAuth 2.0-Vertrauensstellung](https://help.tableau.com/current/server-linux/de-de/connected_apps_eas.htm).

## Andere Artikel in diesem Abschnitt