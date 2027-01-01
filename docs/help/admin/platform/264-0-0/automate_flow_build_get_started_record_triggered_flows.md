---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5336f9fdee70f40355d44c88733d6aa36d87d8d01140297359f7593760c65722
title: Getting Started with Record-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_get_started_record_triggered_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbd1a4609fe98cdc9348160241c3e34deb017f2f62550aec5155387780b06a39
description: Record-triggered flows automatically run when someone creates, updates, or deletes a record in Salesforce. After they’re triggered, they perform actions such as updating records, creating records, and sending emails. There are two types of record-triggered flows. Learn how they differ so you can use the one that works best for your situation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Getting Started with Record-Triggered Flows

Record-triggered flows automatically run when someone creates, updates, or deletes a record in Salesforce. After they’re triggered, they perform actions such as updating records, creating records, and sending emails. There are two types of record-triggered flows. Learn how they differ so you can use the one that works best for your situation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d356637e57">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="" id="automate_flow_build_get_started_record_triggered_flows__d5947e752">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d356637e57 ">To open, edit, create, activate, or
            deactivate a flow using all flow types, elements, and features available in Flow
            Builder, including AI:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d356637e57 ">Manage Flow</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

## What Are Record-Triggered Flows?

Record-triggered flows are different from other types of flows. Screen flows require someone to click through screens, and scheduled flows run at specific times (like every day at midnight). Record-triggered flows run automatically in the background whenever someone creates, updates, or deletes a specific type of record.

After you activate a record-triggered flow, it runs every time—whether through the Salesforce interface, a spreadsheet import, or an API integration.

## Why Use Record-Triggered Flows?

Imagine you're managing opportunities. Every time someone closes a major deal, you create a follow-up task, send an email to the sales manager, and update a discount field. That's lots of manual work, and it's easy to forget a step.

With record-triggered flows, you set up the automation one time, and it runs automatically every time. No more forgetting important steps, no more manual data entry, and no more inconsistent processes. The flow watches your records 24/7 and acts whenever a record meets your conditions.

Think of record-triggered flows as tireless assistants that never sleep, never forget, and always follow your rules exactly. They're perfect for:

- Enforcing data quality and business rules consistently across your org.
- Eliminating repetitive manual tasks that waste time.
- Ensuring important follow-up actions never get missed.
- Keeping related records in sync automatically.
- Standardizing processes so everyone follows the same steps.
- Responding instantly to changes without human intervention.

## What Can Record-Triggered Flows Do?

Record-triggered flows are incredibly versatile. Here are a few examples of what you can automate:

- Update fields on a record before it's saved, such as calculating a discount or setting a status.
- After you save a record, create a related record, such as a task or case.
- Send email notifications when important changes happen, such as alerting a manager about a high-value opportunity.
- Prevent bad data from being saved by validating records and showing error messages.
- Generate confirmation codes, reference numbers, or other auto-calculated values.

## The Two Types of Record-Triggered Flows

Record-triggered flows come in two flavors, and understanding the difference helps you choose the right one for your needs:

  
| Flow Type | When It Runs | When to Use |
| --- | --- | --- |
| Before-Save Flows (Fast Field Updates) | Right when someone clicks Save, before Salesforce writes the record to the database. | When you want to update fields, validate data, or prevent duplicates on the triggering record. Up to 10 times faster than after-save flows because they skip an extra save operation. |
| After-Save Flows (Actions and Related Records) | After Salesforce saves the record to the database and assigns it a record ID. | When you want to create records, send emails, or connect to external systems—anything beyond updating or checking the triggering record. |

Learn more in [Choose Between Before-Save and After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_before_or_after_save.htm&release=264.0.0&type=5 "Record-triggered flows run when someone creates, updates, or deletes a record in Salesforce. Before-save flows run before Salesforce saves the record. After-save flows run after Salesforce saves the record. Use this guide to pick the right type for your automation.")

## Determining When the Flow Triggers

Deciding when you want your record-triggered flow to start running begins with the business outcome you want. Consider what changes to which object starts the automation. For example, when you qualify a lead, mark an opportunity Closed Won, or escalate a case. That tells you the object, whether you care about create, update, or delete, and which field or state change matters.

Use the Start element to set the trigger (when a user creates, updates, or deletes a record). Then, add entry conditions so the flow runs only when the record matches those criteria. Conditions keep the flow from running on every change and help you stay within limits while targeting the right records.

Learn more in [How Entry Conditions Work in Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_working_with_conditions_record_triggered_flows.htm&release=264.0.0&type=5 "Entry conditions control when record-triggered flows run. Use AND, OR, custom logic, or formula-based conditions in the Start element to run your flow only when the relevant records change.").

## How to Work with the Triggering Record

In record-triggered flows, the triggering record is the record whose creation, update, or deletion starts the flow. You work with this record throughout the flow by using the Triggering {Record} ($Record) resource, which is available in every element in the flow. This variable's API name is $Record, and the label is Triggering {Record}, where {Record} is the object of the record. For example, Triggering Contact.

$Record reflects the saved version of the record. It's a record variable and gives you the current field values of the triggering record right before the flow runs. Use $Record to perform actions later in the flow. For example, create a related opportunity for a Triggering Account, or send an email to the Triggering Contact.

Learn more in [Using the Triggering Record in Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_triggering_record.htm&release=264.0.0&type=5 "When a record triggers your flow to run, Salesforce automatically stores that record's information in the triggering record variable. This variable gives your flow instant access to all the field values from the record that triggered the flow. You can read the field values, check them, and change them.").

## Tips for Success

Here are a few tips to help you succeed with record-triggered flows:

- Start simple. Build a basic flow that does one thing well, then add complexity as you get more comfortable.
- Always test in a sandbox before activating flows in production. You can experiment without affecting real data.
- Use clear, descriptive labels and descriptions for your flows and elements. It makes it easier for you or someone else to update the flow in the future.
- Add entry conditions to your triggers so flows run only when necessary. This improves performance and prevents unnecessary flow runs.