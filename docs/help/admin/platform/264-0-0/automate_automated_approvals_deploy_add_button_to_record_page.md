---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20704924f04349346f10790a49e3a77d5bd8a9e7e27fd8158da3c9f1c7e57649
title: Add a Custom Button to Run an Autolaunched Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_add_button_to_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_add_button_to_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d50b6641b4be20e662ed025569866d65451c7505a48852d96cba2965ec54f1f
description: After you create a button that runs an active, autolaunched flow approval process, add it to the Lightning Experience record page layout for the affected object. After it’s added to the record page layout, users can manually submit records for approval.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add a Custom Button to Run an Autolaunched Flow Approval Process

After you create a button that runs an active, autolaunched flow approval process, add it to the Lightning Experience record page layout for the affected object. After it’s added to the record page layout, users can manually submit records for approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133379e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133379e63 ">To customize detail page layouts in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133379e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To add a custom button to an object’s record page layout, you must have created a custom button.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Submit for Approval button supports only classic Approval Processes. You can find the Submit for Approval Button in Object Manager under the Button, Links, and Actions section.

1. Open the record page for the object that you want to add a custom button to.
2. From the Setup menu on the record page, select **Edit Page**.
3. Select the Highlights Panel at the top of the page layout.
    
    The Page > Highlights Panel opens.
4. In Page > Highlights Panel, under Actions, click **Add Action**.
5. For Actions, enter the label for the custom button you created.
    
    A list of all items that contain the text you typed is shown.
6. Under Custom Buttons, select the name of the custom button that you created and then click **Done**.
    
    The button label is added to the bottom of the list of actions for the highlights panel.
7. Optional. If you want to change the order that the custom button appears in the record page layout, drag the it to a higher location in the actions list.
8. Save your work and exit Lightning App Builder.
    
    The custom button now appears in the top panel of the record page.

#### See Also

- [Create a Button that Runs an Autolaunched Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_create_button_for_autolaunched_approval_orchestration.htm&release=264.0.0&type=5 "So that users can manually send a record for approval by using an autolaunched flow approval process, create a button for the records to be submitted for approval.")