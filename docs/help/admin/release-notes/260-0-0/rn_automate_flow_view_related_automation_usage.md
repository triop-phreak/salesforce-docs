---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37d1b41c9d5666fb00ee92d4b5322dbeb5bc71e7f9f0c9c8b2c824c925cadcc3
title: View Flow Usage in the Automation Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_view_related_automation_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_view_related_automation_usage.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7e3140a41d7698e16dc203a070b722f29036874330cf8a56755ab252333f82c
description: Understand flow dependencies with the new Usage subtab in the Automation Lightning app. The subtab shows bidirectional relationships, including which automations a flow version uses and which automation versions depend on that flow. This visibility helps you assess the impact of changes before modifying or deactivating flows.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# View Flow Usage in the Automation Lightning App

Understand flow dependencies with the new Usage subtab in the Automation Lightning app. The subtab shows bidirectional relationships, including which automations a flow version uses and which automation versions depend on that flow. This visibility helps you assess the impact of changes before modifying or deactivating flows.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To view the automations that a flow version uses or the automation versions that use a flow, you must have the Manage Flow user permission.

**Why:** We delivered this feature due to your idea on IdeaExchange.

**How:** In the Automation Lightning app, select the **Flows** tab. On the Usage subtab for a selected flow, view the automation versions that use the flow and how they reference it.

On the Usage subtab for a selected flow version, view the automations that the version uses and how it references them.

![A screenshot that shows an example the flow that a flow version uses as a screen action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_usage.png)

#### See Also

- [_Salesforce Help_: View Flow Dependencies in the Automation Lightning App](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_view_usage.htm&type=5&language=en_US)
- [_Salesforce Help_: Determine Automation Usage in a Flow Version](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_view_flow_usage.htm&type=5&language=en_US)
- [_Salesforce Help_: Determine Flow Usage in Automation Versions](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_view_usage.htm&type=5&language=en_US)
- [_Salesforce Help_: Add the Automation Usage Component to View Flow Dependencies](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_manage_add_usage_component.htm&type=5&language=en_US)