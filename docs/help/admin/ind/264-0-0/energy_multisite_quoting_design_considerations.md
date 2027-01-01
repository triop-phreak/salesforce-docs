---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1bd7f096f2cfab3aabfc748f0fe9f8c1cf6a6ae8e3a1282bf016ade3c8e085b
title: Multisite Quoting Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_multisite_quoting_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_multisite_quoting_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2ab6fb94d35928fa8a38e2add8102aa0a3326c1f3b4c57921d94f461ea122b2
description: Keep these design considerations in mind when you set up multisite quoting headlessly with AI tools.
products:
  - Energy and Utilities
release: "264"
---
# Multisite Quoting Design Considerations

Keep these design considerations in mind when you set up multisite quoting headlessly with AI tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Setup state can be hard to read across all connections, so the agent sometimes needs node-by-node fallback checks to confirm the baseline.
- Some setup-node transitions have a manual UI dependency.
- Role-to-permission mapping can differ by org model.
- Sharing model complexity can require org-specific tuning.
- Decision table template quality or version mismatch can break downstream flow logic.
- Misaligned context binding is a common at run time blocker.
- Layout and flow routing is typically manual and UI-heavy.
- There's no single consolidated view of the entire setup state, so end-state verification can span multiple setup nodes.
- **Known issue:** If the agent is blocked at the provisioning layer when running the multisite quoting recipe, run the preconfig recipe first. See the provisioning-block fallback prompt in **Agentic Tips**.
- Out of scope for this setup path: Experience Cloud external user rollout hardening, advanced channel orchestration, and unrelated Sales for Energy & Utilities features.