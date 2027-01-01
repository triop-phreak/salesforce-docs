---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c16c5303309fbaee1c9d8b3052df3ad518abddd63fe4b659701bc06b61c9419
title: Expand or Collapse Policy Types by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_expand_policy_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_expand_policy_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f3690b7e51bdc15882b93573a349d15aafd97a7d365dcd83ff8fa09637acccc
description: On account record pages, policies are grouped by policy types. You can determine whether the policy types are expanded or collapsed when an account record page loads.
products:
  - Financial Services
release: "264"
---
# Expand or Collapse Policy Types by Default

On account record pages, policies are grouped by policy types. You can determine whether the policy types are expanded or collapsed when an account record page loads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The policies that don’t have a policy type are grouped under the Others policy type.

1. On the account record page, from Setup, select **Edit Page**.
2. Click anywhere on the Policy component to select it.
3. In the Properties pane, select or deselect **Expand all policy types by default**.
    
    ![Expand Policy Types by Default](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_expand_policy_types.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When this option is selected, the record page may take longer to load if the account has several policies.