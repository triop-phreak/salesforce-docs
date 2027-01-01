---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 899448a7a928b4957c9c52d5677276e7beb65894033abd44bdee154413cc8b11
title: View and Restore Flow Version Edit History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_marketing_cloud_flow_version_edit_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_flow_version_edit_history.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 857713a462dcd6c1e2674a2284ef440f114e62d7110a50973369c1995a582461
description: View a history of saved changes to a flow version and restore earlier saves. Each time you save a flow version, the system adds a new save instance to your history. See past saves with the date, user, and a summary of elements added, edited, or deleted.
products:
  - Cross Cloud
release: "262"
---
# View and Restore Flow Version Edit History

View a history of saved changes to a flow version and restore earlier saves. Each time you save a flow version, the system adds a new save instance to your history. See past saves with the date, user, and a summary of elements added, edited, or deleted.

**Where:** This change applies to Lightning Experience for Starter Suite, and Marketing Cloud Growth and Advanced editions.

**Why:** Edit history is a record of saves where you can roll back to a previous save without starting a new flow version. Having this history supports auditing, compliance, and safer iteration.

**How:** Save your flow version to add a save instance to the edit history. If a flow has unsaved changes, save before opening history. Open the **Flow Edit History** panel to view the list of saves. Select a save to preview it. To restore a save, select it and click **Restore**.