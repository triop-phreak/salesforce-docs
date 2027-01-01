---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa4c33a7636dfe0fe0f6f173206ffa4599125866d2b7ad3a8fecbc5c05976238
title: Decision Table Terms in Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/key_decision_table_terms_in_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.key_decision_table_terms_in_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d4530164db8f7cf9c36d02fae9c5fc0835a3ad80c4cf4f268ea18d229d79b71
description: Here are the key terms used in decision tables.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decision Table Terms in Business Rules Engine

Here are the key terms used in decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note If you use decision tables as part of Loyalty Management or Rebate Management, see [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).

Key Terms in Decision Tables  
| Term | Description |
| --- | --- |
| Business Rules | Set of rules based on which a decision table provides outcomes. The business rules are part of a standard object, custom object, or custom metadata type. |
| Conditions | Fields from the business rules that the decision table uses to evaluate records. |
| Operator | Identifies how values are evaluated against the input field. Select an operator for each business rule field that’s used as a decision table input. |
| Results | When one or more rules match, the decision table return’s the field’s values as outcomes. |
| Input Fields Condition | A condition for the input fields. The decision table input fields evaluate values against the condition. When the condition matches, the decision table provides an outcome. |
| Advanced | A type of decision table that supports a large volume of rows and lesser complexity. |
| Standard | A type of decision table that supports complex conditions. |
| Custom Logic | Must match for the decision table to provide outcomes. |