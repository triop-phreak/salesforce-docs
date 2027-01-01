---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c78ca22155882a8ee43cba932ef3534deaf2d5f8b6ec8b3a5509323c1b9c69ce
title: Activate a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_decision_table_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7f3a58e1f49b9e5da7e6410a268601e5fa98b2896d70eabf0ab4aaf8a063037
description: Only active decision tables can be run in a flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Activate a Decision Table

Only active decision tables can be run in a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

After you define your decision table, activate it, which can take several minutes. The Last Activated Date indicates when the decision table was most recently activated. If you don't want to use a decision table, you can deactivate it.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_important.png)

Important If a decision table uses business rules from an object or a custom metadata type that contains more than 100,000 rows, the Decision Table can't be activated.

You can only invoke active decision tables in Flows.