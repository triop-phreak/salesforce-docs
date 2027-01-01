---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a578401f1a662abb6c48ef75bec2d6e8b5c9dfca8aff8973426a5b78de6002da
title: "Create, Evolve, and Summarize MuleSoft for Flow: Integration Flows with Agentforce (Generally Available)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_mfi_create_mfi_flows_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_create_mfi_flows_with_agentforce.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de12f5580244f27be6e2d22f213ffa208801acf127ff2682b45b41efe8ffbbd
description: "Build, modify, and summarize MuleSoft for Flow: Integration flows by using natural language prompts in Agentforce. Use the Agentforce side panel to generate new integration automations in real time or evolve the logic, mappings, and configurations of existing flows. You can also generate flow summaries of varying lengths and add them to flow descriptions to help others understand your integration logic."
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Create, Evolve, and Summarize MuleSoft for Flow: Integration Flows with Agentforce (Generally Available)

Build, modify, and summarize MuleSoft for Flow: Integration flows by using natural language prompts in Agentforce. Use the Agentforce side panel to generate new integration automations in real time or evolve the logic, mappings, and configurations of existing flows. You can also generate flow summaries of varying lengths and add them to flow descriptions to help others understand your integration logic.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To use this feature, an admin must select the Enable the Automation Lightning App process automation setting. Users need one of these permissions: Create or Edit Flows or View Flows. Users who aren’t system admins also require the App Framework Manage Template permission. This feature doesn't consume generative AI credits.

**How:** To use this feature, first complete these prerequisites:

- Confirm that your third-party connectors have valid connections.
- Turn on generative AI in Setup.
- Conform Data 360 provisioning and availability.

Next, from the Automation app, select the **Flows** tab. To create a flow, click **Get Started** in the Let Agentforce Help You Build section. Then, enter a natural language prompt that describes your full automation, including field mappings and connection names. After Agentforce drafts the flow in Flow Builder, review the logic, resolve any errors or missing custom fields, and activate the flow. To evolve or update an existing flow's logic and configurations, enter a prompt in the Agentforce side panel. To generate a summary, click **Summarize Flow** in the side panel. You can adjust the summary length and then click **Add to Description** or copy the text to update the flow’s description.

#### See Also

- [_Salesforce Help_: Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US)
- [_Salesforce Help_: Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US)
- [_Salesforce Help_: Third-Party Connectors Reference](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&language=en_US)