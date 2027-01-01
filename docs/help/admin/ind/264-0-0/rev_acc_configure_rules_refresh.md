---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df0153bc8b95b8c3cda47a090600a28ffb19dfd3136e66f1099e5045077ed80d
title: Configure Rules Refresh Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_configure_rules_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_configure_rules_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24b2bb0c1f5f416a8ad8a69df8bc0df8aeb2507d5e06277c53a8c98dc46f21a2
description: Make refresh flows available to users, set refresh schedules, and customize rule filters, selection screens, and error handling.
products:
  - Revenue Cloud
release: "264"
---
# Configure Rules Refresh Components

Make refresh flows available to users, set refresh schedules, and customize rule filters, selection screens, and error handling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d171483e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171483e79 ">To edit and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171483e79 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171483e79 ">To activate schedule-triggered flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171483e79 ">Manage Flow AND View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171483e79 ">To configure Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171483e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Install the rules refresh bundles that you want to use. Make flow changes in a sandbox and save a new version before customizing an installed flow. Confirm that the rules to refresh are active.

Each bundle includes a screen flow for on-demand refresh and a scheduled-trigger flow for automatic refresh. All flows ship in the inactive state. Activate only the flows that you plan to use.

Test the configured flow before making it available to users. A Refresh Submitted screen confirms submission, but it doesn’t confirm refresh completion. Confirm that the rules finish refreshing before relying on changed source data.

## Activate the Refresh Flows

Activate a screen flow when users choose rules to refresh. Activate a scheduled flow only after reviewing its schedule.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select the installed flow for the ruleset that you want to refresh. These flow names identify the screen and schedule flow options.
    
      
    | Ruleset | Screen Flow | Scheduled Flow |
    | --- | --- | --- |
    | Pricing | Refresh Pricing Rules Based on User Selection | Refresh Pricing Rules Based on Schedule |
    | Product Qualification | Refresh Product Qualification Rules Based on User Selection | Refresh Product Qualification Rules Based on Schedule |
    | Rating | Refresh Rating Rules Based on User Selection | Refresh Rating Rules Based on Schedule |
3. For a scheduled flow, review and [set the schedule](https://help.salesforce.com/s/articleView?id=ind.rev_acc_configure_rules_refresh.htm&release=264.0.0&type=5 "Each installed scheduled-trigger flow has a daily schedule at 12:30 AM by default. Review the time shown in your org before activation.") before activating it.
4. Activate the flow version that you plan to use.

## Add a Refresh Screen Flow to a Lightning Page

After you activate a screen flow, configure a Lightning page that the users who refresh rules can access.

1. [Add the screen flow to a Lightning page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&type=5&language=en_US) by using the standard Flow component.
2. Select the flow for the ruleset managed from that page.
3. Open the activated page as a user who needs the refresh flow and verify that the flow starts.

If a Lightning page doesn't fit your app, you can create a custom tab pointing to the flow URL, add the flow as a Utility Bar Item in your app for quick access, or embed an App Page with other admin tools.

## Set the Rules Refresh Schedule

Each installed scheduled-trigger flow has a daily schedule at 12:30 AM by default. Review the time shown in your org before activation.

1. Open the scheduled flow for pricing, product qualification, or rating in Flow Builder.
2. Configure the Start element by using [Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&type=5&language=en_US).
3. Set the start date, start time, and frequency.
    
    The supported frequencies are once, daily, and weekly. Use a weekly refresh when rules change occasionally. Leave the scheduled flow inactive and use the screen flow when on-demand refresh is sufficient. If you activate all three flows to run automatically, consider staggering their start times by 30 minutes. Choose off-peak times and avoid overlap with other heavy jobs.
4. Save and [activate the configured version](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US).

Monitor the flow from Scheduled Jobs in Setup and confirm the refresh result after its first run.

## Select the Rules a Flow Refreshes

The refresh bundle filters the rules to refresh based on the usage types and their status. Update both flows when on-demand and scheduled refresh need the same scope.

![Usage Types in the Get Pricing Rules Element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_rules_flow_refreshes.png)

1. Open the flow in Flow Builder and save it as a new version.
2. Open the Get Records element for the ruleset and edit its filter conditions. Use these element labels and default usage types to locate the filter.
    
       
    | Ruleset | Flow Type | Get Records Element | Default Usage Types |
    | --- | --- | --- | --- |
    | Pricing | Screen Flow | Get Active Pricing Rules | PricingDiscovery |
    |   | Scheduled | Get Pricing Rules | DefaultPricing |
    | Product qualification | Screen Flow | Get Active Product Qualification Rules. | ProductQualification and ProductCategoryQualification |
    |   | Scheduled | Get Product Qualification Rules. | RevenueStandardTax and CatalogQualification |
    | Rating | Screen Flow | Get Active Rating Rules | DefaultRating |
    |   | Scheduled | Scheduled: Get Rating Rules | RatingDiscovery |
    
    Add a usage type only when its rules belong in your refresh process. Retain the filter for Active status.
3. Save your changes.
4. Test that the flow retrieves only the intended active rules, and then activate the tested version.

## Support Multiple Rule Selection

The installed rule selection tables use single selection, but you can change the screen flow's rule selection to multiple rows. This setting affects the specific-rules option, not the option that refreshes all active rules.

1. Open the screen flow and then save it as a new version.
2. Open the screen where users select specific rules.
    
    ![Select Pricing Rules Element in screen flow to refresh rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_rules_configure_rows.png)
3. Select the Data Table component and then expand Configure Rows.
    
    The Data Table component API names are SelectPricingRulestoRefresh for pricing, IndividualDTs for product qualification, and SelectRatingRulestoRefresh for rating.
4. Select **Multiple**.
    
    In flow metadata, the change is from SINGLE\_SELECT to MULTI\_SELECT.
5. Save your changes.
6. Test with more than one selected rule, and then activate the tested version.

Make sure that the flow submits a refresh for every selected rule, not only the first row.

## Change the Rule Selection Table Columns

Add or change columns to help users identify which rules to refresh. The selection tables show Name, Usage Type, Last Refreshed, and Status by default.

![Configure Columns in Select Pricing Rules Element in screen flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_rules_configure_columns.png)

1. Open the screen flow, and then save it as a new version.
2. Open the screen where users select specific rules.
3. Select the Data Table component and then expand Configure Columns.
    
    The Data Table component API names are SelectPricingRulestoRefresh for pricing, IndividualDTs for product qualification, and SelectRatingRulestoRefresh for rating.
4. Click **Add column**, and then specify the source field name.
    
    Make sure that the Get Records element retrieves any fields added to the table. In flow metadata, the column definitions are stored in the columns configuration.
5. Save your changes.
6. Test the shown values and column labels, and then activate the tested version.

Test the table on the Lightning page. Keep only the columns that support rule selection.

## Customize Labels in Select Refresh Mode Screen

Change headings, choices, and radio buttons to match your rule refresh process.

![Select Refresh Mode Screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_refresh_rules_radiobuttons.png)

Customize the headings, radio buttons, and footer in the Select Refresh Mode screen.

   
| UI Element | Component | API Name in the Flow | How to customize the Element |
| --- | --- | --- | --- |
| Headings and Subheadings | Display Text | RefreshPricingRulesHeading RefreshProductQualificationRulesHeading RefreshRatingRulesHeading | [Configure Display Text](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_display_text.htm&type=5&language=en_US) |
| All-rules and specific-rules options | Radio Buttons | Refresh\_Mode | [Configure Radio Buttons](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_radio.htm&type=5&language=en_US) |
| Next or Finish buttons | Footer | Select\_Refresh\_Mode | [Configure Footer](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_flows_configuring_screens.htm&type=5&language=en_US) |

## Customize Labels in the Refresh Submitted Screen

Update the submission text to match your rule refresh process.

![Refresh Submitted Screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_refresh_rules_submitted.png)

Configure the Display Text component RefreshSubmittedMessage in the Refresh Submitted screen.

   
| UI Element | Component | API Name in the Flow | How to customize the Element |
| --- | --- | --- | --- |
| Submission confirmation | Display Text | RefreshSubmittedMessage | [Configure Display Text](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_display_text.htm&type=5&language=en_US) |

## Customize the Message in the Refresh Failed Screen

Update the refresh failure message to match your rule refresh process.

Configure the Display Text component Flt\_ErrorMessage in the Refresh Failed screen.

   
| UI Element | Component | API Name in the Flow | How to customize the Element |
| --- | --- | --- | --- |
| Refresh Failure message | Display Text | Flt\_ErrorMessage | [Configure Display Text](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_display_text.htm&type=5&language=en_US) |