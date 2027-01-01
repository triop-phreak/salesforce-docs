---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406d33c26980cfc329ae36a1e900141383128990b7a40b51b025033b4302e04a
title: Use a Screen Flow as a Cadence Builder Classic Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_cadences_create_screen_flow_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_create_screen_flow_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d73d6c073f2439372e4368a586f9dc771f8aa49561dcd1714dd3c937aeddb1d
description: In Cadence Builder Classic, you can specify a screen flow as a cadence step. Use screen flow steps to let reps create a case, event, or task or to perform another action. The screen flow runs when the sales rep initiates the step for a target from their Work Queue or the Sales Engagement component on target records. Use the Cadence Step Flow process type to create screen flows for cadence steps, or use the included flow templates.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Use a Screen Flow as a Cadence Builder Classic Step

In Cadence Builder Classic, you can specify a screen flow as a cadence step. Use screen flow steps to let reps create a case, event, or task or to perform another action. The screen flow runs when the sales rep initiates the step for a target from their Work Queue or the Sales Engagement component on target records. Use the Cadence Step Flow process type to create screen flows for cadence steps, or use the included flow templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178963e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178963e80 ">To create sales cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178963e80 ">
              <p>High Velocity Sales Cadence Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">High Velocity Sales Cadence Creator
                Included</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Cadence Builder, to add a step, click the + icon. Then click **Action**.
2. Click **Screen Flow**.
3. Choose a screen flow from the list.
    
    You can only create screen flow steps from flows based on the Cadence Step Flow process type.
4. Add a name and description for the step.
5. Optionally, add a separate flow to run when targets complete the step. These flows must be based on the Cadence Autolaunched Flow process type.
6. Click **Save**.

With Sales Engagement, three cadence screen flow templates are included in Flow Builder.

- Create a Case
- Create a Task
- Create an Event

To use a flow template, first clone it. Use the clone in cadences. You can also modify the clone if needed.