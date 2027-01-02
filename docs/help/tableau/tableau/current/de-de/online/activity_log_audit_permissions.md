---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86af3c97e5db44992c979275cfd049728c0fe30ce89c95582ef480f1aa56d508
title: Überprüfen von Berechtigungen mithilfe des Aktivitätsprotokolls
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/de-de/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6155711946274415b73d2e58806db9f2aa93be8994bd932336ee899abe8343bf
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Überprüfen von Berechtigungen mithilfe des Aktivitätsprotokolls

Mit der Berechtigungsprüfung können Systemadministratoren überwachen, für welche Benutzer die Zugriffskontrolle für Tableau-Inhalte geändert wurden.Es gibt zwei Möglichkeiten, die Zugriffskontrolle zu verändern: _explizite_ Änderungen (durch Ändern der Berechtigungen für ein Projekt oder Inhaltselement) und _effektive_ Änderungen (durch Ändern der Site-spezifischen Rollen von Benutzern, Gruppenmitgliedschaften, Verschieben von Inhalten usw.).Alle diese Änderungen werden aufgezeichnet, sodass Administratoren verifizieren können, dass Sicherheits- und Zugriffskontrollen eingehalten werden.

Weitere Informationen dazu, wie Berechtigungsregeln ausgewertet werden, finden Sie unter [Effektive Berechtigungen](https://help.tableau.com/current/online/de-de/permission_effective.htm).

## Protokollformat

Bei jeder Aktion, durch die der Benutzer- oder Gruppenzugriff auf Inhalte geändert wird, wird ein Protokolleintrag erstellt.Ein Protokolleintrag hat ein JSON-Format, wobei bestimmte Schlüssel unterschiedliche Informationen darstellen.Ein Protokolleintrag besteht aus zwei Teilen:

- Metadaten: umfassen Informationen darüber, wann und wo eine Aktion erfolgt ist sowie welcher Benutzer die Aktion ausgeführt hat.
- Aktion: enthält Informationen darüber, bei welchem Teil eines Inhalts die Berechtigungen geändert wurden, welche Funktionen geändert wurden und auf welche neuen Werte die Funktionen gesetzt wurden.

**Hinweis:** Das Aktivitätsprotokoll zeichnet Änderungen auf, die über die Benutzeroberfläche des Berechtigungsdialogs und die REST-API vorgenommen wurden.Weitere Informationen zu API-Methoden finden Sie unter [Berechtigungsmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_permissions.htm).

Die Aktivitätsprotokolleinträge sind nicht formatiert und die Schlüssel sind in den Protokollen nicht in einer bestimmten Reihenfolge sortiert.Bei der Prüfung von Berechtigungen können Sie Aktivitätsprotokolldaten mit anderen Datenquellen kombinieren, wie zum Beispiel [Erkenntnisse für Admins](https://help.tableau.com/current/online/de-de/adminview_insights.htm), um IDs mit Namen zu verknüpfen und die Ereignisse leichter verständlich zu machen.

### Beispiel

Das Folgende ist ein Beispiel für einen Protokolleintrag, der zeigt, dass eine Gruppe eine Verbindung zu einer Datenquelle herstellen durfte.

{  
"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

Der Protokolleintrag erfasst wichtige Informationen zum Ereignis, darunter:

- `eventType` zeigt, dass ein Berechtigungsfestlegungs-Ereignis stattgefunden hat
- `permissionType` zeigt eine explizite Änderung von Berechtigungen
- `contentId` zeigt die ID des geänderten Inhalts
- `authorizableType` zeigt den Inhaltstyp, in diesem Fall eine Datenquelle
- `capabilityValue` zeigt die geänderte Fähigkeit
- `granteeId` zeigt den betroffenen Berechtigungsempfänger
- `actorUserId` zeigt die ID des Benutzers, der die Änderung vorgenommen hat
- `eventTime` zeigt das Datum und die Uhrzeit der Änderung

## Ereignisse

Protokolleinträge enthalten verschiedene Ereignistypen für Berechtigungsänderungen (z. B. `content_owner_change`, wenn der Inhaltsbesitzer wechselt, oder `set_permissions`, wenn eine Berechtigungsregel erstellt oder aktualisiert wird).Unterschiedliche Aktionen führen zu unterschiedlichen Ereignissen.Weitere Informationen zu Ereignistypen, Attributen und dazu, wann sie aufgezeichnet werden, finden Sie in der [Referenz zum Site-Ereignistyp im Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_schema.htm).