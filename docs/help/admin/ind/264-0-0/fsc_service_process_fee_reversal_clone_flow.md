---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3386816ab366166c0027ccf1bd35deac9bb69c83508d4f6b764a9aefc468b77d
title: Clone and Activate the Fee Reversal Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_clone_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_clone_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac83dac8f2dee148c38a48a4265d65097d229be1df72c86a59d5a5f2a904d91
description: Use the Fee Reversal Salesforce Flow Orchestration to show your users step-by-step instructions to submit a fee reversal for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Fee Reversal Salesforce Flow

Use the Fee Reversal Salesforce Flow Orchestration to show your users step-by-step instructions to submit a fee reversal for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216146e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216146e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216146e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216146e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216146e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

Clone the Fee Orchestrate template and activate a new version in Salesforce. The orchestration provides a declarative process automation that contains a sequence of stages and steps. A stage contains interactive and background steps. Interactive steps have an assigned user and execute a designated screen flow. Background steps execute an autolaunched flow that’s executed by the system and requires no user interaction. The interactive and background steps are required to fulfill the request to reverse a fee.

The Fee Reversal Flow Orchestrator allows users to process a fee reversal request with input from the case owner or a manager:

- Review Fee Reversal: Allows a case owner or manager to review and override transaction details for the fee reversal request associated with the service catalog request ID passed into the flow. The case owner reviews the transaction details and reversal percentage for the fee reversal request. The case owner can either submit the reversal request for processing or escalate to their manager, for example, if the customer requests a higher reversal percentage. When escalated, manager can override the fee reversal percentage.
- Attempt Fee Reversal: Calls an asynchronous action to process a fee reversal request in the core banking system through an API call to MuleSoft.
- Confirm Fee Reversal: Closes the case passed into the flow when a previous call to the Industries Apex Asynchronous Request action is successful and displays a success or failure message to the flow user.

![Fee reversal orchestrate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_orchestrate.png)

1. In Setup, in the Quick Find box, enter Flow, and then click **Flow**.
2. Click **New Flow**.
3. Click **All + Templates** and select **Flow Orchestration**.
4. Select **Orchestrate Fee Reversal** and click **Create**.
    
    ![New flow orchestrate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_select_flow.png)
5. Click **Save**.
    1. Enter an Orchestration Label and Description.
    2. Enter the Orchestration API Name: fsc\_fee\_reversal\_flow.
    3. Click **Save**.
        
        ![Save fee reversal orchestrate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_rename_flow.png)
6. Assign a case owner.
    1. On the fsc\_fee\_reversal\_flow orchestration screen, under **Get Case Owner Input**, select **Review Transaction Details**.
    2. Under **Select Someone to Complete the Action**, for **Asignee Type**, select **User**, and for **User Resource**, select a user who has the necessary permissions to complete the flow.
        
        You can also assign the step to a queue whose members have the necessary permissions to complete the flow. For **Asignee Type**, select **Queue**, and for **Queue**, select an appropriate queue.
    3. Save your changes.
    4. Under **Get Manager Input**, select **Review Transaction Details** and assign a user or a queue who has the necessary permissions to complete the flow.
    5. Save your changes.
    6. Under **Reverse Fee**, select **Display Fee Reversal Result** and assign a user or a queue who has the necessary permissions to complete the flow.
    7. Save your changes.
7. Save and activate the Fee Reversal Flow Orchestration.

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)