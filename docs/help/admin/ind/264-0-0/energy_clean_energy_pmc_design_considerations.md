---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18d55a7a139ff05257b16dcd5b8dcd2063b60f10cde6e0396bf724adf08fe413
title: Clean Energy Program Management Console Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_clean_energy_pmc_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_clean_energy_pmc_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cec96e2b69ab434a1a341d207ff191c93cb6f4ae7ed02dbd409c91035e2e8c18
description: Keep these design considerations in mind when you set up a clean energy program management console headlessly with AI tools.
products:
  - Energy and Utilities
release: "264"
---
# Clean Energy Program Management Console Design Considerations

Keep these design considerations in mind when you set up a clean energy program management console headlessly with AI tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Performance</strong> Editions</td></tr></tbody></table>

- Some steps are conditional and are skipped or deferred based on the org's baseline state. Program Manager user creation is optional and idempotent (not always created), and the Data Processing Engine (DPE) enablement, the Energy & Utilities datapack fetch, and the DPE batch-calculation job and flow are marked conditional in the source's status table.
- Sharing settings (organization-wide defaults) require manual review and configuration. Although the recipe automates OWD across roughly 30 objects, adjust the Default Internal Access and Default External Access for objects such as Account, Contact, Program, Benefit, and Individual Application according to your security requirements and the Salesforce Help recommendations.
- Manual post-setup actions are required after the agent finishes: set the Admin User as the default flow (workflow) user, and clone and activate the Process Approved Application flow.
- The agent handles tries again automatically if sharing-calculation delays cause a Data Processing Engine activation to fail initially.