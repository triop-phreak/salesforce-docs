---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a1c222cd615cbaa802ec6a5282131b3d76be16b03487160b229029216387248
title: How Many Times Can I Invoke Decision Tables?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/reference_decision_table_invoke_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_invoke_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e3db0a12188905091ae6e7c676a3c9604f3a34a7d99e9ee48de9c7f40e89775
description: You can invoke decision tables up to a maximum of 430,000 times per hour. In addition, you can invoke decision tables that evaluate fewer than 10,000 business rules up to a maximum of 400,000 times per hour. And you can invoke decision tables that evaluate more than 10,000 business rules up to a maximum of 30,000 times per hour. The limits are cumulative for all decision tables in your Salesforce org, and not for each decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Many Times Can I Invoke Decision Tables?

You can invoke decision tables up to a maximum of 430,000 times per hour. In addition, you can invoke decision tables that evaluate fewer than 10,000 business rules up to a maximum of 400,000 times per hour. And you can invoke decision tables that evaluate more than 10,000 business rules up to a maximum of 30,000 times per hour. The limits are cumulative for all decision tables in your Salesforce org, and not for each decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_example.png)

Example An org contains two decision tables, both of which evaluate fewer than 10,000 business rules. In an hour, one decision table is invoked 265,000 times and the other one is invoked 135,000 times. Another org has four decision tables, two of which evaluate 10,000 business rules and the other two evaluate more than 10,000 business rules. Here's how many times each decision table is invoked per hour.

  
| Name | Number of Rules | Invocations Per hour |
| --- | --- | --- |
| Decision Table 1 | 5,000 | 257,000 |
| Decision Table 2 | 9,000 | 143,000 |
| Decision Table A | 11,0000 | 7,000 |
| Decision Table B | 17,0000 | 23,000 |