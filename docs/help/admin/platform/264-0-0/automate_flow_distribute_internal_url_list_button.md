---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd41c23953cc579f5a7a5dca6f95b4ab2ea25b7a1383dac67266735254c700a7
title: Run a Flow from a Custom List View Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_distribute_internal_url_list_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_list_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41a7661d63d46eace390e81d0f33e62fb5d415fbbb96bc13dec8b9f8c7f31b1f
description: Add a custom button to a list view that starts an active autolaunched flow or screen flow. Send the IDs of the selected list view records to the flow. Use the flow's web address (URL) to set up the button.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Run a Flow from a Custom List View Button

Add a custom button to a list view that starts an active autolaunched flow or screen flow. Send the IDs of the selected list view records to the flow. Use the flow's web address (URL) to set up the button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d313953e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313953e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313953e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

If you have a collection variable in your flow that's named "ids" and is available for input, the list view automatically sends the IDs of selected records to the flow. You can use those IDs to perform actions on those records. Use the flow's web address (URL) to set up the button.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note List views can send 95 or fewer IDs to a flow.

## Create the Flow

Create an autolaunched flow or screen flow to launch from the button. Optionally, you can send the IDs of the selected records to the flow. To send the record IDs to the flow, so the flow knows what records to work on, create a flow collection variable called ids to hold the IDs.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create an autolaunched flow or a screen flow.
    
    1. From the Automation app, click **New**. Then select **Autolaunched Flow (No Trigger)** or **Screen Flow**.
    2. From Setup, click **New Flow**. Then select **Autolaunched Flow (No Trigger)** or **Screen Flow**.
    
    Flow Builder opens.
3. Optionally, add an input variable to your flow to pass selected record IDs from the list view to the flow.
    1. Click ![Open toolbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_open_toolbox.png), and then click **New Resource**.
    2. For the Resource Type, select **Variable**.
    3. For API Name, enter ids.
        
        The variable must be named "ids" for it to work.
    4. For Description, enter Stores the IDs of the records selected in the list view that are passed into the flow.
    5. For Data Type, select **Text**.
    6. Click the box to select **Allow multiple values (collection)**.
    7. For Availability Outside the Flow, select **Available for input**.
    8. Click **Done**.
4. Optionally, add more variables to store additional input values that are sent to the flow when it runs. Learn about adding input values, in addition to the record IDs, to the URL in [Send Variable Values to a Flow Using the Flow's URL](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_variable.htm&release=264.0.0&type=5 "When you distribute a flow by using a URL, you can set variables values within that flow by using parameters in the URL.").
5. Add elements to your flow to perform the actions you want.
    
    For example, if the flow has the IDs of the contacts sent into the flow, you can use other elements to update those records or send emails.
6. Save the flow.
7. Test the flow by clicking **Debug** and using test data.
8. Activate the flow.
    1. Click **Activate**.

## Get Your Flow's URL

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. For the flow that you want to run, click ![Show actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_list_enhanced_dropdown_icon.png), and select **View Details and Versions**.
3. Copy the flow's URL.
    
    The format of the URL is /flow/My\_Flow.

## Create a Custom List Button

1. From Setup, click **Object Manager**.
2. Click the object that you want to add a list view button to. For example, **Contact**.
    
    The object window opens.
3. Click **Buttons, Links, and Actions**.
4. Click **New Button or Link**.
5. Give the button a label and name.
6. For Display Type, select **List Button**.
7. Leave the default values for the remaining fields.
8. In the large text box, enter your flow's URL, and then add /lightning to the start of the URL.
    
    The full text looks like `/lightning/flow/My_Flow`.
9. Save your work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note We recommend using Lightning experience and adding /lightning to the beginning of your flow URL. However, if you don't add /lightning to the flow URL, it still works, you just don't get the new benefits of running in Lightning. To learn more, see [Choosing Between Lightning and Non-Lightning Flow URL Formats](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_lightning_vs_lightning_out.htm&release=264.0.0&type=5 "When you run a screen flow from a URL, you can choose between using Lightning or the non-Lightning URL format, which uses Lightning Out. We recommend using Lightning for a faster, more consistent experience. However, there are times when you need to use the non-Lightning format.").

![An open custom list button configuration window showing the selections described previously](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/distribute_flow_custom_list_button.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Optionally, you can customize what happens when the flow ends. To learn more, see [Customize Flow Finish Behavior](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_returl.htm&release=264.0.0&type=5 "By default, after a user finishes a screen flow, the screen flow redirects the user to the first screen. If you want to redirect users to another page within Salesforce when they click Finish, use the retURL parameter in the flow URL.").

## Add the Button to the List View Button Layout

1. Click **List View Button Layouts**.
2. Click the action dropdown for the layout that you want to add the button to, and click **Edit**.
3. Under Custom Buttons, add your button to the Selected Buttons list.
4. Save your work.

Now users can go to the object's list view, select records, and then click the button you created. The list view sends the selected record IDs to the flow and then the flow runs.