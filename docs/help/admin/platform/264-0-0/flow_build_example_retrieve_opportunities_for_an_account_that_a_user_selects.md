---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeacca5839a9cfce408857a62641ffee0e6b7ade8c5c25391eb58a030b49ff34
title: Retrieve Opportunities for a Selected Account Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_example_retrieve_opportunities_for_an_account_that_a_user_selects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_example_retrieve_opportunities_for_an_account_that_a_user_selects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f80b5c7439a8fff13bcc9161fd303cc55b88a4a2642661b4a3098c6e200f6cc6
description: This example creates a screen flow that lets users select an account, trigger a flow to retrieve related opportunities, and instantly display the results in a table—all within a single screen.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Retrieve Opportunities for a Selected Account Example

This example creates a screen flow that lets users select an account, trigger a flow to retrieve related opportunities, and instantly display the results in a table—all within a single screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d231197e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231197e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231197e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

1. Create an Autolaunched flow.
    
    1. In the Automation app, click **New**.
    2. Click **Autolaunched**.
    3. Click **Autolaunched (No Trigger)**.
    4. Click **Create**.
    
    The new autolaunched flow opens in Flow Builder.
2. To configure the autolaunched flow to retrieve all the Opportunity records associated with an Account record and save the Opportunity records to a record collection variable, create three variables:
    1. inputAccountId—A Text variable available for input.
    2. inputAccountIds—A Text collection variable available for input.
    3. outputOpps—A Record collection variable of Opportunity objects available for output.
3. Add a Get Records element to the flow with these values.
    - Label—Get Opportunities
    - API Name—Get\_Opportunities
    - Object—Opportunity
    - Condition Requirements—Any Condition Is Met (OR)
    - Conditions—AccountID **Equals** {!inputAccountId} OR AccountId **In** {!inputAccountIds}
    - How Many Records to Store—All records
    - How To Store Record Data—Automatically store all fields
4. Add an Assignment element to the flow with these values.
    
    - Label—Output Opportunities
    - API Name—Output\_Opportunities
    - Set Variable Values—outputOpps **Equals** {!Get\_Opportunities}
    
    ![Autolaunched flow with a Get Records and Assignment element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_action_button_example_autolaunched_flow.png)
5. In Flow Builder, create a screen flow.
6. Add a Screen element to the flow, and then add a Lookup component to the Screen element.
7. To retrieve the Account IDs of the accounts that the user selects, configure the Lookup component with these values.
    - API Name—lookupAccount
    - Field API Name—AccountId
    - Label—Account
    - Object API Name—Opportunity
    - Maximum Selections—50
8. Add an Action Button component to the Screen element.
9. To run the autolaunched flow that you created in a previous step with the IDs of the records that the user selects as input, configure the Action Button component with these values.
    - API Name—getOppsButton
    - Label—Get Opportunities
    - Action—Auto\_Get\_Opps
    - Action Label—Autolaunched Get Opps
    - Action API Name—Autolaunched\_Get\_Opps
    - inputAccountId—{!lookupAccount.recordId}
    - inputAccountIds—{!lookupAccount.recordIds}
10. Add a Data Table component to the Screen element.
11. To display the list of Opportunity records returned by the Action Button component, configure the Data Table component with these values.
    - API Name—dtOpps
    - Label—Opportunities for Selected Accounts
    - Use Label as the table title—Selected
    - Source Collection—{!Autolaunched\_Get\_Opps.Results.outputOpps}
    - Configure Columns—**Name**, **Stage**, and **Amount**
12. In the screen element, click **Done**.
    
    ![Screen flow to retrieve opportunities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_action_button_example_screen_flow.png)
13. Save and run the flow.
    
    ![Screen flow to retrieve opportunities at runtime](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_action_button_example_screen_flow_runtime.png)