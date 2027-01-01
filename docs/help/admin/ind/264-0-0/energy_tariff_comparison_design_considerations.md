---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bddb9c860318ddc1281de7cb84d42b31306e1bd7a348c8966511749287ea1cda
title: Tariff Comparison Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_tariff_comparison_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_tariff_comparison_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92e148251adba2b262729cd7b7efe833ab92e5cb168e868d7df9aa89c3316bba
description: Keep these design considerations in mind when you set up tariff comparison headlessly with AI tools.
products:
  - Energy and Utilities
release: "264"
---
# Tariff Comparison Design Considerations

Keep these design considerations in mind when you set up tariff comparison headlessly with AI tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Setup state can be hard to read across all connections, so the agent sometimes needs node-by-node fallback checks to confirm the baseline.
- Some setup-node transitions have a manual UI dependency.
- Role-to-permission mapping can differ by org model.
- Sharing model complexity can require org-specific tuning.
- The external service's endpoint and authentication can drift across sandboxes and production; re-verify after cloning or promoting.
- Decision table template quality or version mismatch can break downstream flow logic.
- There's no single consolidated view of the entire setup state, so end-state verification can span multiple setup nodes.
- Out of scope for this setup path: Experience Cloud external user rollout hardening, advanced channel orchestration, and unrelated Sales for Energy & Utilities features.