---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe64507a1f52a14a9225bb7b64f3a73789eaf9bb8eb3e4622255058a80594d7b
title: Clone and Activate the Address Update Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_clone_activate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_clone_activate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910bc95a74b792b694d6bd85560cdf9eae69e6d04595b29c240f53b97fa90391
description: Use the Address Update Salesforce Flow Orchestration to show your users step-by-step instructions to submit an address update for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Address Update Salesforce Flow

Use the Address Update Salesforce Flow Orchestration to show your users step-by-step instructions to submit an address update for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151985e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151985e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151985e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>Decision Matrix, Decision Matrix Columns, Decision Matrix Rows,
                Decision Matrix Versions, Expression Set, Expression Set Object Aliases,
                Expression Set Step Relationships, Expression Set Versions objects Read, Create,
                Edit, Delete, View All Records</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension
                OR FSC Service</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151985e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151985e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, and Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects: Read, Create, Edit, Delete</p>
              <p>Decision Matrix,
                Decision Matrix Columns, Decision Matrix Rows, Decision Matrix Versions,
                Expression Set, Expression Set Object Aliases, Expression Set Step Relationships,
                Expression Set Versions objects: Read, View All Records</p>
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

Clone the Process Address Update orchestrate template and activate a new version in Salesforce. The orchestration provides a declarative process automation that contains a sequence of stages and steps. A stage contains interactive and background steps. Interactive steps have an assigned user and execute a designated screen flow. Background steps execute an auto-launched flow that’s executed by the system and requires no user interaction. The interactive and background steps are required to fulfill the request for Address Update that is submitted.

The Process Address Update orchestrate allows a user working on a case to review an address update request, submit the change, and either update the case record or notify the case owner that the update failed. The orchestration contains these three business stages:

- Review Address Update: A work item is assigned to a user. They verify the documents submitted by the customers and check the data entered in the request and approve the request.
- Update Address: When the work item is completed by the user, the invoke address update API calls an asynchronous Apex action to update the data in the core banking system. A background flow integrates with the core banking system to update the address of the selected customer and selected financial accounts.
- Update Case Status or Display Error: Updates the case status to closed if the API response is successful. If the API fails, an error message shows to the user and a work item is assigned to the user to update the client’s address manually.

![Address Update Salesforce flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_sf_flow.png)

You can customize and add the Review Address Update Salesforce Flow Orchestration to the address update service process.

1. In Setup, in the Quick Find box, enter Flow, and then click **Flow**.
2. Click **New Flow**.
3. Click **All + Templates** and select **Flow Orchestration**.
4. Select **Process Address Update** orchestrate and click **Create**.
    
    ![Address update orchestrate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_select_orchestration.png)
5. Click **Save**.
    1. Enter an Orchestration Label and Description.
    2. Enter the Orchestration API Name: fsc\_address\_update\_flow.
    3. Click **Save**.
        
        ![Save the orchestration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_flow_name.png)
6. Assign a case owner.
    1. On the fsc\_address\_update\_flow orchestration screen, under **Process Address Update**, select **Verify the Updated Address with the documents uploaded**.
    2. Under **Select Someone to Complete the Action**, for **Asignee Type**, select **User**, and for **User Resource**, select a user who has the necessary permissions to complete the flow.
        
        You can also assign the step to a queue whose members have the necessary permissions to complete the flow. For **Asignee Type**, select **Queue**, and for **Queue**, select an appropriate queue.
    3. Save your changes.
    4. Under **Post-Update Actions**, select **Update Case Status or Display Error** and assign a user or a queue who has the necessary permissions to complete the flow.
    5. Save your changes.
7. On the fsc\_address\_update\_flow orchestration screen, select **Attempt Address Update**. Then click **Open Flow in Flow Builder**.
    
    ![Address update flow update](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_invoke_flow.png)
    
    1. In the Toolbox, click the Manager tab.
    2. In the Variables section, click **IntegrationDefinition**.
    3. Update the default value to match the Integration Definition Developer name from Create an Integration Definition.
        
        ![Edit variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_integration_definition_flow.png)
    4. Click **Done**.
    5. Click **Save As** and enter a unique name Flow Label and Flow API Label.
    6. Click **Activate**.
8. On the fsc\_address\_update\_flow orchestration screen, refresh the page.
9. On the fsc\_address\_update\_flow orchestration screen from step 7, clone the Update Case Status or Display Error flow.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important You must clone the Update Case Status or Display Error flow before cloning the Update Address flow. Cloning in the wrong order causes flow activation errors.
    
    1. Click the **Update Case Status or Display Error** interactive step in the **Post-Update Actions** stage.
    2. Open the flow Update Case Status or Display Error by clicking **Open Flow in Flow Builder**.
    3. Save as a new flow.
    4. Give the label FSC Update Case Status or Display Error and an API name.
    5. Activate the flow FSC Update Case Status or Display Error.
    6. Replace the Update Case Status or Display Error flow of the interactive step in Post-Update Actions with the newly cloned flow FSC Update Case Status or Display Error.
    7. Click **Save**.
10. After cloning the Update Case Status or Display Error flow, go to the Perform Address Update stage and clone the Update Address flow.
    1. Click the **Attempt Address Update** interactive step in the Perform Address Update stage.
    2. Open the Update Address flow by clicking **Open Flow in Flow Builder**.
    3. Save as a new flow. Give the label FSC Update Address and API name fsc\_address\_update.
    4. Activate the flow FSC Update Address.
    5. Replace the Update Address flow of the Attempt Address Update background step in the Perform Address Update stage with the newly cloned flow FSC Update Address.
    6. Click **Save**.
    7. Click the **Update Case Status or Display Error** interactive step in the Post-Update Actions stage.
    8. Update AsyncCalloutFailed with {!Invoke\_Address\_Update\_Api.Outputs.AsyncCalloutFailed}, if empty.
    9. Update CaseId with {!$Record.CaseId}, if empty.
    10. Click **Save**.![Address Update](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_acat/address_update_image.png)
11. Select **Update Address** flow.
    1. In Select a Flow, update the flow to run when the steps start in the flow you created.
    2. Select **Contains external callouts or pause elements**.
    3. Enter {!$Record.ID} in the **InitiatedinputRecordID** field.
    4. Save your changes.
12. Save and activate the FSC Address Update Flow orchestration.

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)