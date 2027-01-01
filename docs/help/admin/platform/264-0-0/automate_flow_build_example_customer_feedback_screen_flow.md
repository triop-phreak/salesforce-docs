---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00c155cb71c508bb559a2b284aa5fc14a65da7dc4f25c993b83e11d401d780de
title: Collect Customer Feedback with a Screen Flow in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_customer_feedback_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_customer_feedback_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed050eb2666cc9fe523ac5c6968e4e471fcff89153bfd63f0e1843270c4a45b0
description: Build a screen flow that customers run from an Experience Cloud site to rate their experience. When the score is low, the flow assigns a follow-up task to the account owner.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Collect Customer Feedback with a Screen Flow in Experience Cloud

Build a screen flow that customers run from an Experience Cloud site to rate their experience. When the score is low, the flow assigns a follow-up task to the account owner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e90 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e121">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e121 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e121 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e121 ">To edit profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e121 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e121 ">To create and set up an Experience Cloud site and add a Flow component to its pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e121 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Before you start, confirm the following:

- Digital Experiences is turned on in your org, and you have an Experience Cloud site. This example uses the Customer Service (Aura) template. The Build Your Own (LWR) template also supports the Flow component.
- The site is active, has guest user access, and has at least one member profile for logged-in customers. You can set these up in Workspaces under **Administration**.
- Guest users don't need a paid license. Logged-in customers need an external user license, such as Customer Community Plus, which we recommend because it supports Tasks and sharing rules. Account owners and the fallback task owner need a Salesforce user license.
- You have an active internal user to use as the fallback task owner and as the default owner of records that guests create.

If you only want to collect anonymous feedback, you don't need external user licenses. A public site with the guest user is enough.

Your support team wants to know how customers feel about their experience, but feedback arrives in emails, calls, and chat transcripts, and nobody follows up consistently. Unhappy customers sometimes move on before anyone reaches out.

This screen flow gives customers one place to share feedback from your Experience Cloud site. Guests enter their name and email, and logged-in customers skip that step. The customer picks a score from one to five and adds optional comments. The flow creates a Feedback Response record that's related to the customer's account and contact. When the score is below three, the flow assigns a high-priority follow-up task to the account owner. The screen uses a Radio Buttons component and a Long Text Area component. You can build a similar flow for other surveys by changing the choices and the threshold.

![Complete Customer Feedback flow in Flow Builder, from Get Running User through Thank You.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_flow_overview.png)

To build the example, you create the Feedback Response object, the screen flow, its choices, and its resources. Then you add the logic that identifies the respondent and the account owner, build the feedback screen, create the records, and activate the flow. Finally, you give guests and customers access to the flow and add it to an Experience Cloud site page.

## Create the Feedback Response Object and Fields

Create the custom object and fields that store each feedback submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e262">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e262 ">To create and edit custom objects:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e262 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

Learn more about creating custom objects and fields in [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US) and [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US).

1. From Setup, click **Object Manager**, and then click **Create** | **Custom Object**.
2. Enter the object details.
    1. For Label, enter Feedback Response, and for Plural Label, enter Feedback Responses. The Object Name auto-fills. It becomes `Feedback_Response__c`.
    2. For Record Name, enter Feedback Response Number.
    3. For Data Type, select **Auto Number**. For Display Format, enter FR-{00000}, and for Starting Number, enter 0. Each new record gets a number such as FR-00001.
    4. Under Optional Features, select **Allow Reports**, **Allow Activities**, and **Track Field History**.
        
        With Allow Activities selected, you can relate the follow-up task to a feedback response when the flow can't find an account.
    5. Under Object Creation Options, select **Launch New Custom Tab Wizard after saving this custom object**, and then click **Save**.
    6. In the tab wizard, select a tab style, and then click **Next** until you can save the tab. Keep the default settings on the remaining steps.
3. In Object Manager, click **Feedback Response**, and then click **Fields & Relationships**.
4. Create a field for each row in the table.
    
    For each field, click **New**, and then select the data type. Click **Next**, and enter the field label and settings. Use the default settings, and click **Next** until you can save the field. Click **Save & New** to create the next field.
    
       
    | Data Type | Field Label | Field Name | Settings |
    | --- | --- | --- | --- |
    | Number | Score | Score | Length 1, Decimal Places 0. Select **Required**. Set the help text to 1 = very dissatisfied, 5 = very satisfied. |
    | Lookup Relationship | Account | Account | Related To **Account**. Select **Clear the value of this field**. Related List Label Feedback Responses. |
    | Lookup Relationship | Contact | Contact | Related To **Contact**. Select **Clear the value of this field**. Related List Label Feedback Responses. |
    | Text Area (Long) | Comments | Comments | Length 32768, # Visible Lines 5. |
    | Text | Respondent Name | Respondent\_Name | Length 120. The flow fills this in for guests only. |
    | Email | Respondent Email | Respondent\_Email | Use the default settings. The flow fills this in for guests only. |
    | Checkbox | Submitted By Guest | Submitted\_By\_Guest | Default Value **Unchecked**. |
    | Formula | Follow-Up Required | Follow\_Up\_Required | Formula Return Type **Checkbox**. Formula Score\_\_c < 3. The formula selects the checkbox for low scores. |
5. Create a validation rule that keeps the score between one and five.
    1. Click **Validation Rules**, and then click **New**.
    2. For Rule Name, enter Score\_Between\_1\_and\_5.
    3. For Error Condition Formula, enter OR(Score\_\_c < 1, Score\_\_c > 5).
    4. For Error Message, enter Score must be between 1 and 5., and for Error Location, select **Field** and then **Score**.
    5. Click **Save**.
6. Add the Feedback Responses related list to the account page layout.
    
    ![Account page layout with the Feedback Responses related list and its wrench icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_related_list_settings.png)
    
    1. In Object Manager, click **Account**, click **Page Layouts**, and then select the account layout that your users see.
    2. Click **Related Lists**, and then drag **Feedback Responses** to the Related Lists section.
    3. Click the wrench icon on the related list, and add the **Number**, **Score**, **Follow-Up Required**, **Contact**, and **Created Date** columns. Click **OK**.
    4. Click **Save**.

## Create the Screen Flow and Choice Resources

Create the screen flow and the choices that the feedback screen shows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e831">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e831 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e831 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    
    - From the Automation app, click **New** | **Screen Automations** | **Screen Flow**.
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow**
    
    The new screen flow opens in Flow Builder.
3. Create a Choice resource for each score.
    
    These choices appear in the Radio Buttons component. The choice value is a number so the flow can compare the score to the threshold. Repeat these substeps for each score in the table.
    
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_open_toolbox.png).
    2. Click **New Resource**, and then select **Choice**.
    3. For Data Type, select **Number**.
    4. For API Name, Choice Label, and Choice Value, enter the values from the table.
        
          
        | API Name | Choice Label | Choice Value |
        | --- | --- | --- |
        | ch1 | 1 - Very dissatisfied | 1 |
        | ch2 | 2 - Dissatisfied | 2 |
        | ch3 | 3 - Neutral | 3 |
        | ch4 | 4 - Satisfied | 4 |
        | ch5 | 5 - Very satisfied | 5 |
    5. Click **Done**.

## Create the Variables

Create the variables that store the respondent's details and the account and task owner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e1131">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e1131 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e1131 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

Continue in the screen flow that you created.

Create the variables in the table.

For each variable, click **New Resource**, select **Variable**, enter the values from the table, and then click **Done**. Leave Availability Outside the Flow deselected.

  
| API Name | Data Type | Default Value & Purpose |
| --- | --- | --- |
| varThreshold | Number, 0 decimal places | Enter 3. Scores below this value create a follow-up task. |
| varFallbackOwnerId | Text | Enter the ID of an active internal user, such as a support manager. This user owns the follow-up task when the flow can't find an active account owner. |
| varTaskOwnerId | Text | Enter the same user ID as varFallbackOwnerId. The flow replaces it with the account owner's ID when it finds an active owner. |
| varResolvedAccountId | Text | Leave blank. Stores the respondent's account ID. |
| varResolvedContactId | Text | Leave blank. Stores the respondent's contact ID. |
| varName | Text | Leave blank. Stores the respondent's name. |
| varEmail | Text | Leave blank. Stores the respondent's email address. |
| varIsGuest | Boolean | Select **{!$GlobalConstant.False}**. The flow sets it to true for guest users. |

## Identify the Respondent

Add the elements that check whether the respondent is a guest or a logged-in customer, and that find the respondent's contact and account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e1358">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e1358 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e1358 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

Continue in the screen flow that you created. Logged-in customers have a contact and an account, so the flow reads them from the running user. Guests enter their name and email, and the flow looks for a contact with a matching email address.

1. Add and configure a Get Records element that gets the running user.
    1. After Start, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Get Records**.
    2. For Label, enter Get Running User, and for API Name, enter getUser.
    3. For Object, select **User**.
2. Filter the user records, and store the running user's data.
    1. Under Filter User Records, for Field select **User ID**, for Operator select **Equals**, and for Value select **User** | **User ID**.
        
        The value is `{!$User.Id}`.
    2. For How Many Records to Store, select **Only the first record**.
    3. For How to Store Record Data, select **Choose fields and let Salesforce do the rest**, and then select the **Contact ID**, **Account ID**, **User Type**, **Full Name**, and **Email** fields.
3. Add and configure a Decision element that checks whether the respondent is a guest.
    1. After the Get Running User element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Decision**.
    2. For Label, enter Is Guest User?, and for API Name, enter decIsGuest.
    3. For Outcome Label, enter Guest User, and for Outcome API Name, enter isGuest.
    4. Under Condition Requirements to Execute Outcome, for Resource select **User from Get Running User** | **User Type**, for Operator select **Equals**, and for Value enter Guest.
    5. Rename the Default Outcome to Logged-In Customer.
4. On the Guest User path, add a screen that collects the guest's name and email.
    1. On the Guest User path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Screen**.
    2. For Label, enter Your Details, and for API Name, enter scrGuestDetails.
    3. Under Configure Header, deselect **Show Header**. Under Configure Footer, for Previous select **Hide Previous**, for Next or Finish select **Use a standard label**, and for Pause select **Hide Pause**.
5. Add the intro text and input fields to the guest screen.
    1. Drag a **Display Text** component onto the canvas. For API Name, enter dtGuestIntro, and enter Tell us who you are in bold, followed by We use your email to connect your feedback to your account.
    2. Drag a **Text** component below the Display Text component. For Label, enter Your Name, for API Name, enter txtName, and select **Require**.
    3. Drag another **Text** component below the Your Name component. For Label, enter Your Email, for API Name, enter txtEmail, and select **Require**.
    4. For the Your Email component, expand **Validate Input**. For Formula Expression, enter REGEX({!txtEmail}, "^\[A-Za-z0-9.\_%+-\]+@\[A-Za-z0-9.-\]+\\\\.\[A-Za-z\]{2,}$"), and for Error Message, enter Please enter a valid email address.
        
        The validation checks the format only. It doesn't confirm that the address exists.
        
        ![Your Details screen with Your Name and Your Email fields in Flow Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_guest_details_screen.png)
6. After the Your Details screen, add an Assignment element that stores the guest's details.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Assignment**.
    2. For Label, enter Set Guest Details, and for API Name, enter asgGuestBasics.
    3. Set the values in the table. Click **\+ Add Assignment** to add each row.
        
          
        | Variable | Operator | Value |
        | --- | --- | --- |
        | varName | Equals | txtName (the Your Name component) |
        | varEmail | Equals | txtEmail (the Your Email component) |
        | varIsGuest | Equals | **{!$GlobalConstant.True}** |
7. After the Set Guest Details element, add a Get Records element that finds a contact with the guest's email address.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Get Records**.
    2. For Label, enter Find Contact By Email, and for API Name, enter getContactByEmail.
    3. For Object, select **Contact**.
    4. Under Filter Contact Records, for Field select **Email**, for Operator select **Equals**, and for Value select **txtEmail**.
    5. For How Many Records to Store, select **Only the first record**.
    6. For How to Store Record Data, select **Automatically store all fields**.
8. After the Find Contact By Email element, add a Decision element that checks whether the flow found a contact.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Decision**.
    2. For Label, enter Contact Found?, and for API Name, enter decContactFound.
    3. For Outcome Label, enter Contact Found, and for Outcome API Name, enter contactFound.
    4. Under Condition Requirements to Execute Outcome, for Resource select **Contact from Find Contact By Email**, for Operator select **Is Null**, and for Value select **False**.
    5. Rename the Default Outcome to No Contact.
        
        The No Contact path continues without an account. The feedback is still saved, with the respondent's name and email but no contact or account.
9. On the Contact Found path, add an Assignment element that stores the contact and account.
    1. On the Contact Found path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Assignment**.
    2. For Label, enter Use Matched Contact, and for API Name, enter asgFromContact.
    3. Set the values in the table.
        
          
        | Variable | Operator | Value |
        | --- | --- | --- |
        | varResolvedContactId | Equals | Contact from Find Contact By Email > Contact ID |
        | varResolvedAccountId | Equals | Contact from Find Contact By Email > Account ID |
10. On the Logged-In Customer path, add an Assignment element that stores the customer's details.
    1. On the Logged-In Customer path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Assignment**.
    2. For Label, enter Set Member Details, and for API Name, enter asgMember.
    3. Set the values in the table.
        
          
        | Variable | Operator | Value |
        | --- | --- | --- |
        | varResolvedContactId | Equals | User from Get Running User > Contact ID |
        | varResolvedAccountId | Equals | User from Get Running User > Account ID |
        | varName | Equals | User from Get Running User > Full Name |
        | varEmail | Equals | User from Get Running User > Email |

## Find the Account Owner

Add the elements that find the account owner, who receives the follow-up task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e2259">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e2259 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e2259 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

Continue in the screen flow that you created. Add these elements after the Is Guest User? decision, where its paths come back together.

1. Add and configure a Decision element that checks whether the flow found an account.
    1. After the Is Guest User? decision, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Decision**.
    2. For Label, enter Has Account?, and for API Name, enter decHasAccount.
    3. For Outcome Label, enter Has Account, and for Outcome API Name, enter hasAccount.
    4. Under Condition Requirements to Execute Outcome, for Resource select **varResolvedAccountId**, for Operator select **Is Blank**, and for Value select **False**.
    5. Rename the Default Outcome to No Account.
        
        On the No Account path, the task stays assigned to the fallback owner.
2. On the Has Account path, add a Get Records element that gets the account.
    1. On the Has Account path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Get Records**.
    2. For Label, enter Get Account, and for API Name, enter getAccount.
    3. For Object, select **Account**. Under Filter Account Records, for Field select **Account ID**, for Operator select **Equals**, and for Value select **varResolvedAccountId**.
    4. For How Many Records to Store, select **Only the first record**. For How to Store Record Data, select **Choose fields and let Salesforce do the rest**, and then select the **Account ID**, **Owner ID**, and **Account Name** fields.
3. After the Get Account element, add a Get Records element that gets the account owner.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Get Records**.
    2. For Label, enter Get Account Owner, and for API Name, enter getOwner.
    3. For Object, select **User**. Under Filter User Records, for Field select **User ID**, for Operator select **Equals**, and for Value select **Account from Get Account** | **Owner ID**.
    4. For How Many Records to Store, select **Only the first record**. For How to Store Record Data, select **Choose fields and let Salesforce do the rest**, and then select the **User ID** and **Active** fields.
4. After the Get Account Owner element, add a Decision element that checks whether the owner is active.
    
    A task can't be assigned to an inactive user.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Decision**.
    2. For Label, enter Owner Active?, and for API Name, enter decOwnerActive.
    3. For Outcome Label, enter Owner Active, and for Outcome API Name, enter ownerActive.
    4. Under Condition Requirements to Execute Outcome, for Resource select **User from Get Account Owner** | **Active**, for Operator select **Equals**, and for Value select **{!$GlobalConstant.True}**.
    5. Rename the Default Outcome to Owner Inactive.
        
        On the Owner Inactive path, the task stays assigned to the fallback owner. Make sure the fallback owner is an active user.
5. On the Owner Active path, add an Assignment element that makes the account owner the task owner.
    1. On the Owner Active path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Assignment**.
    2. For Label, enter Use Account Owner, and for API Name, enter asgOwner.
    3. For Variable, select **varTaskOwnerId**, for Operator select **Equals**, and for Value select **Account from Get Account** | **Owner ID**.

## Build the Feedback Screen

Add the screen that collects the score and the comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e2701">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e2701 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e2701 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

Continue in the screen flow that you created. Add this screen after the Has Account? decision, where its paths come back together.

1. Add a Screen element.
    1. After the Has Account? decision, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Screen**.
    2. For Label, enter Share Your Feedback, and for API Name, enter scrFeedback.
    3. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)
        
        Important Keep the Next or Finish button visible. If you hide it, users can't submit the screen.
        
        Under Configure Header, deselect **Show Header**. Under Configure Footer, for Previous and for Next or Finish, select **Use a standard label**, and for Pause, select **Hide Pause**.
2. Add a Display Text component for the question.
    1. Drag a **Display Text** component onto the canvas.
    2. For API Name, enter dtFeedbackIntro, and enter How was your experience with us? in bold.
3. Add a Radio Buttons component for the score.
    
    Customers use this component to select one score from one to five. The score is required, so customers select a score before they submit the screen.
    
    1. Drag a **Radio Buttons** component below the Display Text component.
    2. For Label, enter Overall satisfaction, and for API Name, enter rbScore.
    3. For Data Type, select **Number**, and for Decimal Places, enter 0.
    4. For Choice, add the **ch1**, **ch2**, **ch3**, **ch4**, and **ch5** choices, in that order.
    5. Select **Require**.
4. Add a Long Text Area component for the comments.
    
    ![Share Your Feedback screen with five score choices and a Long Text Area for comments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_feedback_screen.png)
    
    1. Drag a **Long Text Area** component below the Radio Buttons component.
    2. For Label, enter Comments (optional), and for API Name, enter taComments.
    3. Leave **Require** deselected.

## Create the Records and Follow-Up Task

Create the feedback response and the follow-up task, with its formulas and text template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e2979">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e2979 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e2979 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

Continue in the screen flow that you created. The finished flow starts with Get Running User and Is Guest User?. Guests see the Your Details screen, and the flow looks for their contact. After Has Account? finds the account owner, the Share Your Feedback screen runs. Create Feedback Response saves the feedback, and Score Below Threshold? decides whether Create Follow-Up Task runs. The flow ends at the Thank You screen. Each Get Records and Create Records element has a fault path to the Something Went Wrong screen.

1. Add and configure a Create Records element that creates the feedback response.
    1. After the Share Your Feedback screen, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Create Records**.
    2. For Label, enter Create Feedback Response, and for API Name, enter crFeedback.
    3. For How to set record field values, select **Manually**.
    4. For Object, select **Feedback Response**.
    5. Under Set Field Values for the Feedback Response, set the fields in the table.
        
         
        | Field | Value |
        | --- | --- |
        | Score | rbScore (the Radio Buttons component) |
        | Account | varResolvedAccountId |
        | Contact | varResolvedContactId |
        | Comments | taComments (the Long Text Area component) |
        | Respondent Name | varName |
        | Respondent Email | varEmail |
        | Submitted By Guest | varIsGuest |
2. Create the formulas in the table.
    
    For each formula, click **New Resource**, select **Formula**, enter the values from the table, and then click **Done**. The formulas reference the score and the Create Feedback Response element, which you created earlier in this task.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201139e3192">API Name</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201139e3195">Data Type</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201139e3198">Formula</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3192 ">fxSubject</td>

                  <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3195 ">Text</td>

                  <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3198 "><kbd>"Follow up: low feedback score (" &amp; TEXT({!rbScore}) &amp;
                      "/5)"</kbd>. For a score of two, the task subject is <code>Follow up: low feedback
            score (2/5)</code>.</td>

                </tr>
                <tr class="">
                  <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3192 ">fxDueDate</td>

                  <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3195 ">Date</td>

                  <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3198 "><kbd>{!$Flow.CurrentDate} + 1</kbd>. The task is due the day after the
                    feedback is submitted.</td>

                </tr>
                <tr class="">
                  <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3192 ">fxTaskWhatId</td>

                  <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3195 ">Text</td>

                  <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3198 ">
                    <p><kbd>IF(ISBLANK({!varResolvedAccountId}), {!crFeedback},
                        {!varResolvedAccountId})</kbd>
                    </p>
                    <p style="margin-bottom:0;">The flow relates the task to the account when it finds one. Otherwise, it relates the task to
                      the feedback response.</p>
                  </td>

                </tr>
              </tbody>
            </table>
3. Create the text template that becomes the follow-up task's description.
    
    1. Click **New Resource**, and then select **Text Template**.
    2. For API Name, enter ttTaskDescription.
    3. For Body, select **View as Plain Text**, and then enter this text.
        
        ```
        A customer submitted a low feedback score via the Customer Feedback site.
        
        Score: {!rbScore}/5
        Respondent: {!varName} ({!varEmail})
        Submitted as guest: {!varIsGuest}
        Comments: {!taComments}
        
        Feedback Response Id: {!crFeedback}
        ```
    4. Click **Done**.
    
    The task description uses the values from the flow. For a guest who scored two with a comment, it reads like this:
    
    ```
    A customer submitted a low feedback score via the Customer Feedback site.
    
    Score: 2/5
    Respondent: Jordan Lee (jordan.lee@example.com)
    Submitted as guest: true
    Comments: The checkout page timed out twice.
    
    Feedback Response Id: FR-00042
    ```
4. Add a fault path to the Create Feedback Response element, and then add a screen that shows the error.
    
    ![Three-dots menu on the Create Feedback Response element with Add Fault Path selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_add_fault_path_menu.png)
    
    The fault path catches errors when the flow saves the records and shows the customer what went wrong.
    
    1. On the Create Feedback Response element, click the three dots, and then click **Add Fault Path**.
    2. On the fault path, add a Screen element. For Label, enter Something Went Wrong, and for API Name, enter scrError.
    3. Under Configure Footer, for Previous select **Hide Previous**, and for Next or Finish select **Use a standard label**.
    4. Drag a **Display Text** component onto the screen. For API Name, enter dtError.
    5. Enter Sorry, we could not save your feedback. Please try again later. On a new line, enter Details: , and then in the Insert a resource field, select **Running Flow Interview** | **Fault Message**.
5. Add fault paths to the Get Running User, Find Contact By Email, Get Account, and Get Account Owner elements.
    1. On each element, click the three dots, and then click **Add Fault Path**.
    2. On the fault path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), select **Connect to element**, and then select **Something Went Wrong**.
6. After the Create Feedback Response element, add and configure a Decision element.
    
    This step checks whether the score is low enough to need a follow-up.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Decision**.
    2. For Label, enter Score Below Threshold?, and for API Name, enter decLowScore.
    3. For Outcome Label, enter Low Score, and for Outcome API Name, enter lowScore.
    4. Under Condition Requirements to Execute Outcome, for Resource select **rbScore**, for Operator select **Less Than**, and for Value select **varThreshold**.
    5. Rename the Default Outcome to No Follow-Up.
        
        The No Follow-Up path goes straight to the Thank You screen.
7. On the Low Score path, add and configure a Create Records element that creates the follow-up task.
    1. On the Low Score path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Create Records**.
    2. For Label, enter Create Follow-Up Task, and for API Name, enter crFollowUpTask.
    3. For How Many Records to Create, select **One**. For How to Set the Record Fields, select **Manually**. For Object, select **Task**.
    4. Under Set Field Values for the Task, set the fields in the table.
        
         
        | Field | Value |
        | --- | --- |
        | Assigned To ID | varTaskOwnerId |
        | Related To ID | fxTaskWhatId |
        | Name ID | varResolvedContactId |
        | Subject | fxSubject |
        | Priority | High |
        | Status | Not Started |
        | Due Date Only | fxDueDate |
        | Description | ttTaskDescription |
    5. Add a fault path to the Create Follow-Up Task element. On the fault path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), select **Connect to element**, and then select **Something Went Wrong**.
8. After the Score Below Threshold? decision, add a screen that thanks the customer.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Screen**.
    2. For Label, enter Thank You, and for API Name, enter scrThankYou.
    3. Under Configure Header, deselect **Show Header**. Under Configure Footer, for Previous select **Hide Previous**, and for Next or Finish select **Use a standard label**.
    4. Drag a **Display Text** component onto the screen. For API Name, enter dtThanks. Enter Thank you, , insert the **varName** resource, and then enter ! in bold. On a new line, enter Your feedback has been received.

## Set How the Flow Runs and Activate It

Set how the flow runs, test it, and activate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e3820">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3820 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e3820 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

Continue in the screen flow that you created. You set up the records, formulas, and follow-up task in the previous task.

1. Save the flow, and set how it runs.
    1. Click **Save**. For Flow Label, enter Customer Feedback, and for Flow API Name, enter Customer\_Feedback.
    2. Click **Show Advanced**.
    3. For How to Run the Flow, select **System Context Without Sharing—Access All Data**.
        
        Guests and Customer Community users can't read account owners or create tasks. In system context, the flow can find the account owner and create the task for them. The flow only creates records. It doesn't show customers any other records.
    4. From Setup go to Process Automation | Flows. Scroll to the Customer Feedback flow, click more actions, and then select **Edit Access**. Select **Override default behavior and restrict access to enabled profiles or permission sets**.
    5. Add the profile that the logged in user is a part of into Enabled Profiles.
        
        ![Edit Access dialog with Override default behavior selected and Enabled Profiles set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_edit_acces.png)
        
        Guest users can't have the Run Flows permission. Without this setting, the site hides the Flow component from guests, even when the guest user profile has access to the flow.
    6. Click **Save**.
2. Test and activate the flow.
    
    1. Click **Debug**, and run the flow with a score of two.
        
        ![Debug results showing the feedback response and the follow-up task.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_debug_results.png)
        
        The flow creates a feedback response and a high-priority follow-up task that's due tomorrow.
    2. Click **Activate**.
    
    The flow is ready to add to a site. Next, give guests and customers access to it.

## Give Guests and Customers Access to the Flow

Give the site's guest user profile, your logged-in customers, and your internal users access to the flow and the Feedback Response object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e4016">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4016 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4016 ">Manage Flow</td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e4047">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4047 ">To assign permission sets to users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4047 ">Assign Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4047 ">To edit profiles and permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4047 ">Manage Profiles and Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4047 ">To create and set up an Experience Cloud site and its pages:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4047 ">Create and Set Up Experiences</td>

            </tr>
          </tbody>
        </table>

An Experience Cloud site exists. Logged-in customers need an external user license, such as Customer Community Plus, and their profile is a site member. Guests don't need a paid license.

Because the flow restricts access to enabled profiles and permission sets, every user who runs it needs explicit access, including administrators.

1. Set the default owner of guest records.
    
    Salesforce assigns the records that guests create to the site's default record owner. Set this to an active internal user, such as your admin.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**. Next to your site, click **Workspaces**, and then click **Administration**.
    2. Click **Preferences**. Under Record Ownership, set the Default Owner to an active internal user, and then click **Save**.
2. Give the guest user profile access.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**. Next to your site, click **Builder**.
    2. Click **Settings**, click **General**, and then click the guest user profile link.
    3. In the profile, in the Enabled Flow Access related list, click **Edit**, add **Customer\_Feedback**, and then click **Save**.
    4. In Custom Object Permissions, click **Edit**. For Feedback Responses, select **Read** and **Create**, and then click **Save**.
        
        Guest user profiles grant only Read and Create access to custom objects.
    5. Under Field-Level Security, click **View** next to Feedback Response, click **Edit**, and give Read and Edit access to the fields. Give Follow-Up Required Read access only. Click **Save**.
3. Create a permission set for logged-in customers.
    1. From Setup, in the Quick Find box, enter Permission Sets, select **Permission Sets**, and then click **New**.
    2. For Label, enter Feedback Flow Access. For License, select **\--None--**, and then click **Save**.
    3. On the Permission Sets page for Feedback Flow Access, under Apps, click **Flow Access**, click **Edit**, add **Customer\_Feedback**, and then click **Save**.
    4. On the Permission Sets page for Feedback Flow Access, under Apps,click **Object Settings**, click **Feedback Responses**, and then click **Edit**. Select **Read** and **Create**, give Read and Edit access to the fields, and then click **Save**.
    5. Click **Manage Assignments**, and assign the permission set to your logged-in customers.
4. Add the customer profiles as site members.
    
    A user can log in to a site only if their profile, or one of their permission sets, is a site member. This is true even when the user has a valid community license.
    
    1. In Setup | Digital Experiences | All Sites | In Workspaces, go to **Administration** > **Members**.
    2. In **Select Profiles**, use the search box to filter to your customer profiles, such as Customer Community Plus. Move the profiles that log in to **Selected Profiles**. Salesforce adds System Administrator automatically.
    3. Click **Save**.
5. Give your administrators and support managers access to the flow and the Feedback Response object.
    
    Add Customer\_Feedback to the Flow Access of a permission set that your administrators and support managers have, and give it full access to the Feedback Response object. In this example, the Feedback Response Admin permission set does both.

## Add the Flow to an Experience Cloud Site

Add the flow to a page on your Experience Cloud site so customers can submit feedback.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201139e4415">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4415 ">To add a Flow component to an Experience Cloud site page:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201139e4415 ">Create and Set Up Experiences</td>

            </tr>
          </tbody>
        </table>

Learn more in [Add a Screen Flow to an Authenticated Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_community.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**. Next to your site, click **Builder**.
2. Open the page where customers give feedback, such as **Home**.
3. Click **Components**, and then drag the **Flow** component onto the page.
4. In the Flow component properties, for Flow, select **Customer Feedback**.
    
    ![Flow component properties in Experience Builder with Customer Feedback selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_flow_component_properties.png)
5. Set who can see the page.
    1. For a site that guests can use, click **Settings**, click **General**, and then under Public Access, select **Guest users can see and interact with the site without logging in**.
    2. For a site that only logged-in customers use, leave **Guest users can see and interact with the site without logging in** deselected. Then, in **Page Properties**, set the page access to **Requires Login**. Guests are redirected to the login page.
6. Click **Publish**, and then click **Publish** again to confirm. You receive an email when publishing is complete.
7. Test each scenario in a private browser window.
    
    Then check the results in the App Launcher, the account's Feedback Responses related list, and the account owner's tasks.
    
      
    | Scenario | Steps | Expected Result |
    | --- | --- | --- |
    | Guest with a known contact and a low score | Open the site, enter an existing contact's name and email, and select two. | The flow links the Feedback Response to the contact and the account. The flow creates a high-priority task for the account owner, due tomorrow. |
    | Guest with an unknown email and a low score | Enter an email that doesn't match any contact, and select one. | The flow creates the Feedback Response without an account or contact. It assigns the task to the fallback owner and links it to the Feedback Response. |
    | Guest with a high score | Select five. | The flow creates the Feedback Response but no task. |
    | Logged-in customer | Log in to the site and send feedback with a score of two. | The flow skips the Your Details screen. The flow links the feedback to the customer's contact and account, and it creates a task for the account owner. |
    
    ![Feedback Responses related list on a test account showing the new record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_customer_feedback_account_feedback_responses.png)
    
    The flow creates the feedback responses and tasks that the table describes. Delete the test records when you finish testing.

Monitor the feedback in the Feedback Responses object. To match your business process, change the threshold for creating follow-up tasks or change how the task owner is assigned.