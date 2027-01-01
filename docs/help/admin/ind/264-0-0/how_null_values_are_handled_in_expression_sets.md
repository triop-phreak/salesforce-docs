---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096b38437a54fc9d3e62791fd870077d06313f383902e731a737fd8bd2f4fc1f
title: How Null Values Are Handled in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/how_null_values_are_handled_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.how_null_values_are_handled_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a2af8fb164f6fbaae805d81c0a5c4b9d0b00a254c0603d04637fcb18e68611d
description: You can make sure that null values or preconfigured default values in decision tables are preserved during calculations in expression sets based on your business requirements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Null Values Are Handled in Expression Sets

You can make sure that null values or preconfigured default values in decision tables are preserved during calculations in expression sets based on your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

When you create an expression set, you can initialize resources with null or default values.

- To initialize the expression set version resources with null values, turn off the Initialize resources to default values option when you create an expression set. To customize how null values are handled, use the IsNull and IsNotNull operators and functions in the condition, list filter, and calculation steps.
- To initialize the expression set version resources with default values, turn on the Initialize resources to default values option.

If you use the lookup table element as a step in an expression set version, the input and output variables from the table are imported as local resources of the expression set version.

    
| Initialize Resources to Default Values | Decision Table Output | Default Value | Expression Set Output | Comment |
| --- | --- | --- | --- | --- |
| On | Null | 100 (value set by user) | 100 | The default value overwrites the Null value from the decision table if **Initialize resources to default values** is on. |
| On | Null | none | 0 (internal default value) | NA |
| Off | Null | \- | Null | The Null value from the decision table is preserved if **Initialize resources to default values** is off. |
| On/Off | 10 (Any non-null value) | \- | 10 | The non-null value from the decision table is set as the expression set output. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note When the decision table doesn’t have any matching row, the variables in the expression set retain their previous values. The step is marked Executed in the simulation page.

#### See Also

- [_Salesforce Help_: How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&language=en_US)