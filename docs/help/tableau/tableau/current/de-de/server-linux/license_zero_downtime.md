---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee4255d75cfe88e1e13bf9894d6d695306e1300afae2a4d245a19a5763870256
title: Zero Downtime-Lizenzierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74da283d12b5ba301989e8158f2629bcb784d1cb5f9e59084c59bb482689dd6d
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Zum Hauptinhalt springen](#main-content)

# Zero Downtime-Lizenzierung

Mit der Zero-Downtime-Lizenzierung, die ab Tableau Server\-Version 2021.1 enthalten ist, können Sie die meisten Lizenzierungsänderungen auf Tableau Server anwenden, ohne dass ein Neustart erforderlich ist, wenn sich das Enddatum der Lizenz, die Kapazität oder die installierten Funktionen ändern.

## Wann sollten Sie Tableau Server neu starten?

Wenn Sie eine Lizenzaktualisierung anwenden, für die kein Neustart erforderlich ist, zeigt Tableau Server die folgende Meldung an: Aktualisierte Lizenzierungsdetails werden auf alle Server angewendet. Es gibt jedoch einige Situationen bei einer Lizenzaktualisierung, in denen Sie Tableau Server neu starten müssen. Wenn Sie beispielsweise einen Produktschlüssel aktivieren oder deaktivieren, der Funktionen reduziert oder die zulässigen Datenquellenverbindungen ändert, müssen Sie Tableau Server nach den Änderungen neu starten. Wenn ein Neustart erforderlich ist, zeigt Tableau Server die folgende Meldung an: Server neu starten, um aktualisierte Lizenzierungsdetails anzuwenden. In der folgenden Tabelle sind die Zeiten aufgeführt, zu denen Lizenzänderungen einen Neustart von Tableau Server erfordern.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Lizenzänderungen</th><th>Neustart erforderlich?</th></tr><tr><td>Verlängerung von Lizenzlaufzeiten</td><td>Nein</td></tr><tr><td>Hinzufügen oder Reduzieren der Benutzerlizenzkapazitäten</td><td>Nein</td></tr><tr><td>Hinzufügen von Kernlizenzkapazitäten</td><td>Nein</td></tr><tr><td>Reduzierung von Kernlizenzkapazitäten</td><td>Ja</td></tr><tr><td>Hinzufügen einer <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>- oder <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-Lizenz</td><td>Nein</td></tr><tr><td>Entfernen einer <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>- oder <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-Lizenz</td><td>Ja</td></tr><tr><td>Ändern zulässiger Datenquellen</td><td>Ja</td></tr><tr><td>Abgelaufene Produktschlüssel</td><td>Ja</td></tr></tbody></table>