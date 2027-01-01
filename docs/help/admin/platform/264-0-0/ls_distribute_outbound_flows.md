---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61e2a6de6ef331e3db54cea05c2b8078eae52268587a5cc6c1de3db294cc14d1
title: Set Up Outbound Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_distribute_outbound_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_distribute_outbound_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7ba66ee2fbe3b805b11ef5bcde08e7bb03ad3981d4b78bb64dd2c57298729ea
description: Salesforce Scheduler provides standard flow templates to let your internal users (employees) quickly schedule appointments with customers. Users can easily search for and select the right person, topic, location, and date and time of the appointment. You can either use the provided standard flow templates or create flows based on those templates and customize them to suit your business needs.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Outbound Scheduling

Salesforce Scheduler provides standard flow templates to let your internal users (employees) quickly schedule appointments with customers. Users can easily search for and select the right person, topic, location, and date and time of the appointment. You can either use the provided standard flow templates or create flows based on those templates and customize them to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Salesforce Scheduler provides these standard flow templates for internal users.

 
| Flow | Purpose |
| --- | --- |
| Outbound New Appointment | Walks an employee through scheduling an appointment with a customer. |
| Outbound Modify Appointment | Walks an employee through modifying a scheduled appointment. |

To give users access to the standard Outbound New Appointment flow, add the provided Schedule Appointment action to lead, account, person account, case, and opportunity page layouts. To give users access to the standard Outbound Modify Appointment flow, add the provided Modify Service Appointment action to the service appointment page layout. To give users access to your customized versions of the two outbound flows, create custom actions and add them to the page layouts for relevant objects.

Alternatively, you can embed a flow into a record page. Users can schedule or modify appointments without launching the flow in a separate window over the record page, which blocks their access to details on the page.

- **[Set Up the Outbound New Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_schedule_action.htm&release=264.0.0&type=5)**  
    To give your users access to the provided Outbound New Appointment flow, add the Schedule Appointment action to lead, account, person account, and opportunity page layouts.
- **[Set Up the Outbound Modify Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_modify_action.htm&release=264.0.0&type=5)**  
    To give your users access to the Outbound Modify Appointment flow, add the Modify Service Appointment action to the service appointment page layout.
- **[Set Up a Custom Outbound Flow (Optional)](https://help.salesforce.com/s/articleView?id=platform.ls_create_custom_action.htm&release=264.0.0&type=5)**  
    To give your users access to a customized version of the Outbound New Appointment flow or Outbound Modify Appointment standard flow template, create an action and add it to the relevant page layout.
- **[Embed Outbound Flows Into Record Pages (Optional)](https://help.salesforce.com/s/articleView?id=platform.ls_add_flow_to_record_page.htm&release=264.0.0&type=5)**  
    When you embed a flow into a record page, users can schedule or modify appointments directly from the page. They don’t have to use the quick action, which launches the flow in a separate window and blocks users’ access to details on the page.
- **[Assign Permissions to Schedule Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_admin_config_ls_users.htm&release=264.0.0&type=5)**  
    Assign users the appropriate user permissions and object access to schedule appointments using the Salesforce Scheduler flows.

#### See Also

- [Embed Outbound Flows Into Record Pages (Optional)](https://help.salesforce.com/s/articleView?id=platform.ls_add_flow_to_record_page.htm&release=264.0.0&type=5 "When you embed a flow into a record page, users can schedule or modify appointments directly from the page. They don’t have to use the quick action, which launches the flow in a separate window and blocks users’ access to details on the page.")