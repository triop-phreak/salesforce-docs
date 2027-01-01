---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60e7ead93abf7abd57ec20531dfe47dfb52007908a655cc51b4c206c9cb9b1d3
title: Use Custom Fields in More Third-Party Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_mfi_use_custom_fields_in_third_party_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_use_custom_fields_in_third_party_connectors.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cbd4609b5a0d0bd15d24be7ff481d12f6575863e47f6307737400f12b79c924
description: Access and map custom fields from third-party connectors when configuring a flow. Include custom data in your integration logic to track specific data points.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Custom Fields in More Third-Party Connectors

Access and map custom fields from third-party connectors when configuring a flow. Include custom data in your integration logic to track specific data points.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To manage MuleSoft for Flow: Integration connections, you need the Manage Integration Connections permission. For full access to flow types and features in Flow Builder—including Einstein and Agentforce for Flow—the Manage Flow permission is required. To create and edit External System Change-Triggered flows in the Automation app regardless of sharing settings, you need Manage Flow, or the Create or Edit Flows and View Flows and View All Non-Admin Flows permissions. To create and edit these flows when they are owned by or shared with you, you need the Create or Edit Flows and View Flows permissions. To use MuleSoft for Flow: Integration templates, you need the Create or Edit Flows or View Flows permission. Non-admins also need the App Framework Manage Template permission to use these templates.

**Why:** These third-party connectors support accessing and mapping custom fields.

- Asana
- HubSpot
- Notion
- Zendesk

**How:** Determine which fields to use within the action to return custom fields from a third-party connector. Add an Assignment element to your flow. Under Set Variable Values, click **Add Assignment** and add a custom field to map.

#### See Also

- [_Salesforce Help_: Third-Party Connectors Reference](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&language=en_US)