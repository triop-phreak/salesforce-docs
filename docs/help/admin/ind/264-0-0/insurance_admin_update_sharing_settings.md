---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d62d779f4f5092dfa82f3c9307d13d3902f5216405bc1f0d8f238f93cd729576
title: Create and Update Sharing Rules for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_update_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b516bd920d25eb40a5f14f72f0d045e515df0b998abacba8202e376535375720
description: Create and edit sharing rules for Product, Quote, Insurance Policy, and Claim to add the record type or the value of the Record Source field to the sharing criteria. The updated criteria ensures users have access to only the records they need.
products:
  - Insurance
release: "264"
---
# Create and Update Sharing Rules for Insurance Coexistence

Create and edit sharing rules for Product, Quote, Insurance Policy, and Claim to add the record type or the value of the Record Source field to the sharing criteria. The updated criteria ensures users have access to only the records they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

When you launch a new line of business, say Home Insurance, using Digital Insurance, give access to the associated products, quotes, insurance policies, and claims to only the teams managing this line of business. Also, update existing sharing rules so that the Home Insurance team doesn’t have access to records managed using Insurance managed package or Insurance CRM workflows for your older lines of business. In your criteria-based sharing rules, filter by the record type for products, quotes, insurance policies, and claims. Alternatively, filter quotes, insurance policies, and claims by the value of the Record Source field, which indicates the originating solution. The Record Source field is empty for Insurance managed package and Insurance CRM records, and has the value Digital Insurance for Digital Insurance records.

#### See Also

- [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US)
- [Edit Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_edit.htm&language=en_US)