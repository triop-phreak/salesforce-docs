---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cbe0b85f00fb106cfc1f4108d9e675917dc5e075986456445582f16f5afdb55
title: Get a Basic Screen Flow Ready for Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_create_a_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_a_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 327b03caa5b619705cb7881311ece955e4b4825acd4f926a627392fafaf6df53
description: Create a basic screen flow and get it ready for your users to run. Add screen elements and screen components to gather information, set up what happens with that information, test that everything works, and roll it out to your users.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get a Basic Screen Flow Ready for Users

Create a basic screen flow and get it ready for your users to run. Add screen elements and screen components to gather information, set up what happens with that information, test that everything works, and roll it out to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d187846e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_create_a_screen_flow__d4257e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187846e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187846e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To send email from Salesforce, the Send Email action in Salesforce Flow requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

## Create a Screen Flow with Screen Components

Create a screen flow and add a screen element. Screen elements are blank canvases. Add screen components to the screen element for your users to interact with.

Learn more about screen flow basics in [Getting Started with Screen Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_screen_flows.htm&release=264.0.0&type=5 "Create interactive screen flows that guide users through processes by using screen elements, screen components, and other elements to process data.") or in [The Screen Flow Trailhead Module.](https://trailhead.salesforce.com/content/learn/modules/screen-flows)

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    - From the Automation app, click **New** | **Screen Automations** | **Screen Flow.**
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow.**.
3. Add and configure a screen element with components.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_plus_icon.png), and select **Screen**.
    2. Edit the generated label and description if needed. Flow Builder generates them based on the element's configuration, and the API name populates based on the label.
        
        A descriptive label and description help explain what the screen does if you or another person make changes later.
    3. In the Components list, click components to add them to your screen.
        
        For example:
        
        - Add a Name component to collect a first name and last name.
        - Add an Email component to collect an email address.
        - Add an Address component to collect a shipping address.
        - Add a checkbox named Billing Address Same as Shipping Address. Then later in the flow, add a Decision element to determine if the user selected true or left it blank (false).
    4. Configure your components.
    5. Arrange the components in the order that you want them to show to users.
    6. Click **Done**.

Learn more about configuring screen elements in [Configuring Screen Elements](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_flows_configuring_screens.htm&release=264.0.0&type=5 "Configure the overall screen properties to control what text users see and how users interact with the screen by configuring the header, footer, navigation buttons, and help text.").

Learn more about choosing the right screen component in [Choose the Right Screen Component for Your Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_choose_screen_component.htm&release=264.0.0&type=5 "Select a screen component based on the type of information that you want to show or collect from users in your flow.")

## Add Elements to Process Screen Data

Screen elements don't process data on their own. Add other elements to process the data you collect. For example, use a Create Records element to create a record by using the data a user entered into a screen.

1. After your screen element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png).
2. To create records, add a Create Records element.
    1. For How to set record field values, select **Manually**.
    2. For Object, select the object of the new record.
    3. Set field values for each field you want to populate in the new record. For each Field, set the Value by selecting the screen, the screen component, and then the screen component's value.
        
        Example: Create a contact record by using name and email values from your screen.
3. To update existing records, add an Update Records element.
    
    1. For How to Find Records to Update and Set Their Values, select **Specify conditions to identify records, and set fields individually.**
    2. For Object, select the object of the record to update.
    3. Set conditions to identify the record to update. For example, if you're sending an account record ID into the flow for the record to update, and you created an input variable called recordId to capture the ID, set Field to **Account ID** and Value to the recordId variable that holds the incoming account ID. This filter condition is asking the flow to find the account record with an ID that matches the ID of the account that's passed into the flow.
    
    Example: Update an Account's status based on a selection made on the screen.
4. To send email notifications, add a Send Email action.
    
    - Search for and select the **Send Email** action.
    - For Recipient Addresses, enter email addresses or reference field values. For example, the email that's entered into the Email component on your screen.
    - For Subject, enter an email subject.
    - For Body, compose the email message and add merge fields from your flow. For example, add the First Name entered into the Name component on your screen.
    
    Example: Send a confirmation email to the user with information that they entered on the screen.
5. Add additional elements as needed.
    
    For example:
    
    - Decision elements to branch logic based on user input.
    - Get Records elements to bring a record into the flow.
    - Additional screens to show confirmation or next steps
6. Add a final confirmation screen.
    
    After processing data, add a screen element that shows users a success message or summary of what was created or updated. Use a Display Text component to show confirmation details.
7. Save your flow.
    
    - Click **Save**
    - Enter a Flow Label
    - Enter a Description that explains what the flow does
    - Click **Save** again

## Test and Activate the Screen Flow

Test the screen flow to make sure that it works as expected. If you encounter any errors or unexpected behavior, fix the issues before activating your flow. Activate the flow to make it ready for distribution to your users.

1. Click **Debug** to test your flow.
    
    The Debug Flow dialog opens.
2. Configure debug options.
    1. For Run the Flow As, select a user or use the default.
    2. If your flow has input variables, set their value by using test data instead of real data from your org.
    3. Configure any other debug options as needed.
3. Click **Run** to start the debug session.
    
    The flow runs and shows your screens as users see them.
4. Interact with the flow as if you're a user.
    
    - Fill in all the required fields.
    - Test different scenarios and input combinations.
    - Click navigation buttons to move through the screens.
    - Verify that all components behave as expected.
5. Review the debug details after the flow completes.
    
    The debugger shows:
    
    - Each element the flow completed.
    - Values that are stored in variables and records.
    - Any errors that occurred.
    - Records created or updated.
6. If issues are found, close the debug window, modify your flow, save, and debug again.
7. When testing is complete and the flow works as expected, click **Activate**.
    
    The flow is now active and ready to be distributed to users.

## Distribute The Screen Flow to Users

Now that your screen flow is activated, distribute the flow to users so they can view and run it. There are many ways to distribute a flow. Choose your distribution method based on who you want to use the flow and where they can access it.

To determine your distribution method, see [Determine How to Distribute Your Screen Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_screen_flow_options.htm&release=264.0.0&type=5 "Choose where to place your screen flow based on who accesses it and how you want them to interact with it.").

There are three popular ways to distribute a screen flow.

1. To let internal users run your flow right from a record or home page without extra clicks, embed the flow in the Lightning page.
    1. Open the Lightning App Builder.
    2. Add a Flow component to your page.
    3. Configure the component to display your flow and send values to any input values.
    4. Save and activate the page.
        
        Learn more in [Embed a Screen Flow in a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&release=264.0.0&type=5 "To easily distribute a screen flow to Lightning Experience or Salesforce app users, embed it in a Lightning page.")
2. To let internal users click a button on a record page to run your flow, create a quick action button.
    1. From Setup, go to Object Manager and select the object.
    2. Click **Buttons, Links, and Actions**, then **New Action**.
    3. For Action Type, select **Flow**.
    4. Select your screen flow.
    5. Add the button to the page layout.
        
        Learn more in [Run a Screen Flow From a Quick Action](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_action.htm&release=264.0.0&type=5 "Add a button to a Lightning record page that starts an active screen flow. Send the entire record or the record ID to the flow. Use a quick action to set up the button.")
3. To let external users run your flow on a web page without logging in, embed your screen flow in an Experience Builder page.
    1. Enable digital experiences in Setup.
    2. Create an experience site.
    3. Add a flow component to the home page in your site.
    4. Select your screen flow.
    5. Learn more in [Add a Screen Flow to an Authenticated Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_community.htm&release=264.0.0&type=5 "To add a screen flow to a page on your authenticated Experience Cloud website, use an Experience Builder Flow component. Use this method if you have a customer portal or other website that requires users to log in to use.")

Now your screen flow is ready for users to run.

Learn how you can make your screen flow more user friendly in [Make Your Screen Flows More User Friendly](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_make_your_screen_flow_more_user_friendly.htm&release=264.0.0&type=5 "Create intuitive screen flows that guide users through every step. Customize screen styles and layouts, display progress indicators, and validate input so users know immediately if they've made a mistake. Use conditional visibility to show only relevant components, and implement reactivity and screen actions to make screens respond dynamically to user input. Help users make informed choices with visual cues, and translate screen components for multilingual audiences.")