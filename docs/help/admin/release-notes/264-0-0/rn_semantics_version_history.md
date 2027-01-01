---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c89ef24ab78a8be246710a81fd9db182f051be52566358dc170e35affb2ab719
title: Manage Semantic Model Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_version_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_version_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9e8ed17521b14183abdb3a7e361333ce6f85b5878a250d60645d97cdba1589a
description: Each time you save a semantic model, Tableau Semantics stores the new version in version history and records who saved it. Use version history to return the model to an earlier saved version, or create a separate semantic model from an earlier version to leave the current model unchanged. A restore copies the selected version and makes that copy the current version, and its dashboards and visualizations start using the restored copy.
products:
  - Cross Cloud
release: "264"
---
# Manage Semantic Model Versions

Each time you save a semantic model, Tableau Semantics stores the new version in version history and records who saved it. Use version history to return the model to an earlier saved version, or create a separate semantic model from an earlier version to leave the current model unchanged. A restore copies the selected version and makes that copy the current version, and its dashboards and visualizations start using the restored copy.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Data 360 and Tableau Next.

**How:** From a semantic model on a new canvas, open the dropdown menu next to **Save** and select **Version History**. If you’d switched to the classic canvas, switch back to the new canvas, and then select **Version History**.

The most recent version is marked **Last Saved**. Select a version to review it. From its actions menu, edit the name and description, restore the version, create a semantic model, or delete a historical version.

Restore copies the selected version and makes that copy current. **Create Semantic Model** copies the version into a separate semantic model and leaves the current model unchanged.

Before you restore, review visualizations and dashboards that use the model. Restore updates the model immediately. Later versions stay in the history. Restore one of them to make it current again..

#### See Also

- [_Salesforce Help_: Version History in Semantic Models](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_version_history.htm&language=en_US)