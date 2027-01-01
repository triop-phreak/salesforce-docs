---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60d1dd8dadb84c79667f4b714a8779a8907a328e2d8941f85a9e6673c7cf708e
title: Add a Milestone to an Entitlement Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_milestone_adding_sla.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_milestone_adding_sla.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80f0a8caf2a4faf7744fa3849a13f6e86962545a837731c4e68800a7cb5866b3
description: Add milestones to entitlement processes to define required steps in your support process.
products:
  - Service Cloud
release: "264"
---
# Add a Milestone to an Entitlement Process

Add milestones to entitlement processes to define required steps in your support process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95086e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95086e60 ">To add milestones to entitlement processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95086e60 ">Manage Entitlements</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Entitlement Processes in the Quick Find box, then select **Entitlement Processes**.
2. Click the name of an entitlement process.
3. If you’re using versioning, click the name of the entitlement process again under Entitlement Process Versions.
4. Click **New** on the Milestones related list.
5. Choose the milestone.
6. In Time Trigger (Minutes), enter the number of minutes in which users must complete the milestone before it triggers an action.
    
    Or, if you’d like the trigger time for the milestone to be calculated dynamically based on the milestone type and properties of the case or work order, click **Enable Apex Class for the Time Trigger (Minutes)**.
    
    You must have a custom Apex class that implements the `Support.MilestoneTriggerTimeCalculator` Apex interface to use this option.
    
    .
7. If you selected **Enable Apex Class for the Time Trigger (Minutes)**, use the lookup to specify an Apex class for the dynamically calculated milestone.
8. Choose when the milestone starts:
    
      
    | Select | To | Use If |
    | --- | --- | --- |
    | Milestone Criteria | Calculate the milestone Target Date when the milestone is applied to a support record (matches the record criteria). | A milestone’s Target Date is based on when it’s applied to a record. Use if the milestone is recurring. An entitlement process usually starts when the record is created, but its milestones aren’t always applied right away. |
    | Entitlement Process | Calculate the milestone Target Date when the entitlement process starts (by default, when a support record is created). | A milestone's Target Date is based on the start of the entitlement process. For example, first response and resolution times on a case always calculate their Target Date when the entitlement process starts. |
9. Optionally, select the business hours that you want to apply to the Target Date calculation for this milestone. If you don’t specify business hours for the milestone, then the Entitlement Process business hours are used. If neither are specified, then the business hours on the case or work order are used.
10. Specify the order in which Salesforce should process the milestones. This applies to situations where a support record matches the criteria of multiple milestones at the same time.
11. Enter the criteria a record must match for the milestone to apply to it:
    
    - Choose criteria are met and select the filter criteria that a record must meet for a milestone to apply to it. For example, set a case filter to Priority equals High if you want the milestone to apply to cases with the Priority field marked High.
        
        Choose formula evaluates to true and enter a formula that returns a value of “True” or “False.” Salesforce triggers the rule if the formula returns “True.”
    - Choose formula evaluates to true and enter a formula that returns a value of “True” or “False.” The milestone applies to records if the formula returns “True.” For example, the formula `(Case: Priority equals High) AND (Case: Case Origin equals Email, Web)` applies the milestone to cases where the Priority field is High and the Case Origin field is marked Email or Web. You can’t use the Case Owner field in formulas.
12. Click **Save**.

Milestones are measured in minutes and seconds, but their start and end times are only accurate to the minute. For example, suppose a milestone is triggered at 11:10:40 a.m. and the time to complete the milestone is 10 minutes. In this case, the milestone target time is 11:20:00 am, not 11:20:40. As a result, the remaining time for the support rep to complete the milestone is 9 minutes and 20 seconds, not the full 10 minutes.

Whether you lose any seconds depends on how you've set up your business hours. If your business hours are 24/7, you don't lose any seconds. However, if your business hours aren't 24/7, or if you've defined holidays, some seconds may be lost.

#### See Also

- [Milestone Statuses](https://help.salesforce.com/s/articleView?id=service.entitlements_milestones_statuses.htm&release=264.0.0&type=5 "Milestones on support records display one of three statuses.")
- [Milestone Actions](https://help.salesforce.com/s/articleView?id=service.entitlements_milestones_actions_overview.htm&release=264.0.0&type=5 "Milestone actions are time-dependent workflow actions that occur on milestones in an entitlement process. Actions can be added to milestones after the milestone is added to an entitlement process.")