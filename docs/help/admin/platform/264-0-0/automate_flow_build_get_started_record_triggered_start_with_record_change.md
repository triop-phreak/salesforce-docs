---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 601daf9003df23ab53ff669f91e3ddd04cfb106903da364107bc8e035e6f470b
title: Start an Automation When a Record Is Created or Changed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_get_started_record_triggered_start_with_record_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_start_with_record_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f37c9b5e4fc97ee2a3570f2ea6b1388a859941de5b97a4ddf864a724b8a773e4
description: Record-triggered flows automatically run when someone creates, updates, or deletes a record in Salesforce. Think of them as helpful assistants that work behind the scenes to automate tasks, check data, and keep your records up to date—without you doing anything.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Start an Automation When a Record Is Created or Changed

Record-triggered flows automatically run when someone creates, updates, or deletes a record in Salesforce. Think of them as helpful assistants that work behind the scenes to automate tasks, check data, and keep your records up to date—without you doing anything.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d339791e57">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="" id="automate_flow_build_get_started_record_triggered_start_with_record_change__d5818e752">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339791e57 ">To open, edit, create, activate, or
            deactivate a flow using all flow types, elements, and features available in Flow
            Builder, including AI:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339791e57 ">Manage Flow</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

## Learn About Record-Triggered Flows Step by Step

Work through these topics in order. Each one builds on the last, taking you from the core concepts to hands-on practice building your first two flows.

 
| Step | What you learn |
| --- | --- |
| 1\. [Getting Started with Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_flows.htm&language=en_US) | Understand what record-triggered flows are, why they're useful, and what they can do. Learn the difference between the two types—before-save (Fast Field Updates) and after-save (Actions and Related Records)—so you can pick the right one for your automation. |
| 2\. [Decide Between Before-Save and After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_before_or_after_save.htm&language=en_US) | Use a detailed comparison table to choose between before-save and after-save. Key differences include when the record ID is available, which elements you can use, whether you can block a save with an error message, and how performance compares between the two types. |
| 3\. [How Entry Conditions Work in Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_working_with_conditions_record_triggered_flows.htm&language=en_US) | Control exactly when your flow runs by adding entry conditions to the Start element. Choose from All Conditions Are Met (AND), Any Condition Is Met (OR), Custom Condition Logic, or Formula Evaluates to True. Understand how each option behaves for new versus updated records, and set whether the flow runs every time conditions are met or only when a record transitions into meeting them. |
| 4\. [Working with the Triggering Record in Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_triggering_record.htm&language=en_US) | Access and use data from the record that started the flow. The `$Record` variable (labeled Triggering {Record}) gives you all the field values of the triggering record. See how to use it to read field values for decisions, update fields in before-save flows, create related records in after-save flows, and populate personalized email content. |
| 5\. [Create a Simple Before-Save Record-Triggered Flow That Updates a Record](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_example_update_record.htm&language=en_US) | Build your first before-save flow from scratch. This guided example creates a flow that automatically formats an opportunity name to match your company's naming convention whenever a sales rep creates an opportunity. You use a Formula resource to build the name from the triggering record's fields and an Assignment element to apply it—all before the record is saved. |
| 6\. [Create a Simple After-Save Record-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_example_create_record.htm&language=en_US) | Build your first after-save flow from scratch. This guided example creates a flow that automatically creates a follow-up task for the lead owner whenever a new lead with a phone number or email is created. You use entry conditions with OR logic, a Create Records element with manually set field values, and a Formula resource to calculate a due date three days out. |

## IN THIS SECTION

- **[Getting Started with Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_flows.htm&release=264.0.0&type=5)**  
    Record-triggered flows automatically run when someone creates, updates, or deletes a record in Salesforce. After they’re triggered, they perform actions such as updating records, creating records, and sending emails. There are two types of record-triggered flows. Learn how they differ so you can use the one that works best for your situation.
- **[Decide Between Before-Save and After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_before_or_after_save.htm&release=264.0.0&type=5)**  
    Record-triggered flows run when someone creates, updates, or deletes a record in Salesforce. Before-save flows run before Salesforce saves the record. After-save flows run after Salesforce saves the record. Use this guide to pick the right type for your automation.
- **[How Entry Conditions Work in Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_working_with_conditions_record_triggered_flows.htm&release=264.0.0&type=5)**  
    Entry conditions control when record-triggered flows run. Use AND, OR, custom logic, or formula-based conditions in the Start element to run your flow only when the relevant records change.
- **[Working with the Triggering Record in Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_triggering_record.htm&release=264.0.0&type=5)**  
    When a record triggers your flow to run, Salesforce automatically stores that record's information in the triggering record variable. This variable gives your flow instant access to all the field values from the record that triggered the flow. You can read the field values, check them, and change them.
- **[Create a Simple Before-Save Record-Triggered Flow That Updates a Record](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_example_update_record.htm&release=264.0.0&type=5)**  
    Learn how to build a before-save record-triggered flow that automatically updates an opportunity's name when it's created.
- **[Create a Simple After-Save Record-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_example_create_record.htm&release=264.0.0&type=5)**  
    Learn how to build an after-save record-triggered flow that automatically creates a record. This example creates a follow-up task whenever a user creates a lead record, ensuring your team never misses an important next step.
- **[Route Leads to the Rep Who Has Waited Longest for a Lead Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_route_leads_round_robin.htm&release=264.0.0&type=5)**  
    Assign each new lead to the rep in the lead's region who has waited longest for a lead. Create the fields that the flow uses, and then build the record-triggered flow.
- **[Create Asset Records for All Products in a Collection Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_create_assets_from_closed_deal.htm&release=264.0.0&type=5)**  
    Turn the products on an opportunity that's Closed Won into assets, by using a record-triggered flow with a transform element. No loop required.