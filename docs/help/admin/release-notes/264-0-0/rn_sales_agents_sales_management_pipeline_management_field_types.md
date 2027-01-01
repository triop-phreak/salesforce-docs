---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f7cfe99571ba520acf37ee4a7005f41fd983bf52e9f62453de7c4f827844c3
title: Configure More Field Types for Agentforce Pipeline Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_agents_sales_management_pipeline_management_field_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sales_management_pipeline_management_field_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 972d8c8557389d4799b6d4307f2734cf83f6606015ef5210e3ed6ed8d92d14aa
description: Agentforce Pipeline Management now updates and suggests values for more than just text fields. Set up Autopilot for picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone opportunity fields, in addition to text fields. Activate up to 15 fields, up from 5.
products:
  - Cross Cloud
release: "264"
---
# Configure More Field Types for Agentforce Pipeline Management

Agentforce Pipeline Management now updates and suggests values for more than just text fields. Set up Autopilot for picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone opportunity fields, in addition to text fields. Activate up to 15 fields, up from 5.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Agentforce for Sales add-on, or included in Agentforce 1 Sales Edition.

**When:** This change rolls out to sandboxes starting December 3, 2026. It's available in a staggered release December 14, 2026.

**Why:** Previously, Pipeline Management Autopilot could update or suggest values only for text fields, such as Next Step or Stage. Now the agent can also keep picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone opportunity fields current. For example, tag every product mentioned in a Products Discussed multi-select picklist, turn on a Budget Confirmed checkbox when a call confirms approved budget, or fill in a Target Go-Live Date based on what reps discussed. Activate more fields than before: the cap increased from 5 to 15 fields, with a running count of activated fields. A warning appears when you attempt to save and activate a 16th field after 15 fields have already been activated.

**How:** From Setup, in the Quick Find box, enter Agentforce Pipeline Management, then select **Agentforce Pipeline Management**. When you configure Autopilot, choose from the expanded list of supported field types and activate up to 15 fields. Or configure Autopilot through a guided conversation with Claude Code connected to the Headless 360 MCP Server (Beta).

#### See Also

- [_Salesforce Help_: Pipeline Management Setup with AI Tools](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_headless_setup.htm&language=en_US)