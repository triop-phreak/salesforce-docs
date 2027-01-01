---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01472a82047b64fa287e04caf7436a61a3b855026ac8431224ab49d8bf73a55c
title: Add Goals to a Marketing Program in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_programs_add_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_programs_add_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ded7f26220ee886511704b5d87a4a6bcbeaeff206a614f0bd1286adcd8709f5f
description: Marketing leaders such as CMOs, VPs, and directors add goals at higher planning levels. Marketing managers add and track goals on programs that they run.
products:
  - Marketing
release: "264"
---
# Add Goals to a Marketing Program in Marketing Planning and Operations

Marketing leaders such as CMOs, VPs, and directors add goals at higher planning levels. Marketing managers add and track goals on programs that they run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d83320e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83320e67 ">To add and manage goals on a program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83320e67 ">
              <p><span>Marketing Planning and Operations</span> Leader permission set
                group</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Marketing Planning and Operations</span> Specialist permission set
                group</p>
            </td>

          </tr>
        </tbody>
      </table>

Keep these key aspects in mind when adding goals to a marketing program:

 
| Area | Things to Keep in Mind |
| --- | --- |
| Goal basics and time frame | The goal's name identifies it, and its start and end dates set the period that it's measured over. When a goal rolls up to a parent goal, its dates fall within the parent goal's dates. |
| Goal hierarchy and rollup | A goal can roll up to a parent goal, so results aggregate up through the goal hierarchy. Each child goal's target can add up to the parent goal's target, without exceeding it. |
| Goal focus and indicator | A goal's type is the business pillar that it affects, such as revenue or retention. Its subtype is the specific indicator within that type, such as annual recurring revenue or churn rate. A child goal matches its parent goal's type and subtype. |
| Target value type | A goal tracks either a financial value or a number. Financial goals track monetary targets, such as revenue, bookings, or pipeline value. Number goals track counts such as leads, impressions, clicks, or customers. |
| Measurement and success rule | The measure type sets the unit that the goal tracks, such as customers or revenue. The rule type sets how progress reads: an At Least rule succeeds when actuals meet or exceed the target, and an At Most rule when they stay at or below it. Use At Most for cost or efficiency metrics, where lower is better. |

1. On the Goals tab of a marketing program, click **Add Goal**.
2. Enter the details of the goal and set its current stage.
3. Save the goal.
    
    The new goal appears on the program's Goals tab with its key details.
4. To edit a goal, click its name on the Goals tab.

After you add a goal, update its actual value to track its progress against the target. The actual value reflects the results achieved, such as leads captured or revenue earned. Update actuals manually or through an integration.

You update actual values only on a goal at the lowest level of a hierarchy. Those actuals roll up to the parent goals above it.

#### See Also

- [_Salesforce Help:_ How Marketing Goal Actuals Update and Roll Up](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_goals_actuals_calculation.htm&release=264.0.0&type=5 "Goal actuals update from the bottom up. When a campaign goal's actual value changes, that change rolls up to its parent goals on its own, keeping the totals current.")