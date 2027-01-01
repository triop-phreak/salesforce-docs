---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59171f09a8e3bbea54cffa218e1a068edb9afb01b00a6754202e9873330b353b
title: Add or Update Filter Conditions in Flows for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_update_filters_in_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_filters_in_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a7159cfcf4f2c997bbc0d5e12f596ef104a356a91bb8aa854bf2a30f20f81da
description: Update your existing flows that automate actions in Insurance CRM workflows to exclude Digital Insurance records. In the flows you create for Digital Insurance records, add filter conditions to exclude Insurance CRM records.
products:
  - Insurance
release: "264"
---
# Add or Update Filter Conditions in Flows for Insurance Coexistence

Update your existing flows that automate actions in Insurance CRM workflows to exclude Digital Insurance records. In the flows you create for Digital Insurance records, add filter conditions to exclude Insurance CRM records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance and Insurance CRM.</td></tr></tbody></table>

In your existing flows that process Product, Quote, Insurance Policy, and Claim records, add filter conditions for the triggering record, and in flow elements such as Get Records, Create Records, and Update records to exclude Digital Insurance records. Filter the records by record type. Alternatively, filter quotes, insurance policies, and claims based on the value of the Record Source field. The Record Source field is empty for Insurance CRM records, and has the value Digital Insurance for Digital Insurance records.

Include similar filter conditions in the flows you create for Digital Insurance workflows to exclude records from Insurance CRM workflows.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)