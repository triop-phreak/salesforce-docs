---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e1e044bb7d9a27f2b4dbeba621695d1bd8e86921dda8145de1f49a5325c689e
title: New Connections Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_new_connections_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1bcabbf2e7a501de80e27e4cc955e396784f4df94f266d6a8b2901ac10052bd
description: Keep these design considerations in mind when you set up new connections headlessly with AI tools.
products:
  - Energy and Utilities
release: "264"
---
# New Connections Design Considerations

Keep these design considerations in mind when you set up new connections headlessly with AI tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions with Energy &amp; Utilities - Growth</td></tr></tbody></table>

- The agent can build the Individual Application Flexipage but **can't activate it**. Activate it manually in the Salesforce UI (set it as the Org Default or App Default).
- If you skip user creation, you must **manually assign** the New Connection Manager profile and the E&U Cloud Program Access permission set to the intended user(s).
- After setup, customize the **Auto-assign Milestone Owner** flow (specifically its Decision Matrix) so that milestones route to the correct Connection Manager for your business logic.