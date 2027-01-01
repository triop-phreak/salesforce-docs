---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62acb42a78400362460e9bf6ec709fa68199833ce5eaafcf0ad8e31284c31af8
title: Integrate Flows with External Systems by Using Third-Party Connector Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_mfi_get_more_ways_to_act_on_flows_with_third_party_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_get_more_ways_to_act_on_flows_with_third_party_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a2dbd3a0d233612862dad2d6d89794d2a376f69447f517b7a14f4ee59d4ff30
description: Use third-party connector actions in any flow to integrate with an external system for specific connectors.
products:
  - Cross Cloud
release: "264"
---
# Integrate Flows with External Systems by Using Third-Party Connector Actions

Use third-party connector actions in any flow to integrate with an external system for specific connectors.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To manage MuleSoft for Flow: Integration connections, you need the Manage Integration Connections permission. For full access to flow types and features in Flow Builder—including Einstein and Agentforce for Flow—the Manage Flow permission is required. To create and edit External System Change-Triggered flows in the Automation app regardless of sharing settings, you need Manage Flow, or the Create or Edit Flows and View Flows and View All Non-Admin Flows permissions. To create and edit these flows when they are owned by or shared with you, you need the Create or Edit Flows and View Flows permissions. To use MuleSoft for Flow: Integration templates, you need the Create or Edit Flows or View Flows permission. Non-admins also need the App Framework Manage Template permission to use these templates.

**Why:** These third-party connectors have new actions.

- OpenAI
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)
    
    Note Assistant and Thread actions were removed.
- Twilio SendGrid

**How:** Use new third-party connector actions in your flows.

#### See Also

- [_Salesforce Help_: Designing an External System Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_design_external_system_change_triggered_flows.htm&language=en_US)
- [_Salesforce Help_: Create a Flow with a Third-Party Connector as an Action](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&language=en_US)
- [_Salesforce Help_: Understand MuleSoft for Flow: Integration Features](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_understand_mfi_features.htm&language=en_US)