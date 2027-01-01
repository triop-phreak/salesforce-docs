---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c2d189c0a17b5845bd95a168932595b29855ea9a288618a302f03dd47fd99a1
title: BillingContext Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_billing_context_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_context_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9203c060306eea580cc552727e6f9b774d92f8d6e2e3547c5ca1a8c91d1b3cef
description: From Summer ’25 and onwards, you will not be able to sync existing context definitions that were either cloned or extended from the standard BillingContext context definition. To fix this issue, use the Context Attribute Mapping API to delete duplicate BSGEntitiesMapping attribute mappings.
products:
  - Revenue Cloud
release: "264"
---
# BillingContext Context Definition

From Summer ’25 and onwards, you will not be able to sync existing context definitions that were either cloned or extended from the standard BillingContext context definition. To fix this issue, use the Context Attribute Mapping API to delete duplicate BSGEntitiesMapping attribute mappings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

Make sure to delete these duplicate attribute mappings:

- BillingTransactionSource attribute of the BillingSchedule node to Reference attribute of the BillingSchedule object.
- BillingTransactionItemSource attribute of the BillingSchedule node to the ReferenceItem attribute of the BillingSchedule object.

See [Standard Context Definitions for Billing](https://help.salesforce.com/s/articleView?id=ind.billing_standard_context_definitions.htm&language=en_US&type=5#billing_standard_context_definitions).

.