---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e28d12de61ec29023ed5c68e1131ee280984fc05eb15cbef553aedbcdcb9cc2
title: Benutzerbereitstellung und Gruppensynchronisierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0c3e1d98b55bdfa2345e454175864c4730622c2939d25042d5ad549d39e5040
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Zum Hauptinhalt springen](#main-content)

# Benutzerbereitstellung und Gruppensynchronisierung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Wenn Sie die Active Directory-Authentifizierung verwenden, müssen Sie regelmäßig alle Active Directory-Gruppen mithilfe der Registerkarte „Allgemein“ der Seite „Einstellungen“ für den Server synchronisieren. Wenn Sie Tableau Server unter Linux ausführen, wird die Kommunikation mit externen Verzeichnissen mit einem LDAP-Identitätsspeicher konfiguriert und verwaltet. In Bezug auf die Benutzer- und Gruppensynchronisierung entspricht ein mit dem LDAP-Identitätsspeicher konfigurierter Tableau Server dem Active Directory. Die Features der Active Directory-Synchronisierung in Tableau Server funktionieren nahtlos mit ordnungsgemäß konfigurierten LDAP-Verzeichnislösungen ([Windows](https://help.tableau.com/current/server/de-de/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/groups_globalsync.htm)).

## Tableau Cloud

Sie können das Hinzufügen von Benutzern zu Tableau Cloud und das Entfernen daraus bzw. das Hinzufügen von Mitgliedern zu Gruppen und das Entfernen daraus mit Ihrem Identitätsanbieter (Identity Provider, IdP) automatisieren. Die IdP-Benutzerverwaltung von Tableau Cloud nutzt den SCIM-Standard (System for Cross-Domain Identity Management, System für domänenübergreifendes Identitätsmanagement), ein offener Standard zur Automatisierung des Austauschs der Identitätsinformationen des Benutzers. Derzeit werden Okta- und OneLogin-IdPs für SCIM unterstützt. Weitere Informationen dazu finden Sie unter [Automatisieren der Benutzerbereitstellung und Gruppensynchronisierung über einen externen Identitätsanbieter](https://help.tableau.com/current/online/de-de/scim_config_online.htm).