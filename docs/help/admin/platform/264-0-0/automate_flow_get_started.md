---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af4830acfee28f1a75a93089b27833926488f46711a13df3e11b360034b82bbb
title: Get Started with Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 997975aefab286b2d234fd58e3cb9b79468108ae713aa4bdb4a095101a488f18
description: Plan your automation carefully to ensure a successful solution. Whether building traditional flows or using AI agents, define clear goals and specific instructions before you start. Identify business challenges and their root causes to determine which automation approach best solves your process issues.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Started with Flows

Plan your automation carefully to ensure a successful solution. Whether building traditional flows or using AI agents, define clear goals and specific instructions before you start. Identify business challenges and their root causes to determine which automation approach best solves your process issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d46182e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

To help organize your thoughts and learn specific instructions that you can use to identify whether an automation can solve your challenge, and then translate it into a flow, follow these steps.

For curated learning guidance, see [Get Started With Flow Builder Learning Map](https://help.salesforce.com/s/articleView?id=platform.flow_get_started_learning_map.htm&release=264.0.0&type=5 "Whether you’re new to automation or a seasoned expert, when you’re building an automation project, you have a business problem to solve. And after you solve it, measure success and maintain the solution. If you’re looking to create automations in your Salesforce org, this learning map focused on Salesforce Flow products helps you get started with information, resources, and product and feature content.") For end-to-end Flow Builder solutions to common business processes, see [Flow Builder Examples Library](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_examples_library.htm&release=264.0.0&type=5 "Browse Flow Builder examples organized by common jobs to be done. Each example includes a link to the full topic and a short description. Some examples appear in more than one category, but are only listed once per category.")

## Identify Your Business Challenge

Determine the problem that you’re trying to solve with automation. Start by considering these questions.

- Do employees:
    - Get frustrated or blocked in your business processes?
    - Forget or lack time to complete important tasks?
    - Spend too much time on data entry and not enough time with your customers?
- Do you have incorrect data in your Salesforce org that’s causing problems?
- Have you lost track of what stage your customers are in?
- Do you have data in legacy systems or desktop applications that don't have APIs?
- Do your employees manually transfer data between external applications and Salesforce?
- Are there web-based processes that require manual data entry or form completion?
- Do you have important data trapped in documents (PDFs, images, forms) that requires manual extraction?

## Find Your Solution with Flow Builder

After you determine that you can solve your challenge with automation, it’s time to see if you can find a solution with Flow Builder. Review these tasks that a flow can perform to see if one can help solve your business challenge.

Flows can automate these tasks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="What Flow Can Automate">
        <caption>What Flow Can Automate</caption>
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46182e179">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46182e182">For example, you want to:</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Work with records.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">
              <ul>
                <li>Create an account.</li>

                <li>Change a contact’s address.</li>

                <li>Delete a user’s permission.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Communicate with, collect input from, or notify.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">
              <ul>
                <li>Send an introductory email to a lead.</li>

                <li>Let new customers add themselves to your contacts by using an online
                  form.</li>

                <li>Create an account, a contact, and a case with one simple form placed directly
                  on support reps’ home pages.</li>

                <li>Notify managers when significant opportunities are won.</li>

                <li>Send a customer satisfaction survey after an opportunity is closed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Submit a record for approval.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Require that managers approve discounts.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Run another flow in the context of the current flow.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Run another flow that creates a contact within your account-creation
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Access external systems and data with or without an API.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Connect to external systems with no-code connectivity and then take action
              based on external system data changes. For example, trigger an automation in
              Salesforce when a Jira record changes. Or, update an external system like NetSuite
              directly from Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Call a custom invocable action.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Execute a custom Apex method that uses the InvocableMethod annotation. You
              decide what the action does.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Send outbound messages.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Initiate the reimbursement process for an approved expense report by sending a
              message to an external HR system.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Connect to legacy systems without APIs.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Extract customer data from a desktop application and create Salesforce
              records.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e179 ">Extract data from documents.</td>

            <td data-label="For example, you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d46182e182 ">Automatically extract information from PDFs, images, and forms to create or
              update records.</td>

          </tr>
        </tbody>
      </table>

## Design the Solution

If your business challenge can be solved with a flow, it’s time to pinpoint a solution. Identify the tasks in your Salesforce org that correspond to your business challenge. Learn more in [Plan for Success with Flow Builder Best Practices](https://help.salesforce.com/s/articleView?id=platform.flow_prep_bestpractices.htm&release=264.0.0&type=5 "Before you build and distribute flows, plan your approach. To minimize errors and rework, follow these Flow Builder guidelines.").

- If people forget to complete a task, would a reminder help?
- If your employees are too busy to keep up with updating and creating records, are there other records that contain that information? Can you find a way to make it easier to quickly update or create a record? For example, add a screen flow to a record page to collect the minimum information needed to create a record?
- If you have too much data entry and too many errors, can you use an online form to collect information? If people enter in their own information, it’s more likely to be correct. Also, you can design your form to add guardrails on how people enter information.
- If you’re losing track of what stage your customers are in, would it help to send reminders or update fields on the customer record when something happens?
- Do you need to connect to external systems?

## Decide Which Automation Features to Use

To connect to external systems, consider these options in this order:

1. Use an available third-party connector. Learn more in [MuleSoft for Flow: Integration Connectors](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration connectors in your flows for no-code connectivity to external systems. Each external system that connects to Flow Builder behaves in different ways depending on how the external system stores the information that you want to retrieve and manipulate. Review each connector's reference page to understand which triggers and actions are available.")
2. To communicate with systems that don’t have a prebuilt connector but do have an API, build your connection in Setup and create an HTTP callout. Or for a simple connection using an HTTP protocol, use the HTTP Callout action. Learn more at [Connecting to an API Without a Connector Using HTTP Callout](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout.htm&release=264.0.0&type=5 "Use HTTP Callout to connect flows to external APIs without coding, eliminating the need for developers or middleware tools. Flow Builder automatically generates external service registrations and Apex classes when you configure the action. Use the API response data as input in Salesforce.")
3. For systems without an API, use MuleSoft RPA to interact with desktop or web applications via the graphical user interface. Learn more at [Use Existing MuleSoft RPA Processes with Flows](https://help.salesforce.com/s/articleView?id=platform.flow_build_use_flows_with_mulesoft_rpa.htm&release=264.0.0&type=5 "Register your existing MuleSoft RPA processes built in Anypoint Platform as external services to use in flows.")

## Decide When the Flow Runs

Now that you know your challenges and their solutions, it’s time to think like a robot. Automations must be told when to start running. This is called a trigger. Each type of automation is triggered in a different way. For example, a record-triggered flow can start when a record is created, updated, or deleted. Think of what step in your business process has the challenge that you identified. Frequently, that’s when to start an automation.

- If people forget to complete a task or don’t have time, what happens right before they’re supposed to complete the task? For example, if you want them to update a record after a meeting, the trigger is the end of the meeting.
- If you’re using an online form, the trigger is when the form is submitted.
- If you're creating a record by using fields from an existing record, the trigger can be when the existing record is updated.

Trigger a Flow After Something Happens   
| If you want something to happen: | Use The Trigger: | Using this flow type: |
| --- | --- | --- |
| When a new case is created. | When a record is created. | Record-Triggered |
| When a lead’s status field is changed. | When a record is updated. | Record-Triggered |
| When a record is created or updated. | When an account is created or the account priority field is changed. | Record-Triggered |
| When a record is deleted. | When a contact is deleted. | Record-Triggered |
| A week after a quote is created. | After a certain amount of time. | Record-Triggered. Note: Add a scheduled path |
| Every Saturday at midnight. | At a specified time and frequency. | Schedule-Triggered |
| When a customer enters contact information into a flow screen and clicks the Next button. | When a user clicks a button on a form. | Screen |
| When an employee clicks the Request PTO button on their employee record, which opens a form to complete. | When a user clicks a quick action button. | Screen |
| When a user clicks the Complete Sale button after closing an opportunity, and you want to start background automations, such as updating records and emailing stakeholders. | When a user clicks a custom button or link. | Autolaunched |
| When a flow executes another flow within the same running instance to reduce repetition within the main flow. | When called by another flow. | Autolaunched or Screen |
| When an Apex class is triggered by a change to an opportunity’s stage, which triggers an autolaunched flow. | When called by Apex code. | Autolaunched |
| When an integrated printer is out of ink, and it publishes a platform event message. | When a platform event message is received. | Platform Event–Triggered |
| When a contact record is updated in NetSuite, and then the associated contact record in the connected Salesforce org is updated. | When a change in the external system is found by a scheduled poll of the flow. | External System Change-Triggered |
| When a file is attached to an Account record. | When an automation event such as a form submission is received. | Automation Event-Triggered Flow |

## Identify the Actions for the Flow to Complete

After determining when you want your flow to start, the next step is to tell the flow what to do after it’s triggered. To determine what specific actions you need your flow to take, use the solution that you identified.

- If people forget to do something, create a task record to remind them.
- If people don’t have time to complete tasks, update or create the records automatically by using field values from another record.
- If you have too much data entry or mistakes, have your customers fill out an online form with their own information.
- If you’re losing track of customers, create a task record for the record owner to follow up. Alternatively, create a high-priority case record after a certain amount of time.

## Flow Example: Send an Email

- Challenge: Our sales reps forget to email new customers to welcome them.
- Solution: Send emails to new contacts automatically.
- Trigger: After a contact is created.
- Action: Send a welcome email to the new contact.

For instructions on how to build this flow, see [Flow Example: Send an Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_from_a_flow.htm&release=264.0.0&type=5 "This example uses the Send Email action to send an email to a new contact. Your sales reps might forget to email new customers to welcome them, so you want to email the new contacts automatically with a flow.").

Watch a Salesforce engineer show you how to build this flow in this [video](https://salesforce.vidyard.com/watch/Rj2BxhHF1NdntSmsYisACc).

## Flow Example: Create a Record from Collected Information

- Challenge: On customer calls, agents scramble to capture customer interest in new products. They often use sticky notes, which are hard to read or get lost.
- Solution: Use an online form embedded on the case record page to quickly capture basic information and create a new opportunity. The agent can confirm the information with the customer before ending the call.
- Trigger: When the agent submits the online form.
- Action: Use an online form to gather information, and then create an opportunity record when the agent submits the form.

For instructions on how to build this flow, see [Flow Example: Use an Online Form to Create a Record](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_use_online_form_create_record.htm&release=264.0.0&type=5 "Create a screen flow that collects information about a new opportunity and then automatically creates an opportunity record. For example, on customer calls, your reps scramble to capture notes about customer interest in new products. They often use sticky notes, which are hard to read or get lost. Create an online form embedded on the case record page so they can quickly capture and confirm basic information. When they submit the form, the screen flow creates a new opportunity on the Account record that’s related to the case.").

Watch a Salesforce engineer show you how to build this flow in this [video](https://salesforce.vidyard.com/watch/dUgcNyEnFyw9ZkgcXmzj3n).

## Flow Example: Schedule Emails and Record Updates

- Challenge: We can’t keep track of our customers’ memberships. Customers aren’t notified before their memberships expire, and we lose out on renewals.
- Solution: Remind customers to renew their membership starting a month before it expires.
- Trigger: Check membership records each day to see if any are about to expire.
- Action: Email the customer when their membership is about to expire. Update the membership stage to pending so that you know which memberships are pending renewal.

For instructions on how to build this flow, see [Flow Example: Update Records and Send a Reminder on a Schedule](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_update_records_send_reminders.htm&release=264.0.0&type=5 "This example creates schedule-triggered flows that automatically update records and send notifications to contacts based on your business schedule. Use flows to replace manual processes, such as spreadsheet tracking, with automated workflows that check record status, send timely reminders, and update data when conditions are met. This method maintains data accuracy and timely customer communication while reducing manual work.").

Watch a Salesforce engineer show you how to build this flow in this [video](https://salesforce.vidyard.com/watch/uW26kQ4wFVZAvmLCgFAE95).

## Flow Example: Automate Salesforce Record Creation from External Systems

- Challenge: Our sales reps currently create records in NetSuite, an external system, leading to a manual and often delayed process for integrating this new data into Salesforce.
- Solution: Implement an External System-Change Triggered Flow that automatically creates a corresponding record in Salesforce whenever a new record is created in the external system.
- Trigger: A new Contact record is created in NetSuite.
- Action: A new Lead record is automatically created in Salesforce, populated with relevant information from the NetSuite Contact.

For instructions on how to build this flow, see [Create Salesforce Records After an External System Change Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_esct_example_create_as_trigger.htm&release=264.0.0&type=5 "This example creates a flow that listens for new records in an external system (like NetSuite) and automatically creates corresponding records in Salesforce.").

For an overview of how to set up MuleSoft for Flow: Integration and to create automated connections between systems, refer to [Get Started with MuleSoft for Flow: Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_mfi.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration to create automated connections between systems, so you can keep data up-to-date, reduce manual work, and respond faster to business events.").

## Flow Example: Automate External System Record Creation from Salesforce

- Challenge: Our fulfillment center uses NetSuite, an external system, to process sales orders, while our sales team tracks them in Salesforce. The manual entry of sales orders into NetSuite from Salesforce leads to discrepancies, missing orders, and incomplete data.
- Solution: Implement a Salesforce Flow with an external action that automatically creates a new Sales Order in NetSuite whenever a new customer order is created in Salesforce.
- Trigger: A new customer order is created in Salesforce.
- Action: A new Sales Order record is automatically created in NetSuite, populated with relevant information from the Salesforce Order, ensuring the fulfillment center receives accurate and timely data to complete the order.

For instructions on how to build this flow, see [Use Records to Trigger Actions in External Systems Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_esct_example_create_as_action.htm&release=264.0.0&type=5 "This example creates a flow that uses a third-party connector to take action in an external system, such as creating a sales order in NetSuite after an order is created or updated in Salesforce.")

## Flow Example: Extract Data from Legacy Systems

- Challenge: Customer data exists in a legacy desktop application without API access. Employees manually copy and paste information into Salesforce, which is time-consuming and error-prone.
- Solution: Use MuleSoft RPA to extract data from the legacy application, and then create Salesforce records from your flow.
- Trigger: When a user initiates the data extraction process by clicking a button on a record page.
- Action: Call a MuleSoft RPA process that opens the legacy application, navigates to the customer data, extracts the information, and then creates the corresponding Salesforce records from within your flow.

## Flow Example: Extract Data from Documents

- Challenge: Employees manually enter data from hundreds of invoices and forms into Salesforce, which is time-consuming and error-prone.
- Solution: Use MuleSoft for Flow: IDP to automatically extract data from documents and create records.
- Trigger: When a document is uploaded to a specific location or when a record is created.
- Action: Create a document processing configuration and use the Extract Data from Documents action to extract relevant information and create or update records.

## Complementary Automation Tools

Do you have a more complex business challenge? Consider these additional automation tools.

  
| If you want to: | For example: | Using this tool: |
| --- | --- | --- |
| Approve records through multiple levels in your organization. | Two levels of management to review and approve employee PTO request records. | Flow Approval Processes |
| Suggest offers and actions to users that are tailored to meet your unique business criteria. | To prompt agents to offer service contracts to customers who don’t have them. | Einstein Next Best Action |
| Coordinate multiple flows, and assign them to multiple teams or individuals. | An automated hiring process that involves HR, Finance, and the hiring team. | Flow Orchestration |
| Perform an operation for more records than scheduled-triggered flows allow. | To update all your 600,000 contacts at once. | Batch Apex |
| Perform CPU-intensive operations. | To calculate a highly complex discount rate. | Apex |

## In This Section

- **[Get Started With Flow Builder Learning Map](https://help.salesforce.com/s/articleView?id=platform.flow_get_started_learning_map.htm&release=264.0.0&type=5)**  
    Whether you’re new to automation or a seasoned expert, when you’re building an automation project, you have a business problem to solve. And after you solve it, measure success and maintain the solution. If you’re looking to create automations in your Salesforce org, this learning map focused on Salesforce Flow products helps you get started with information, resources, and product and feature content.
- **[Flow Builder Examples Library](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_examples_library.htm&release=264.0.0&type=5)**  
    Browse Flow Builder examples organized by common jobs to be done. Each example includes a link to the full topic and a short description. Some examples appear in more than one category, but are only listed once per category.
- **[Plan for Success with Flow Builder Best Practices](https://help.salesforce.com/s/articleView?id=platform.flow_prep_bestpractices.htm&release=264.0.0&type=5)**  
    Before you build and distribute flows, plan your approach. To minimize errors and rework, follow these Flow Builder guidelines.
- **[Jump Start Your Org with Flow Projects](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_jump_start_with_projects.htm&release=264.0.0&type=5)**  
    Create custom data models and build flows that work together to streamline complex business processes and optionally adapt the project for your business need.

#### See Also

- [Per-Transaction Flow Limits](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit_transaction.htm&release=264.0.0&type=5 "Salesforce strictly enforces limits to ensure that any runaway flows don't monopolize shared resources in the multitenant environment. Per-transaction limits, which Apex enforces, govern flows. If an element causes the transaction to exceed governor limits, the system rolls back the entire transaction. The transaction rolls back even if the element has a defined fault connector path.")
- [_Salesforce Architects_ : Record-Triggered Automation](https://admin.salesforce.com/blog/2022/automate-this-migrate-workflow-rules-and-processes-to-flow)