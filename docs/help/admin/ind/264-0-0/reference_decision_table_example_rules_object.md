---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cfa5b9615eb93b478518488323889caf59a2985a6721a689fe554035ac30745
title: Custom Object with Product Discount Rules (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/reference_decision_table_example_rules_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_example_rules_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 775dd6c477a83e847e5b729d6914dc0a9c1108124e31319cc4db08dd6bf1d16f
description: You can use standard or custom objects to store decision table rules. In this example, an admin creates a custom object to store discount rules for orders. A decision table uses these rules to determine order discounts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Custom Object with Product Discount Rules (Example)

You can use standard or custom objects to store decision table rules. In this example, an admin creates a custom object to store discount rules for orders. A decision table uses these rules to determine order discounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

The admin names the custom object Order Discount Rules. The object contains these fields.

 
| Field | Data Type |
| --- | --- |
| Order Discount Name | Text |
| Maximum Quantity | Number |
| Minimum Quantity | Number |
| Product Name | Text |
| Discount | Percent |

Here's how the Order Discount Rule custom object looks in the Object Manager.

![Custom object containing the rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/rules_custom_object.png)

The admin then adds the rules as records of the Order Discount Rules custom object.

![Custom object with rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/rules_records.png)

#### See Also

- [Business Rules](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_rules.htm&release=264.0.0&type=5 "Decision tables provide outcomes based on business rules. Rules are defined as records in a standard object, custom object, or a custom metadata type. A decision table can read up to 100,000 rules.")