---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 355afb3f4b23d82114263f5eb7334c65c6520c80c65dfc00a9e2ed9d7c1e0b44
title: Create and Cancel Return Requests Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_manage_returns.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_manage_returns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f50079a3f980fd4337468e4c83f6792489c05e5d822fa7e149d0485e00f918a
description: This example helps reps manage return requests in one place. They can track why customers are returning products, keep product problem photos with each request, and cancel requests customers no longer want.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create and Cancel Return Requests Example

This example helps reps manage return requests in one place. They can track why customers are returning products, keep product problem photos with each request, and cancel requests customers no longer want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d150585e65">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="" id="automate_flow_build_example_manage_returns__d3890e752">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150585e65 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150585e65 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

This example uses existing order records. Before you test the flow, confirm that your org has at least one order.

The flow runs in the user's context, so it uses each rep's own permissions. Give reps read access to orders, and read, create, edit, and delete access to return requests. Salesforce requires edit access before you can grant delete access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note A rep can cancel only the return requests that they own, unless your sharing settings give them delete permissions to other reps' requests. When a rep lacks delete access, the flow's fault path shows the Cancellation Failed screen with a system error message.

Reps manage return requests across emails and spreadsheets, so they lose track of what the customer sent and why. This screen flow gives reps one place to open and track a return.

A rep clicks a button on an account to open a return request. The flow collects the order that the return relates to, the return reason, and any photos related to the return. If the customer no longer wants the return, one click cancels it, so abandoned requests don't pile up alongside active ones.

## Create a Custom Object

Create a custom object to track return requests. The Return Request record fields include the order that the return relates to, the reason for the return, and the request's status.

Learn more about creating custom objects in [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US).

1. Open Object Manager.
    - From Setup, click **Object Manager**.
    - From a record or home page, click ![Gear icon indicating Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_setup.png), and select **Edit Object**. It opens in a new tab.
2. Create a custom object named Return Request.
    1. Click **Create**, and then click **Custom Object**.
    2. For Label, enter Return Request and for Plural Label, enter Return Requests.
        
        The Object Name autofills with Return\_Request.
    3. Before saving the custom object, under Object Creation Options (Available only when you create a custom object), select **Add Notes and Attachments related list to default page layout** and **Launch New Custom Tab Wizard**.
        
        The Notes and Attachments related list is where reps see the photos that the flow attaches to a return request. You can select this option only while you create the object.
    4. Click **Save**.
        
        The New Custom Object tab page opens for the Return Request object.
    5. For Tab Style, click the magnifying glass and select a style, such as **Headset**.
    6. Keep the default settings and click **Next** until you reach the final step.
    7. Click **Save**.
        
        The object's Details page opens in Object Manager.
3. Add a lookup field to the Return Request object named Order.
    
    This field creates a relationship between a return request and the order that it relates to.
    
    1. Select **Fields & Relationships**, and then click **New**.
    2. Select **Lookup Relationship**, and then click **Next**.
    3. For Related To, select **Order**.
    4. Click **Next**.
    5. Keep the Field Label and Field Name, which auto-fill with Order.
    6. Keep the default settings and click **Next** until you reach the final step.
    7. Click **Save & New**.
        
        The New Custom Field page opens.
4. Add a picklist field to the Return Request object named Return Reason.
    1. Select **Picklist** and then click **Next**.
    2. For Field Label, enter Return Reason.
    3. For Values, select **Enter values, with each value separated by a new line**.
    4. In the text box, enter these values on separate lines: Defective, Wrong Item, Damaged in Shipping, and No Longer Needed.
    5. Keep the default settings and click **Next** until you reach the final step.
    6. Click **Save & New**.
        
        The New Custom Field page opens.
5. Add a picklist field to the Return Request object named Status.
    1. Select **Picklist** and then click **Next**.
    2. For Field Label, enter Status.
    3. For Values, select **Enter values, with each value separated by a new line**.
    4. In the text box, enter these values on separate lines: Submitted, In Review, and Completed.
    5. Keep the default settings and click **Next** until you reach the final step.
    6. Click **Save**.

## Create the Flow

Create the screen flow that opens a return request and attaches photos of the product problem. The flow also cancels any requests in Submitted status.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    
    - From the Automation app, click **New** | **Screen Automations** | **Screen Flow**.
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow**
    
    The new screen flow opens in Flow Builder.
3. Add a Text input variable to accept the record that started the flow.
    
    Both quick actions that you create later pass a record ID into the flow. A new return request passes the account's ID. Canceling a request passes the return request's ID.
    
    1. Click **Toggle Toolbox**, and then click **New Resource**.
    2. For Resource Type, select **Variable**.
    3. For API Name, enter recordId.
    4. For Data Type, select **Text**.
    5. Select **Available for input**, and then click **Done**.
4. Add a Get Records element to check whether recordId matches an existing return request.
    
    The flow uses the record ID to determine which path to follow. If the ID belongs to a return request, the flow follows the cancellation path. Otherwise, it follows the path to create a request.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and search for and select **Get Records**.
    2. For Label, enter Get Return Request. The API name fills in automatically.
    3. For Object, search for and select **Return Request**.
        
        The search also returns Share: Return Request and Owner Rule: Return Request. Select the entry with the API name Return\_Request\_\_c.
    4. In Filter Return Request Records, for Condition Requirements, keep **All Conditions Are Met (AND)**. For Field, select **Record ID**. For Operator, select **Equals**. For Value, select **recordId**.
    5. For How Many Records to Store, keep **Only the first record**, and for How to Store Record Data, keep **Automatically store all fields**.
        
        When no record matches, the flow continues without an error, and the Decision element in the next step checks for a record.
    6. In Sort Return Request Records, for Sort Order, select **Ascending**. For Sort By, select **Record ID**.
5. Add and configure a Decision element to tell the two paths apart.
    
    This step determines whether the flow opens a new request or cancels an existing one, based on whether Get Return Request found a record.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
    2. For Select Decision Logic, select **Define Manually (Default)**.
    3. For Label, enter Is This a New Request or a Cancellation? and for API Name, enter New\_request\_or\_cancellation.
    4. Configure the first decision outcome. In the Outcome Details section, for Outcome Label, enter Cancel Existing Request. The API name fills in automatically.
    5. For the outcome's condition, select **Return Request from Get Return Request**, and then select **Entire Resource**. Select the **Is Null** operator, and set the value to **{!$GlobalConstant.False}**.
        
        This condition is true only when Get Return Request found a record, which means recordId matched an existing Return Request record.
    6. For the outcome labeled Default Outcome, change the label to New Request.
        
        This path runs when Get Return Request doesn't find a matching record, which means an account started the flow to open a new request.
6. On the New Request path, add a Screen element to collect the order and reason for the return.
    
    1. Before you add the screen, create a Choice resource for each return reason. Click **Toggle Toolbox**, click **New Resource**, and for Resource Type, select **Choice**.
    2. For API Name, enter ReturnReasonChoice\_Defective.
    3. For Choice Label and Choice Value, enter Defective, and then click **Done**.
        
        Repeat these steps for Wrong Item, Damaged in Shipping, and No Longer Needed. Give each Choice resource a unique API name, such as ReturnReasonChoice\_Wrong\_Item.
    4. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    5. For Label, enter Request Details. The API name fills in automatically.
    6. From the Components pane, drag a **Lookup** component onto the screen.
    7. For API Name, enter Order, and for Label, enter Order.
    8. For Object API Name, enter Return\_Request\_\_c, and for Field API Name, enter Order\_\_c.
        
        The Lookup component searches a lookup field on an object. This flow uses the Order field that you added to Return Request to capture the order a rep selects.
    9. For Required, select **Global Constants**, and then select **True**.
    10. From the Components pane, drag a **Choice Lookup** component onto the screen.
    11. For Label, enter Return Reason. The API name fills in automatically as Return\_Reason.
        
        Keep this API name. A formula that you create in the next step refers to it.
    12. For Let Users Select Multiple Options, keep **No**.
    13. For Choice, select **ReturnReasonChoice\_Defective**. Click **Add Choice**, and repeat for the other three Return Reason Choice resources.
    14. Select **Require**.
    
    ![Request Details screen in the screen editor with an Order lookup and a Return Reason choice lookup that uses the Return Reason choices](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_manage_returns/manage_return_requests_request_details_screen.png)
7. On the New Request path, add a Create Records element to open the return request.
    
    The flow creates the Return Request record before it asks for photos, because the photo upload component needs the record's ID to attach files to it.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Create Records**.
    2. For Label, enter Create Return Request. The API name fills in automatically.
    3. For How Many Records to Create, select **One**.
    4. For Object, select **Return Request**.
    5. Create a formula resource for the request's name. Click **Toggle Toolbox**, click **New Resource**, and for Resource Type, select **Formula**.
    6. For API Name, enter ReturnRequestName. For Data Type, select **Text**. For Formula, enter {!Return\_Reason.selectedChoiceValues} & " - " & TEXT({!$Flow.CurrentDate}), and then click **Done**.
        
        This formula names each request after its return reason and the date a rep opened it, such as Defective - 2026-11-18. Return Request Name is a required field, so if the flow doesn't set it, Salesforce names each record after its own record ID.
    7. Under Set Field Values for the Return Request, set these fields: for Return Request Name, select **ReturnRequestName**. For Order, select the Order Lookup component's selected record ID. For Return Reason, select the Choice Lookup component's **Selected Choice Values** output. For Status, select **Submitted**.
8. On the New Request path, add a Screen element to collect proof of the defect.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Attach Proof of Defect. The API name fills in automatically.
    3. From the Components pane, drag a **File Upload** component onto the screen.
    4. For File Upload Label, enter Proof of Defect.
    5. For Related Record ID, select the Create Return Request element's **recordId** output.
        
        The flow creates the return request first so that the File Upload screen component can attach files to it.
9. On the New Request path, add a Screen element to confirm the request.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Confirm Request. The API name fills in automatically.
    3. From the Components pane, drag a **Display Text** component onto the screen.
    4. For the text, enter Your return request is submitted. We'll review your photo and follow up soon.
    
    ![Confirm Request screen in the screen editor with a Display Text component that tells the rep the return request is submitted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_manage_returns/manage_return_requests_confirm_request_screen.png)
10. On the Cancel Existing Request path, add and configure a Decision element to check the request's status.
    
    Only requests in Submitted status qualify for cancellation. The flow doesn't delete requests with a status of In Review or Completed.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
    2. For Label, enter Can This Request Still Be Canceled?. The API name fills in automatically.
    3. Configure the first decision outcome. In the Outcome Details section, for Outcome Label, enter Eligible for Cancellation. The API name fills in automatically.
    4. For the outcome's condition, select **Get Return Request**, select **Status**, use the **Equals** operator, and for Value, select **Submitted**.
    5. For the outcome labeled Default Outcome, change the label to Not Eligible.
11. On the Not Eligible path, add a Screen element that explains why the request is ineligible for cancellation.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Request Can't Be Canceled. The API name fills in automatically.
    3. From the Components pane, drag a **Display Text** component onto the screen.
    4. For the text, enter This request is already being reviewed or is complete. The flow cancels only requests in Submitted status.
12. On the Eligible for Cancellation path, add a Screen element that confirms the request's details before canceling.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Confirm Cancellation. The API name fills in automatically.
    3. From the Components pane, drag a **Display Text** component onto the screen.
    4. In the text box, enter Order: . Then, in the resource picker, select **Return Request from Get Return Request**, select **Order** under Relationship Fields, and select **Order Number**.
        
        The Order field on the return request stores the order's record ID. Selecting the Order relationship shows the order number instead, so the rep can confirm the request before canceling it.
    5. On a new line, enter Return Reason: . Then, in the resource picker, select **Return Request from Get Return Request**, and then select **Return Reason**.
13. On the Eligible for Cancellation path, add and configure a Delete Records element.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Delete Records**.
    2. For Label, enter Delete Return Request. The API name fills in automatically.
    3. For How to Find Records to Delete, select **Use the IDs stored in a record variable or record collection variable**, and then select **Get Return Request**.
        
        Deleted records go to the Recycle Bin and stay there for 15 days before they're permanently deleted.
    4. Click **Add Fault Path**.
        
        The fault path catches an error, such as a records-in-use lock, and sends the rep to an error screen instead of leaving them without feedback.
14. On the fault path from Delete Return Request, add a Screen element that shows the error.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Cancellation Failed. The API name fills in automatically.
    3. From the Components pane, drag a **Display Text** component onto the screen, and show the **$Flow.FaultMessage** global variable so the rep sees why the cancellation failed.
15. On the path after Delete Return Request succeeds, add a Screen element that confirms the cancellation.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Request Canceled. The API name fills in automatically.
    3. From the Components pane, drag a **Display Text** component onto the screen.
    4. For the text, enter This return request is canceled.
16. Save the flow with a descriptive name, such as Manage Return Requests. The API name fills in automatically.
    
    1. Test your flow by using sample information. Run it one time with an account ID to open a request and one time with a return request ID to cancel one.
    2. Click **Activate**.
    
    ![Finished Manage Return Requests flow in Auto-Layout, branching into a New Request path and a Cancel Existing Request path](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_manage_returns/manage_return_requests_flow_canvas.png)

Reps open a return request from an account in one click and cancel requests in Submitted status from the request itself.

## Create Buttons to Start the Flow

Create one quick action on Account that starts a new return, and a second quick action on Return Request that cancels an existing one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d150585e1749">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150585e1749 ">To create and edit quick actions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150585e1749 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

Quick actions put the screen flow where reps need it. Add one quick action to the Account page layout to open a return request without leaving the account or searching for the flow. Add another quick action to the Return Request page layout to cancel a request from its record. Each action passes a record ID to the flow, which uses the ID to distinguish a new request from a cancellation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note To learn about other ways to distribute a screen flow, see [Distribute a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute.htm&type=5&language=en_US).

1. Create the quick action that opens a new return request.
    1. In Setup, click **Object Manager**.
    2. Select **Account**.
    3. Click **Buttons, Links, and Actions**.
    4. Click **New Action**.
    5. For Action Type, select **Flow**.
    6. For Flow, select **Manage Return Requests**.
    7. For Label, enter Open Return Request.
        
        The API name auto-fills.
    8. Click **Save**.
    9. Click **Page Layouts**, and select **Account Layout**.
    10. Click **Mobile & Lightning Actions**.
    11. If the Salesforce Mobile and Lightning Experience Actions section contains predefined actions, click the wrench icon to override them.
    12. If the Salesforce Mobile and Lightning Experience Actions section contains predefined actions, click the wrench icon to override them.
    13. Drag the **Open Return Request** action to the Salesforce Mobile and Lightning Experience Actions section.
    14. Click **Save**.
2. Create the quick action that cancels an existing return request.
    1. In Setup, click **Object Manager**.
    2. Select **Return Request**.
    3. Click **Buttons, Links, and Actions**.
    4. Click **New Action**.
    5. For Action Type, select **Flow**.
    6. For Flow, select **Manage Return Requests**.
    7. For Label, enter Cancel Return Request.
        
        The API name auto-fills.
    8. Click **Save**.
    9. Click **Page Layouts**, and select **Return Request Layout**.
    10. Click **Mobile & Lightning Actions**.
    11. If the Salesforce Mobile and Lightning Experience Actions section contains predefined actions, click the wrench icon to override them.
    12. Drag the **Cancel Return Request** action to the Salesforce Mobile and Lightning Experience Actions section.
    13. Click **Save**.
3. Open an account record and confirm that the Open Return Request button appears.
4. Click **Open Return Request** and test your flow again with sample data.
    
    Reps open return requests from account records and cancel them from return request records.

Want to learn more about flows? Check out [Build Flows with Flow Builder](https://trailhead.salesforce.com/content/learn/trails/build-flows-with-flow-builder) in Trailhead.