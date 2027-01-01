---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83f523543f874342fc4506c01aba5ec00b7080a6361c15001a05ae77ea077615
title: Run a Flow from a Custom Record Page Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_distribute_internal_url_record_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_record_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4395994385340c364b25279c8cd5a7f8920328460e685917a77b93f2d21c94d8
description: Add a custom button to a record page that starts an active autolaunched flow or screen flow. Send any variable value to the flow. Use the flow's web address (URL) to set up the button.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Run a Flow from a Custom Record Page Button

Add a custom button to a record page that starts an active autolaunched flow or screen flow. Send any variable value to the flow. Use the flow's web address (URL) to set up the button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d333556e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d333556e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d333556e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

## Create a Flow

Create an autolaunched flow or screen flow to launch from the button. Optionally, you can send the ID of the record where the button is clicked to the flow. To send the record ID to the flow, so the flow knows what record to work on, create a flow variable called recordId to hold the ID.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create an autolaunched flow or a screen flow.
    
    1. From the Lightning app, click **New**. Then select **Autolaunched Flow (No Trigger)** or **Screen Flow**.
    2. From Setup, click **New Flow**. Then select **Autolaunched Flow (No Trigger)** or **Screen Flow**.
    
    Flow Builder opens.
3. Optionally, add a text variable to store the record ID.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Variable**.
    3. For API Name, enter recordId.
    4. For Description, enter Stores the ID of the record that the button is located on. This value is passed into the flow.
    5. For Data Type, select **Text**.
    6. Select **Available for input**.
    7. Click **Done**.
4. Optionally, add more variables to store additional input values that are sent to the flow when it runs. Learn about adding input values, in addition to the record ID, to the URL in [Send Variable Values to a Flow Using the Flow's URL](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_variable.htm&release=264.0.0&type=5 "When you distribute a flow by using a URL, you can set variables values within that flow by using parameters in the URL.").
5. Add elements to your flow to perform the actions you want.
    
    For example, if the flow has the ID of the contact sent into the flow, you can use a Send Email action to email the contact by setting Record ID to the recordId variable.
6. Save the flow.
7. Test the flow by clicking **Debug** and using test data.
8. Click **Activate**.

## Get Your Flow's URL

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. For the flow that you want to run, click ![Show actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_list_enhanced_dropdown_icon.png), and select **View Details and Versions**.
3. Copy the flow's URL.
    
    The format of the URL is /flow/My\_Flow.

## Create a Custom Button

1. From Setup, click **Object Manager**.
2. Click the object that you want to add a record page button to. For example, **Contact**.
    
    The object window opens.
3. Click **Buttons, Links, and Actions**.
4. Click **New Button or Link**.
5. Give the button a label and name.
6. For Display Type, select **Detail Page Button**.
7. Leave the default values for the remaining fields.
8. In the large text box, enter your flow's URL, and then add /lightning to the start of the URL.
    
    The full text looks like `/lightning/flow/My_Flow`.
9. If you want to pass the ID of the record that the button is located on, add the value of the recordId input variable in the URL. For example, if the button is located on account records, enter ?flow\_\_recordId={Account.Id}. So the full URL is `/lightning/flow/My_Flow?flow__recordId={Account.Id}`.
10. Save your work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note We recommend using Lightning experience and adding /lightning to the beginning of your flow URL. However, if you don't add /lightning to the flow URL, it still works, you just don't get the new benefits of running in Lightning. To learn more, see [Choosing Between Lightning and Non-Lightning Flow URL Formats](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_lightning_vs_lightning_out.htm&release=264.0.0&type=5 "When you run a screen flow from a URL, you can choose between using Lightning or the non-Lightning URL format, which uses Lightning Out. We recommend using Lightning for a faster, more consistent experience. However, there are times when you need to use the non-Lightning format.").

![An open custom detail page record button configuration window showing the selections described previously](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/distribute_flow_url_record_page_button.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Optionally, you can customize what happens when the flow ends. To learn more, see [Customize Flow Finish Behavior](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_returl.htm&release=264.0.0&type=5 "By default, after a user finishes a screen flow, the screen flow redirects the user to the first screen. If you want to redirect users to another page within Salesforce when they click Finish, use the retURL parameter in the flow URL.").

## Add the Custom Button to the Page Layout

1. Click **Page Layouts**.
2. Click the page layout that you want to add the link to.
3. Click **Buttons**.
4. Drag and drop your button from the buttons list to the object detail section. For example, the Account Detail section.
5. Save your work.

Now, users can go to a record, click the button you created, and start the screen flow or autolaunched flow. If you set up input variables, those values are sent to the flow when the user clicks the Next button on the screen flow or when the autolaunched flow starts running.