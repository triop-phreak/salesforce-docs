---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d19f1663a5fbd986ae95a7717cc6620a2134cc8d301e6ca38e01806d839bdb85
title: Switch to Autopilot for More Flexible Field Updates in Agentforce Pipeline Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_migrate_to_new_automated_field_updates_for_pipeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_migrate_to_new_automated_field_updates_for_pipeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b6a44d5e23df519793990cf9b487dfe4308d615e2ae4ad3f3971ffb76813957
description: Migrate to Autopilot in Pipeline Management setup to enable automated updates for any standard or custom opportunity field. Choose autonomous or suggestive updates for each field, and write instructions for each field in setup in the Manage Field Updates dialog without having to use a flow. Previously, automated field updates relied on flows that you built and customized by hand, limited to the Next Step and Stage fields plus five custom fields. Managers also get visibility into field updates for their teams.
products:
  - Cross Cloud
release: "264"
---
# Switch to Autopilot for More Flexible Field Updates in Agentforce Pipeline Management

Migrate to Autopilot in Pipeline Management setup to enable automated updates for any standard or custom opportunity field. Choose autonomous or suggestive updates for each field, and write instructions for each field in setup in the Manage Field Updates dialog without having to use a flow. Previously, automated field updates relied on flows that you built and customized by hand, limited to the Next Step and Stage fields plus five custom fields. Managers also get visibility into field updates for their teams.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry edition.

**When:** This change rolls out to sandboxes starting December 3, 2026. It's available in a staggered release December 14, 2026.

**How:** In Salesforce Go search for **Agentforce Pipeline Management** and click **Get Started** next to **Switch to Autopilot**. After you switch your org to Autopilot for Pipeline Management, recreate your field updates in the new setup experience, turn off the previous Process Field Update Suggestions flow, and update sharing settings for the AI-Generated Action Item object to clear out leftover suggestions, which otherwise expire automatically after 30 days. See[Switch to Autopilot for Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_migrate_new_field_updates.htm&language=en_US).

#### See Also

- [_Salesforce Help:_ Set Up Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_new.htm&language=en_US)
- [_Salesforce Help:_ Switch to Autopilot for Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_migrate_new_field_updates.htm&language=en_US)
- [_Salesforce Help_: Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&language=en_US)