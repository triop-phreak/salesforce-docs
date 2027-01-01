---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a961f43aba2d79eb4fdad4c0722160e51764856b952e3fd9987dfa12f6e80c81
title: Configure Fulfillment Step Jeopardy Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_fulfillment_step_jeopardy_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_fulfillment_step_jeopardy_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2faa70d24402df31015e4cffbe139dbe937afc2110bafb2908651f774e6bb25e
description: Configure the rules that determine when a fulfillment step is considered to be in jeopardy, and when it's considered late.
products:
  - Revenue Cloud
release: "264"
---
# Configure Fulfillment Step Jeopardy Rules

Configure the rules that determine when a fulfillment step is considered to be in jeopardy, and when it's considered late.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182297e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182297e63 ">To configure fulfillment step jeopardy rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182297e63 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Fallout and SLA Settings and select it.
2. In the Service Level Agreement section, click **Configure**.
3. Click **New**.
4. In the Estimated Duration and Estimated Duration Unit fields, enter the time that you expect the step to take.
5. In the Jeopardy Threshold and Jeopardy Threshold Unit fields, enter the amount of time before the estimated duration is complete that the step is in jeopardy of running late. For example, if the estimated duration is ten minutes and you enter two minutes as the jeopardy threshold, the step is in jeopardy after running for eight minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Because the jeopardy threshold counts back from the estimated duration, make sure that the jeopardy threshold is less than the estimated duration.
6. Optional: To specify callouts that the rule applies to, enter an integration definition in the Integration Definition field. If you leave the Integration Definition field blank, then the rule applies to all callouts.
7. Optional: To specify manual tasks or auto tasks that the rule applies to, enter a flow definition in the Flow Definition field. If you leave the Flow Definition field blank, then the rule applies to all manual tasks and auto tasks.
8. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Let's say there's a manual task to check the credit of a customer. You set the Estimated Duration to 3 hours. Then you set the Jeopardy Threshold to 30 minutes. If the step isn’t completed within 2.5 hours after it starts, the task is considered in jeopardy.

To see the status of the fulfillment step, check the orchestration plan for the order. To learn more about monitoring your orchestration plans, see [Monitor Fulfillment During Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_fulfillment_plan_actions_and_information.htm&release=264.0.0&type=5 "Act on steps or learn more about how the fulfillment process is progressing directly from the orchestration plan.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important If you edit an existing fulfillment step jeopardy rule, you must refresh the Fulfillment Step Jeopardy Rule Entries decision table for the changes to take effect.

#### See Also

- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)
- [Refresh a Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_refresh.htm&type=5&language=en_US)