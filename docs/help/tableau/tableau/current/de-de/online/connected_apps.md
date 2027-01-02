---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25fa6569da9b5f9ec8e6a0c7e705e176620617dff6b108ad1240d31e7153a882
title: Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/connected_apps.md
canonical_url: https://help.tableau.com/current/online/de-de/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eca81db4fb6098cf9d7cf5b5af87434569810162fc710cbe77064c3bf2f19391
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration

Ab und seit Anfang Januar 2022 ermöglichen mit Tableau verbundene Apps eine nahtlose und sichere Authentifizierung, indem sie eine explizite Vertrauensbeziehung zwischen Ihrer Tableau Cloud\-Site und externen Anwendungen ermöglichen, in die Tableau-Inhalte eingebettet sind. Tableau erweiterte im Juni 2022 die Funktionen von verbundenen Apps um die Unterstützung der REST-API-Autorisierung. Seit Oktober 2023 wird außerdem die REST-API-Autorisierung über verbundene Apps von der Tableau-Metadaten-API respektiert. Seit Februar 2025 wird vom Tableau Server VizQL-Datendienst außerdem die REST-API-Autorisierung über verbundene Apps respektiert.

**Note:** Mit Tableau verbundene Apps und mit Salesforce verbundene Apps sind unterschiedlich und bieten unterschiedliche Funktionen. Derzeit sind mit Tableau verbundene Apps für die Einbettung von Tableau-Ansichten und -Metriken in externen Anwendungen optimiert und werden zur Autorisierung des Zugriffs auf die Tableau-REST-API verwendet. (Im Oktober 2023 hat Tableau die Möglichkeit zum Einbetten von Metriken in Tableau Cloud und Tableau Server Version 2023.3 eingestellt.)

Es gibt zwei Arten von verbundenen Apps, die Sie konfigurieren können: Direct Trust oder OAuth 2.0 Trust.

### Direkte Vertrauensstellung

Mit _Direct Trust_ ist Folgendes möglich:

- Einschränkung des Zugriffs darauf, welche Inhalte eingebettet werden können und wo diese eingebettet werden können
- Möglichkeit des Zugriffs von Benutzern auf eingebettete Inhalte über Single Sign-On (SSO), ohne dass eine Integration mit einem Identitätsanbieter (IdP) erforderlich ist
- Möglichkeit für Benutzer, sich direkt von Ihrer externen Anwendung aus zu authentifizieren
- Programmgesteuertes Autorisieren von Zugriff auf die Tableau-REST API und die Tableau-Metadaten-API (ab Tableau Cloud Oktober 2023) im Namen des Benutzers mithilfe eines JSON-Webtokens (JWT).
- Programmgesteuertes Autorisieren von Zugriff auf die Tableau-REST API und den Tableau VizQL-Datendienst (ab Tableau Cloud Februar 2025) im Namen des Benutzers mithilfe eines JSON-Webtokens (JWT).
- Festlegung der Tableau-REST-API-Funktionen, die Benutzer oder Anwendungen ausführen können
- Aktivieren zusätzlicher Funktionen, wie zum Beispiel:
    - Benutzerattribut-Funktionen (März 2023)
    - On-Demand-Zugriff (Oktober 2023)
    - Dynamisch Gruppenmitgliedschaft mithilfe von Assertionen (Juni 2024)
    - Externe Token für SCIM (Juni 2025)

Weitere Informationen zu dieser Art von verbundenen Apps finden Sie unter [Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung](https://help.tableau.com/current/online/de-de/connected_apps_direct.htm).

### OAuth 2.0-Vertrauensstellung

_OAuth 2.0-Vertrauensstellung_ bietet Ihnen die folgenden Möglichkeiten:

- Einschränkung des Zugriffs darauf, welche Inhalte eingebettet werden können und wo diese eingebettet werden können
- Möglichkeit des Zugriffs von Benutzern auf eingebettete Inhalte mithilfe von Single Sign-On (SSO) über Ihren Identitätsanbieter (IdP)
- Bereitstellung des Zugriffs über das OAuth 2.0-Standardprotokoll
- Programmgesteuertes Autorisieren des Zugriffs auf die Tableau-REST API und die Metadaten-API (ab Tableau Cloud Oktober 2023) im Namen des Benutzers
- Programmgesteuertes Autorisieren des Zugriffs auf die Tableau-REST API und den VizQL-Datendienst (ab Tableau Cloud Oktober 2025) im Namen des Benutzers
- Festlegung der Tableau-REST-API-Funktionen, die Benutzer oder Anwendungen ausführen können
- Aktivieren zusätzlicher Funktionen, wie zum Beispiel:
    - Benutzerattribut-Funktionen (März 2023)
    - On-Demand-Zugriff (Oktober 2023)
    - Dynamisch Gruppenmitgliedschaft mithilfe von Assertionen (Juni 2024)
    - Externe Token für SCIM (Juni 2025)

Weitere Informationen zu dieser Art von verbundenen Apps finden Sie unter [Konfigurieren von verbundenen Apps mit OAuth 2.0-Vertrauensstellung](https://help.tableau.com/current/online/de-de/connected_apps_eas.htm).

## Andere Artikel in diesem Abschnitt