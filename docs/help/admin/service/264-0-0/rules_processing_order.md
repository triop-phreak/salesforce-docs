---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aed73edfc20abbdff5495605f3297a283bdd97503c8bef9068663457372111d
title: When Do Rules Execute?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/rules_processing_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.rules_processing_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cc54b4569a869c8a5f5e56788717f4e0b069263dac5f73488514216cb2ae956
description: Salesforce processes rules in a certain order.
products:
  - Service Cloud
release: "264"
---
# When Do Rules Execute?

Salesforce processes rules in a certain order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Validation rules
2. Assignment rules
3. Auto-response rules
4. Workflow rules (with immediate actions)
5. Escalation rules

#### See Also

- [Set Up Escalation Rules](https://help.salesforce.com/s/articleView?id=service.rules_escalation_create.htm&release=264.0.0&type=5 "Escalation rules automatically escalate cases when the case meets the criteria defined in the rule entry. You can create rule entries, which define criteria for escalating a case, and escalation actions, which define what happens when a case escalates.")