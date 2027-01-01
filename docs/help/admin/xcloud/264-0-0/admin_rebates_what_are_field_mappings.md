---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01c023fb9755e4a1696280e2a80d48236e50e48ef02998a3bcc9d9223b8b1856
title: Field Mappings for Eligible and Applied Rebate Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_what_are_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_what_are_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f43e9711432f5f2efdd77b14a703fa227e902277687aaf76f1c5d41fa3384d8
description: Use the ObjectHierarchyRelationship metadata API to map fields between any standard or custom object and Transaction Journal. Rebate Management uses these field mappings to show the list of eligible and applied rebate types on the Program Rebate Types panel of a target record. The eligibility criteria of a rebate type determine whether it’s shown on a transaction record.
release: "264"
---
# Field Mappings for Eligible and Applied Rebate Types

Use the ObjectHierarchyRelationship metadata API to map fields between any standard or custom object and Transaction Journal. Rebate Management uses these field mappings to show the list of eligible and applied rebate types on the Program Rebate Types panel of a target record. The eligibility criteria of a rebate type determine whether it’s shown on a transaction record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

The Incentive X rebate type has these conditions for eligibility criteria.

- Select Records When: **All Conditions are Met (AND)**
- First Condition
    - Field: **Product Category**
    - Operator: **Equals**
    - Value: **Radius**
- Second Condition
    - Field: **Quantity**
    - Operator: **Greater Than**
    - Value: 4

The rebate type is selected as Integratable, and the associated rebate program has no member in it.

An account manager creates a Quote record with these attributes.

- Account: **Acme**
- Quote Item: **Radius CPro**
- Quote Item Quantity: 6

The admin creates a mapping between Quote and Transaction Journal for these fields.

   
| Input Object | Input Object Field | Output Object | Output Object Field |
| --- | --- | --- | --- |
| Quote | Account | Transaction Journal | Member |
| Quote Line Item | Product2 ID | Transaction Journal | Product ID |
| Quote Line Item | Quantity | Transaction Journal | Quantity |

Since the default mappings for fields in the Transaction Journal and Rebate Member Product Aggregate exist, and there aren't any custom fields in the Transaction Journal, the admin doesn't define any field mappings for these objects.

When the account manager adds to the quote a quantity of six units of the Radius CPro product, the Eligible tab shows the Incentive X rebate type. The Applied tab shows no rebate type.

When the account manager adds Incentive X to the quote, the Applied tab shows the rebate type and the Eligible tab shows no records.

Similarly, if the product or quantity values change on Quote Line Item, the Incentive X rebate type isn’t visible on the Eligible tab.

#### See Also

- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")
- [ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/rebate_objecthierarchyrelationshipsettings_metadata_api.htm)