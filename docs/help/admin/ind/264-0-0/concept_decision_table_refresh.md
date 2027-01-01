---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f82233abbdac41a1100c0e8245205efbaab6c2b4053fc91855d6fb20a487702c
title: Refresh a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_decision_table_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 731f4cc6f85efdb0e53c9e47fc3fa0147999d0457fe6d462fa513be3bc6edc7e
description: To meet evolving business requirements, you add, update, or remove business rules that the decision table reads. If you update the object or the custom metadata type that contain the rules, refresh the decision table to ensure that the outcomes are based on the latest rules.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Refresh a Decision Table

To meet evolving business requirements, you add, update, or remove business rules that the decision table reads. If you update the object or the custom metadata type that contain the rules, refresh the decision table to ensure that the outcomes are based on the latest rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

Open the decision table and click **Refresh**. You can also refresh a decision table by using the Refresh Decision Table action in Flows.

It takes several minutes for a decision table to refresh. The Last Refresh Date indicates when the decision table was most recently refreshed.

- **[Refresh Decision Tables in Flows](https://help.salesforce.com/s/articleView?id=ind.task_refresh_decision_table_flow.htm&release=264.0.0&type=5)**  
    You can use a Flow action to refresh a decision table asynchronously based on a schedule or when required. You can also use a flow to update multiple decision tables.