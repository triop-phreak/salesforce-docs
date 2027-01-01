---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b94e4ed07177aac5bc305f688d6dc2e0d26b4cd6450658f9a80d808a90170f3
title: Configure More Field Types for Agentforce Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_agents_sales_management_account_field_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sales_management_account_field_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6613ab7469be003a3e183e3b6686158d7bb250592cb0a94b28deafb48b8d42d6
description: Agentforce Account Management now updates and suggests values for more than just text fields. Set up Autopilot for picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone account fields, in addition to text fields. Activate up to 15 fields, up from 5.
products:
  - Cross Cloud
release: "264"
---
# Configure More Field Types for Agentforce Account Management

Agentforce Account Management now updates and suggests values for more than just text fields. Set up Autopilot for picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone account fields, in addition to text fields. Activate up to 15 fields, up from 5.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Agentforce for Sales add-on, or included in Agentforce 1 Sales Edition.

**When:** This change is available in sandboxes starting December 3, 2026. It's available in a staggered release December 14, 2026.

**Why:** Previously, Account Management Autopilot worked only with text fields. Now the agent can also keep picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone account fields current. For example, set the agent to select a value for a Health picklist based on sentiment and signals from recent calls, tag every pain point mentioned in a Pain Points multi-select picklist, or calculate an Account Health Score. Activate more fields than before: the cap increased from 5 to 15 fields, with a running count of activated fields. A warning appears when you attempt to save and activate a 16th field after 15 fields have already been activated.

**How:** From Setup, in the Quick Find box, enter Agentforce Account Management, then select **Agentforce Account Management**. When you configure Autopilot, choose from the expanded list of supported field types and activate up to 15 fields. Or configure Autopilot through a guided conversation with Claude Code connected to the Headless 360 MCP Server (Beta).

#### See Also

- [_Salesforce Help_: Account Field Updates Setup with AI Tools](https://help.salesforce.com/s/articleView?id=sales.account_mgmt_field_updates_headless_setup.htm&language=en_US)