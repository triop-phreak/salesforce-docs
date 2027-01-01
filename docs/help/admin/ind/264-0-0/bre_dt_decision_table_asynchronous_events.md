---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b264076bb7e5a7514eb6346fae7c9eda10570f447c5ab10a0eab119d54aed2f1
title: Decision Table Asynchronous Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_dt_decision_table_asynchronous_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_dt_decision_table_asynchronous_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26b8ba0ac9b5f531674661bf207447edeb9b90fe5acea76d82b2438f8f70845a
description: Trigger actions when decision table operations like Activation, Refresh, or CSV uploads complete asynchronously.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decision Table Asynchronous Events

Trigger actions when decision table operations like Activation, Refresh, or CSV uploads complete asynchronously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Decision table actions such as activation, refresh, CSV upload, and CSV download trigger events once they are completed in **DecisionTableActionEvent**. You can trigger actions either by using a platform-event triggered flow or by Apex triggers.

Here are the status values for each decision table action event.

 
| Action | Status Values |
| --- | --- |
| Activation | Completed, Failed |
| Refresh | Completed, Failed |
| CSV Upload | Completed, CompletedWithErrors, Failed |
| CSV Download | Completed, Failed |

- **[Consume Decision Table Asynchronous Events with Flows](https://help.salesforce.com/s/articleView?id=ind.bre_consume_decision_table_asynchronous_events_using_flows.htm&release=264.0.0&type=5)**  
    Trigger actions by using flows when decision table operations complete asynchronously.
- **[Consume Decision Tables Asynchronous Events with Apex Code](https://help.salesforce.com/s/articleView?id=ind.bre_consume_decision_tables_asynchronous_events_using_apex_code.htm&release=264.0.0&type=5)**  
    Trigger actions by using Apex code when decision table operations complete asynchronously.