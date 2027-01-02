---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5c179e235e936605bbe5e85a61a49322757faaea5701d9af643b562e402f087
title: Konfigurieren der Workflow-Integration für externe Aktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2c84bd67fa50bca334812de3b5dc7ac85dc447f1d7b3f3ea8ce2ed8ec72f233
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Workflow-Integration für Externe Aktionen

**Hinweis:** Externe Aktionen in Tableau basieren auf Funktionen, die von Salesforce-Flow bereitgestellt werden.Das Feature sendet Ihre ausgewählten Daten zu Salesforce-Flow, das auf einer separaten Salesforce-Infrastruktur ausgeführt wird.Die Nutzung von Salesforce-Flow und anderen Salesforce-Produkten und -Diensten unterliegt Ihrem Abkommen mit Salesforce.

Weitere Informationen über die Verwendung von Externe Aktionen finden Sie unter [Integrieren von Externe Aktionen](https://help.tableau.com/current/pro/desktop/de-de/external_actions.htm).

## Anforderungen an Editionen, Site-spezifischen Rollen und Berechtigungen

Um Externe Aktionen\-Workflows zu konfigurieren und zu verwenden, müssen Sie und alle Personen, die Workflows verwenden werden, über bestimmte Site-spezifische Rollen und Berechtigungen in Editionen von Salesforce und Tableau verfügen, die Externe Aktionen unterstützen.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Produkt</th><th>Ausgaben</th><th>Site-spezifische Rollen und Berechtigungen</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/de-de/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/de-de/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>, oder <a href="https://www.tableau.com/de-de/products/server" target="_blank">Tableau Server</a>, Versionen 2022.3 oder höher</td><td><p><b>So erstellen oder bearbeiten Sie einen Workflow:</b> Site-spezifische Rolle <a href="https://help.tableau.com/current/blueprint/de-de/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> oder <a href="https://help.tableau.com/current/blueprint/de-de/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (kann veröffentlichen) und Berechtigungen zum Bearbeiten und Speichern von Arbeitsmappen (<a href="https://help.tableau.com/current/server-linux/de-de/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/de-de/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>So senden Sie Daten</b>: Berechtigungsfunktion „Zusammenfassungsdaten herunterladen“ <img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>So verwenden Sie einen Workflow:</b> Beliebige Site-spezifische Rolle</p></td></tr><tr><td>Salesforce</td><td>Essentials, Professional, Enterprise, Performance, Unlimited oder Developer Edition (siehe <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Salesforce-Editionen</a>)</td><td><p><b>So erstellen oder bearbeiten Sie ein Schema:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Gewähren von Zugriff für die Verwendung von Flows</a></p><p><b>So verwenden Sie ein Schema:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Gewähren von Zugriff für die Verwendung von Flows</a> oder <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">Flow-Benutzereinstellung auf der Benutzerdetailseite</a> oder die Einstellung <i>Override default behavior and restrict access to enabled profiles or permission sets</i> im Schemaknoten (siehe <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">How Does Flow Security Work?</a>)</p></td></tr></tbody></table>

## Bereitstellungsanforderungen für Externe Aktionen

Um die Externe Aktionen\-Workflow-Erweiterung zu verwenden, muss der Salesforce-Administrator [eine verbundene App in Salesforce für Tableau Server erstellen](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm).

Außerdem muss die Domäne für die Tableau Server- oder Tableau Cloud-Site, auf der die Erweiterung bereitgestellt werden soll, zur [Zulassungsliste für Cross-Origin Resource Sharing (CORS) von Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm) hinzugefügt werden.

## Aktivieren oder Deaktivieren von Externe Aktionen

In Tableau 2022.3 und höher ist die Tableau Externe Aktionen\-Funktion standardmäßig aktiviert.Um das Feature zu deaktivieren, können Sie die Befehlszeilenschnittstelle (CLI) des Tableau Services Manager (TSM) verwenden oder Einstellungen auf Site-Ebene konfigurieren.

### Verwenden der TSM-Befehlszeile

[Verwenden Sie die TSM-CLI](https://help.tableau.com/current/server/de-de/tsm.htm), um den Wert für den Konfigurationsschlüssel `vizqlserver.workflow_objects_enabled` auf `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false` festzulegen.

Nachdem Sie den Wert des Konfigurationsschlüssels geändert haben, müssen Sie die Änderung mit dem Befehl `tsm pending-changes apply` anwenden.Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird.Diese Aufforderung wird auch dann angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart.Sie können diese Aufforderung mithilfe der Option `--ignore-prompt` unterdrücken, was jedoch nichts am Neustartverhalten ändert.Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne weitere Aufforderung angewendet.Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).

### Ändern von Einstellungen auf Site-Ebene

Weitere Informationen darüber, wie Einstellungen auf Site-Ebene in Tableau Server angepasst werden, finden Sie unter [Referenz für Site-Einstellungen](https://help.tableau.com/current/server/de-de/sites_add.htm).