---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27099e03484848e9f62b2fcf91f4b71ad2722013b71318b5a5331325229319de
title: Show a Custom Error Message in a Screen Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_logic_fault_usermsg.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault_usermsg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee96456a861668910a82cf3aa1b3327627dcaf44ff117b3679aa3e2cdd08d86
description: Add a fault path to a screen flow to show a helpful message when an element fails.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Show a Custom Error Message in a Screen Flow

Add a fault path to a screen flow to show a helpful message when an element fails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88855e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88855e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88855e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Use this approach only for a flow that can show screens. A custom error message gives the person running the flow useful guidance when an element fails.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Open the screen flow that you want to update in Flow Builder.
3. Create a text template that contains a helpful error message. For instructions, see the Create and Configure the Text Template section of [Send Emails with a Flow Using Text Templates](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_using_text_template.htm&release=264.0.0&type=5 "Text templates create reusable email content with dynamic merge fields from any record. Send emails to any address and reuse the same template across multiple flow actions. This approach offers more flexibility than the standard Send Email body field.").
    
    ```
    <p><b>Something went wrong with this flow.</b></p>
    <p>Contact your administrator for help.</p>
    ```
4. For an element that can fail, click the three dots, and then select **Add Fault Path**.
5. Add a Screen element to the fault path.
    1. On the fault path, click ![Add element plus icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Screen**.
    2. Enter a label for the screen, and then accept the API name autofill.
    3. In Components, select **Display Text**.
    4. In the text box, in the **Insert a resource** field, select the text template that you created.
    5. Click **Done**.
6. If the person running the flow can correct the error, connect the error screen to the screen where they can correct the input that caused it.
    1. After the error screen, click ![Add element plus icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Connect to element**.
    2. Select the screen where the person can correct the input.
7. For each additional element that needs a fault path, add the error screen and connect it to a screen where the person running the flow can correct the input that caused the error.
8. Save the flow.

#### See Also

- [Display Text Screen Output Component](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_display_text.htm&release=264.0.0&type=5 "Display information in a flow screen.")
- [Text Template Flow Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_texttemplate.htm&release=264.0.0&type=5 "Store text that can be changed and used throughout the flow.")
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&release=264.0.0&type=5 "Learn how fault paths customize what happens when a flow fails. Choose how to notify admins, guide users, and take a follow-up action.")