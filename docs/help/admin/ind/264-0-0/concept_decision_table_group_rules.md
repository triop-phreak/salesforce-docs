---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d46a11160eeafa8f39b6bbb2517c6f6c71623b4d9e4064b21a68ae3b83e0aef
title: Business Rule Grouping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_decision_table_group_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_group_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 607c099ef8b0ec188555f55d29d7c479927376a8b6ea49aca787a6282a972a8a
description: Group your business rules with a frequently used input field to reduce the number of rows to process. Grouping splits your business rules into multiple groups and evaluates only the required group.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Business Rule Grouping

Group your business rules with a frequently used input field to reduce the number of rows to process. Grouping splits your business rules into multiple groups and evaluates only the required group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

Group business rules to invoke a decision table that evaluates fewer than 10,000 rules up to 1.5 million times per hour. And a decision table that evaluates more than 10,000 rules up to 150,000 times per hour. We recommend that the input field that’s used to group business rules divides the data with fewer than 1,000 records in a single group.

For information on the limits for grouping business rules, see [Decision Table Capabilities and Limitations](https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_data_limits.htm&release=264.0.0&type=5 "Before you plan and create decision tables in Salesforce, make sure that you’re aware of the capabilities and limitations of decision tables.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_example.png)

Example A shoe company that has 30,000 business rules determines the discount percentage by shoe type and by the quantity purchased. The company specifies Maximum Quantity, Minimum Quantity, and Shoe Type as inputs and Discount as the output. The input field condition is All conditions are met (AND) and Shoe Type is the input field that groups the business rules. By grouping the business rules for discounts by shoe type, the company brings down the number of rules to query to 900.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_example.png)

Example An airline company data contains 30,000 business rules with input fields such as Source, Destination, Miles, and Class. Group the business rules with the Source field to limit records in each group to below 1,000. The decision table can now be invoked up to 150,000 times per hour.

#### See Also

- [Invoke a Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_run.htm&release=264.0.0&type=5 "After a decision table is activated, invoke the decision table in a flow to provide outcomes. You can invoke a decision table based either on a schedule or on your company's requirements.")
- [Add Dataset Links to a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link.htm&release=264.0.0&type=5 "A decision table determines outcomes based on field values from different source objects. In a dataset link, you can map the decision table’s input fields with fields of different standard or custom objects.")
- [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_create.htm&release=264.0.0&type=5 "Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or the custom metadata type for the decision table to read. Select one or more output fields that contain the values that are used to calculate outcomes.")