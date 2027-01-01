---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17feb2bbc4842b9b496d334806adc89f99afea84c2a6665d57e7545635e1ba6b
title: Action Plans in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da9c5c3e8705e54ace049bf334baf32baa0a3a2ac432e94841f7afff6cc93b94
description: Capture repeatable business processes, such as asset maintenance, order delivery, and warranty claim processing, in reusable task templates.
products:
  - Manufacturing
release: "264"
---
# Action Plans in Manufacturing Cloud

Capture repeatable business processes, such as asset maintenance, order delivery, and warranty claim processing, in reusable task templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Use Case

Manufacturing teams often repeat the same task sequences when they onboard distributors, service assets, or close cases. When the steps aren't standardized, tasks can be missed and ownership can be unclear. Action Plans let teams create reusable templates for a target object and generate a plan for a specific record. Each task's priority, duration, and assignment carry over automatically.

**Impact**: Give teams reusable task templates tied to business records so they complete repeatable work consistently and on time.

## Key Features

Action Plans give you the building blocks to standardize and reuse task sequences:

- Reusable templates: Capture a recurring task sequence once — like the steps to onboard a new distributor — and reuse it across every matching record.
- Target context: Tie each template to a target object and each plan to a specific record, so a Case template generates the right follow-up tasks on an individual closed case.
- Task details: Set a priority, completion window, and assignee (user, queue, or plan creator) for every task, so ownership and deadlines are clear from the start.
- Carried-over settings: When you generate a plan from a template, task priority, duration, and assignments carry over automatically — no manual re-entry.

## Action Plan Configuration Samples

The following table outlines the standardized business processes and task sequences for various target objects within Manufacturing Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29892e101">Target Object </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29892e104">purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29892e107">Tasks</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e101 ">Account</td>

            <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e104 ">Onboard distributors</td>

            <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e107 "><a name="mfg_action_plans__ul_rst_d3j_zbc"><!-- --></a>
              <ul id="mfg_action_plans__ul_rst_d3j_zbc">
                <li>Update registration details</li>

                <li>Verify shipping address</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e101 ">Asset Milestone</td>

            <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e104 ">Complete a five-year service milestone</td>

            <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e107 "><a name="mfg_action_plans__ul_bpl_23j_zbc"><!-- --></a>
              <ul id="mfg_action_plans__ul_bpl_23j_zbc">
                <li>Send a reminder email to the customer about periodic checkup</li>

                <li>Renew the asset’s warranty</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e101 ">Case</td>

            <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e104 ">Complete post-closure follow-up</td>

            <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e107 "><a name="mfg_action_plans__ul_vdj_f3j_zbc"><!-- --></a>
              <ul id="mfg_action_plans__ul_vdj_f3j_zbc">
                <li>Send a survey to customers to gather feedback on their experience</li>

                <li>Create a knowledge article to share information with other customer service
                  representatives</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e101 ">Lead</td>

            <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e104 ">Follow up with a new lead </td>

            <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d29892e107 "><a name="mfg_action_plans__ul_ijd_g3j_zbc"><!-- --></a>
              <ul id="mfg_action_plans__ul_ijd_g3j_zbc">
                <li>Schedule regular follow-up calls</li>

                <li>Share targeted ads with leads to improve customer conversion</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To learn how to enable action plans in your org, see [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&language=en_US&type=5).