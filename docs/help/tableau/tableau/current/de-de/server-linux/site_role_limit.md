---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 464cd567168f8a95f6462b3a696287291dc61bdee4b21eee86f0e4302772164d
title: Verwalten von Site-Rollenlimits
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f61622fb7097028fe65737a45f1c416e850e29ca07450af155e517ddadc8d2e
description: Set maximum license limits per site role on a Tableau Server site.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Site-Rollenlimits

Serveradministratoren können Limits für Site-spezifische Rollen erstellen, um eine maximale Anzahl von Lizenzen jedes Typs (Creator, Explorer oder Betrachter) festzulegen, die auf einer bestimmten Site verwendet werden können. Nachdem ein Serveradministrator ein Limit für Site-spezifische Rollen festgelegt hat, können Site-Administratoren Benutzer (die dadurch automatisch Lizenzen nutzen) bis zum Erreichen dieses Limits für Site-spezifische Rollen hinzufügen. Wenn ein Benutzer Mitglied mehrerer Sites auf dem Server ist, wird dieser Benutzer der Rollenbegrenzung jeder Site zugerechnet, verbraucht jedoch nur eine Lizenz (die der höchsten Site-Rolle entspricht, die er auf dem Server hat). Serveradministratoren werden nicht auf Limits für Site-spezifische Rollen angerechnet.

Weitere Informationen zu den Funktionen der einzelnen Site-spezifischen Rollen finden Sie in der Tableau Server-Hilfe unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm#userbased-licenses) in "Benutzerbasierte Lizenzen". Informationen für Serveradministratoren zum Einrichten von Limits für Site-spezifische Rolle finden Sie unter [Referenz für Site-Einstellungen](https://help.tableau.com/current/server-linux/de-de/sites_add.htm).

## Erstellen von Limits für Site-spezifische Rollen

Bevor Sie Site-Administratoren die Verwaltung ihrer Benutzer ermöglichen können, können Sie die Option für Serverlizenzen, um festzulegen, wie Lizenzen auf dem Server verteilt werden sollen, oder die Option zum Hinzufügen von Kapazität auswählen, um dem Server neue Benutzer hinzuzufügen.

Serveradministratoren können Limits für Site-spezifische Rollen über die Seite "Einstellungen" auf der Webbenutzeroberfläche oder über die [REST API](https://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online) konfigurieren.

So legen Sie ein Limit für Site-spezifische Rollen für eine Site fest:

1. Wechseln Sie zur Registerkarte "Allgemein" auf der Seite "Einstellungen" für Ihre Site.
    - Wenn Sie über eine einzelne Site verfügen, klicken Sie im seitlichen Navigationsbereich auf "Einstellungen" und "Allgemein".
    - Wenn Sie über mehrere Sites verfügen, wählen Sie die zu konfigurierende Site aus, und klicken Sie auf "Einstellungen" und "Allgemein".
2. Geben Sie unter "Verwalten von Benutzern" an, dass Server- und Site-Administratoren Benutzer hinzufügen und entfernen können.
3. Wählen Sie "Limit für Site-spezifische Rolle" unter "Anzahl der Benutzer beschränken auf" aus.
4. Legen Sie ein Limit für Creators, Explorer und Betrachter fest.
5. Klicken Sie auf "Speichern".

Serveradministratoren können Limits für Site-spezifische Rollen innerhalb der folgenden Einschränkungen festlegen:

- Ein Limit für Site-spezifische Rolle darf die Anzahl der Lizenzen dieses Typs, die auf dem Server aktiviert wurden, nicht überschreiten.
- Ein Limit für Site-spezifische Rolle darf nicht kleiner sein als die Anzahl der Benutzer dieser Site-spezifischen Rolle, die bereits für diese Site vorhanden ist.
- Wenn für einen Lizenztyp ein Limit festgelegt ist, muss für jeden Lizenztyp ein Limit festgelegt werden.
- Wenn das Limit für eine Rolle leer bleibt, wird das Limit für Serverlizenzen verwendet.

## Wenn Site-Rollenlimits erreicht sind

Wenn ein Benutzer einer Site als Explorer hinzugefügt wird, verwendet er eine Explorer-Lizenz, es sei denn, die Site hat das für Explorer festgelegte Rollenlimit erreicht. In diesem Fall können verschiedene Dinge auftreten:

- Wenn Lizenzen auf einer höheren Ebene verfügbar sind, wird der Benutzer der Site als Explorer hinzugefügt, nutzt jedoch eine Creator-Lizenz.
- Wenn keine höheren Lizenzen verfügbar sind, wird der Benutzer der Site als nicht lizenzierter Benutzer hinzugefügt.

Limits für Site-spezifische Rollen können von Benutzern beeinflusst werden, die Lizenzen verwenden, die sich von den angegebenen Site-spezifischen Rollen unterscheiden (z. B. Betrachter, die Explorer-Lizenzen verwenden). In diesem Fall können Administratoren die Lizenzierung dieser Benutzer auflösen und dann die Kontingente für Site-spezifische Rollen aktualisieren. Weitere Informationen zur Fehlerbehebung bei Lizenzierungsproblemen finden Sie unter [Fehlerbehebung bei der Lizenzierung](https://help.tableau.com/current/server-linux/de-de/unlicensed.htm).