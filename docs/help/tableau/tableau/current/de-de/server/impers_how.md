---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4d07d3cba388c0147cc0d7feace07342ad3103407fc61f3da0d6622903fbc23
title: Funktionsweise des Identitätswechsels
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/impers_how.md
canonical_url: https://help.tableau.com/current/server/de-de/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3564663535e3acfb6e3e610948d8161ac44b88ee57e33c9313b8059530a016f3
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Funktionsweise des Identitätswechsels

Nachfolgende Abbildung zeigt, wie der Identitätswechsel von Datenbankbenutzern funktioniert:

![Ein Diagramm, das veranschaulicht, wie Tableau Server und SQL Server interagieren, um sich als Arbeitsmappen-Viewer auszugeben.](/tableau/current/de-de/server/de-de/Img/impersonate.png)

In der obigen Abbildung ist Jane Smith (MyCo\\jsmith) eine Vertriebsmitarbeiterin in der Region West Coast, und Henry Wilson (MyCo\\hwilson) ist für die Region East Coast zuständig.Geben Sie dem Konto von Jane Smith (MyCo\\jsmith) in der SQL Server-Datenbank nur Berechtigungen zum Zugriff auf die Daten der Region West Coast.Henrys Konto (MyCo\\hwilson) kann nur auf die Daten der Region East Coast zugreifen.

Es wurde eine Ansicht erstellt, in der Daten für das gesamte Land angezeigt werden.Die Ansicht verfügt über eine Live-Verbindung mit der SQL Server-Datenbank.Beide Benutzer melden sich bei Tableau Server an und klicken auf die Ansicht.Tableau Server stellt eine Verbindung mit SQL Server her und verwendet hierzu ein Datenbankkonto, das für die Datenbankkonten beider Benutzer über die IMPERSONATE-Berechtigung verfügt.Dieses Konto agiert im Namen der Datenbankkonten der beiden Benutzer.

Die Anzeige der Ansicht wird durch die Datenbankberechtigungen der einzelnen Benutzer beschränkt. Jane sieht nur die Umsatzdaten der Region West Coast, und Henry sieht nur die Daten der Region East Coast.

**Hinweis:**Tableau Bridge unterstützt keinen SQL-Identitätswechsel unter Verwendung initialer SQL-Befehle.