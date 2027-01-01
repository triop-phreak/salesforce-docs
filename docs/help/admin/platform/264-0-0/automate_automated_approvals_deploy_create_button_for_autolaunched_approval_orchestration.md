---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c503e1ce79e7b99194c89c2958394dd5877b74989905ba8a8d42187a3848426
title: Create a Button that Runs an Autolaunched Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_create_button_for_autolaunched_approval_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_create_button_for_autolaunched_approval_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ee2e246e0d4e238510e2f3ea008c0e0c2cdce7ec29038f0fc68adafb76240a4
description: So that users can manually send a record for approval by using an autolaunched flow approval process, create a button for the records to be submitted for approval.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Button that Runs an Autolaunched Flow Approval Process

So that users can manually send a record for approval by using an autolaunched flow approval process, create a button for the records to be submitted for approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155525e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155525e63 ">To create or change custom buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155525e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To create a custom button for an object, you must have an active, autolaunched flow approval process.

1. From the management settings for the object that you want to create a button for, go to **Buttons, Links, and Actions**.
2. Click **New Button or Link**.
3. For the button label, enter Submit for Approval.
4. For Display Type, select **Detail Page Button**.
5. For Behavior, select **Display in new window**.
6. Enter the attributes for the button.
    
    1. Enter /flow/ in the attributes panel.
    2. Enter the API name of the active autolaunched flow approval process to be run for this approval.
        
        For example, let's say that we want to add a button for the Contract object. The API name of our active, autolaunched flow approval process is `Contract_Approval`, so we enter Contract\_Approval
    3. Enter ?recordId= in the attributes panel.
    4. From Insert Field, select the ID of the object that you want to create a button for.
        
        For our example, Select Field Type is **Contract**, and then for Insert Field, we select **Contract ID**.
        
        The selected merge field is added to the attributes panel.
    5. Enter &submitter=
    6. From Select Field Type, select **$User** and then from Insert Field, select **User ID**.
        
        The $User.Id merge field is added to the attributes panel.
    7. Enter &retURL= in the attributes panel.
    8. From Select Field Type, select the name of the object that you want to create a button for and then from Insert Field, select the ID of the object.
        
        For our example, Select Field Type is **Contract**, and then for Insert Field, we select **Contract ID**.
        
        The selected merge field is added to the attributes panel.
    
    For our example, /flow/Contract\_Approval?recordId={!Contract.Id}&submitter={!$User.Id}&retURL={!Contract.Id} now appears in the attribute panel.
7. Click **Check Syntax**. If you see an error, delete the contents of the attributes panel and repeat step 6.
8. Save your work.

Add the button to a record page layout for the object.

#### See Also

- [Add a Custom Button to Run an Autolaunched Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_add_button_to_record_page.htm&release=264.0.0&type=5 "After you create a button that runs an active, autolaunched flow approval process, add it to the Lightning Experience record page layout for the affected object. After it’s added to the record page layout, users can manually submit records for approval.")