---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c61b70b54a7baa8ec546fb3580a59400432994eb9899172c21a153fb824a32f4
title: Trigger Flows with Third-Party Connector Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_mfi_get_more_ways_to_trigger_flows_with_third_party_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_get_more_ways_to_trigger_flows_with_third_party_connectors.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e41ba3f20d897e5273ed39f6f4667fb93cb5872f8e738625ac6b0fbb7b9529a3
description: Use third-party connector triggers only in External System Change-Triggered flows to poll for matching data and process changes for specific connectors. The triggers check the external system for matching data and process the changes.
products:
  - Cross Cloud
release: "262"
---
# Trigger Flows with Third-Party Connector Triggers

Use third-party connector triggers only in External System Change-Triggered flows to poll for matching data and process changes for specific connectors. The triggers check the external system for matching data and process the changes.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To manage MuleSoft for Flow: Integration connections, you need the Manage Integration Connections permission. For full access to flow types and features in Flow Builder—including Einstein and Agentforce for Flow—the Manage Flow permission is required. To create and edit External System Change-Triggered flows in the Automation app regardless of sharing settings, you need Manage Flow, or the Create or Edit Flows and View Flows and View All Non-Admin Flows permissions. To create and edit these flows when they are owned by or shared with you, you need the Create or Edit Flows and View Flows permissions. To use MuleSoft for Flow: Integration templates, you need the Create or Edit Flows or View Flows permission. Non-admins also need the App Framework Manage Template permission to use these templates.

**Why:** These third-party connectors have new triggers.

- Automox

**How:** Use new third-party connector triggers in External System Change-Triggered flows.

#### See Also

- [_Salesforce Help_: Designing an External System Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_design_external_system_change_triggered_flows.htm&language=en_US)
- [_Salesforce Help_: Create a Flow with a Third-Party Connector as a Trigger](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_trigger.htm&language=en_US)
- [_Salesforce Help_: Understand MuleSoft for Flow: Integration Features](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_understand_mfi_features.htm&language=en_US)