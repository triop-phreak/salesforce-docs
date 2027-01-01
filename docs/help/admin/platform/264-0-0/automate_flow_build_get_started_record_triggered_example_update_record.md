---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b386108d3f3b9b77640b234e5d6d9c5140c3a931b004d52744eb878681c2d963
title: Create a Simple Before-Save Record-Triggered Flow That Updates a Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_get_started_record_triggered_example_update_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_example_update_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f822d220847b32f29f0cc7e84fdb3027e30c31fdb78be29a4202d20f974f96c
description: Learn how to build a before-save record-triggered flow that automatically updates an opportunity's name when it's created.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Simple Before-Save Record-Triggered Flow That Updates a Record

Learn how to build a before-save record-triggered flow that automatically updates an opportunity's name when it's created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30227e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_get_started_record_triggered_example_update_record__d2497e746">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30227e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30227e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Your company has a naming convention for opportunities, but sales reps forget to use it when they create opportunities. The inconsistent opportunity names make it hard for management to quickly scan the opportunities during audits. Create a before-save flow that updates the opportunity name automatically.

You want opportunity names to include the related account name, the amount, and the close date. For example, an opportunity name for the Acme account is `Acme - $10,000 - 5/15/2026`.

This example uses a before-save flow, which means it runs when someone clicks Save, but before Salesforce saves the record to the database.

## Create a Record-Triggered Flow

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    
    1. From the Automation Lightning app, click **New**. Select the **Triggered Automations** tile, and then select the **Record-Triggered Flow** tile.
    2. From Setup, click **New Flow**, select the **Triggered Automations** tile, and then select the **Record-Triggered Flow** tile.
    
    The Configure Start panel opens.

## Specify When Your Flow Runs

The Start element is where you tell your flow what to watch for. You want the flow to run when a user creates an opportunity, and only when the Amount field changes.

Set up when you want your flow to run.

1. On the Configure Start panel, for Object, select **Opportunity**.
    
    This step tells the flow to watch opportunity records.
2. For Trigger the Flow When, select **A record is created**.
    
    Don't set any conditions because you want this flow to run on all new opportunities.
3. For Optimize the Flow for, select the **Fast Field Updates** tile.
    
    This step creates a before-save flow, which is perfect for updating fields on the triggering record.

The start element looks like this:

![Start element with Fast Field Updates selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/before_save_example_start_element.png)

## Update the Opportunity Name

Create a formula resource to configure the name according to the company requirements. Use an assignment element to update the triggering opportunity.

1. Create a formula resource to create the name.
    
    1. To open the Toolbox, click the ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Formula**.
    3. For API Name, enter CreateOpportunityName.
    4. For Description, enter Creates an opportunity name that includes the related account's name, the opportunity's amount, and the opportunity's close date. Adds dashes between the different parts of the name.
    5. For Data Type, select **Text.**
        
        Select Text because the formula returns a text value.
    6. For Formula, click **Insert a resource**.
    7. Select **Triggering Opportunity** | **Account ID** | **Account Name**.
        
        If there are multiple options for Account ID, select the one with the arrow next to it, which indicates going to the next menu level.
    8. After the account name, enter & " - $" &TEXT and then add parentheses around `{!$Record.Amount}.`
        
        This step adds a dash after the account name, and $ before the opportunity amount. It also tells the flow to return the amount as text instead of currency, so it works with this text formula.
    9. Click **Insert a resource** | **Triggering Opportunity** | **Amount**.
    10. After the opportunity amount, enter & " - " &TEXT and then add parentheses around `{!$Record.CloseDate}`.
        
        This step adds a dash after the opportunity amount and tells the flow to return the close date as text instead of a date value. That way, it works with this text formula.
    11. Click **Insert a resource** | **Triggering Opportunity** | **Close Date**.
        
        The full formula looks like this: `{!$Record.Account.Name} & " | " &TEXT({!$Record.Amount}) & " | " &TEXT({!$Record.CloseDate})`.
    
    ![Formula resource that calculates the name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/before_save_example_formula_resource.png)
2. Add an assignment to set the name.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Assignment**.
        
        The Assignment panel opens.
    2. For Label, enter Set Opportunity Name.
        
        The API name auto-fills.
    3. For Description, enter Sets the opportunity name to the name created by the CreateOpportunityName formula.
    4. In the Set Variable Values section, for Variable, select **Triggering Opportunity** and then select **Name**.
    5. For Operator, select **Equals**.
    6. For Value, select the **CreateOpportunityName** formula resource.
        
        ![The configured assignment element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/before_save_example_assignment.png)

## Save the Flow

Save the record-triggered flow.

1. Click **Save**.
2. For Flow Label, enter Update New Opportunity Name.
    
    The Flow API name auto-fills.
3. For Description, enter Updates the name of new opportunities to include the account name, opportunity amount, and opportunity close date.
4. Click **Save**.

## Test and Activate Your Flow

Test your flow to make sure that it sets the correct name when you create an opportunity.

1. Create a test account and an opportunity to use for testing. Give the opportunity a sample name, such as test.
2. Run the flow debugger.
    1. Go back to your flow.
    2. Click **Debug**.
    3. For Opportunity, select your test opportunity.
    4. Click **Run**.
3. Review the debug log.
    - If the debug run finished without errors, go to the next step.
    - If the debug run had errors, fix the errors listed in the debug log.
4. Activate the flow.
    
    1. Click **Activate**.
    
    The flow is now active and automatically runs whenever a user creates an opportunity.
5. Create another test opportunity to make sure the flow works after activation.

## What's Next

You've built a before-save record-triggered flow that automatically updates an opportunity name to comply with your company naming policy.

You learned important new skills:

- Creating a before-save record-triggered flow.
- Using the Assignment element to assign values to a flow resource.
- Setting a field value on the new record with a reference to the triggering record.
- Creating a formula that builds an opportunity name from the triggering record and related record field values.