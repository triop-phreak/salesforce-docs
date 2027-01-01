---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f927d04757d9237b136cb01593d750d581f8734c6b11a02605a17635395df375
title: Review Pipeline Forecasts Against Forecast Quotas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_quotas_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_quotas_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d57ffcd73a15898e23e0cdceac42bca64ef0549ab6cc341707ad192c99002e9d
description: A forecast quota is the monthly or quarterly sales goal that’s assigned to a sales team member or territory. A manager’s quota equals the amount that the manager and team are expected to generate together. The quota rollup is done manually by users and managers, and revenue or quantity data can be used. If you have multiple types of forecasts enabled, each type maintains separate quota information.
products:
  - Sales Cloud
release: "264"
---
# Review Pipeline Forecasts Against Forecast Quotas

A forecast quota is the monthly or quarterly sales goal that’s assigned to a sales team member or territory. A manager’s quota equals the amount that the manager and team are expected to generate together. The quota rollup is done manually by users and managers, and revenue or quantity data can be used. If you have multiple types of forecasts enabled, each type maintains separate quota information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

A manager’s quota equals the amount that the manager and team are expected to generate together. The quota rollup is done manually by users and managers, and revenue or quantity data can be used. If you have multiple types of forecasts enabled, each type maintains separate quota information.

Quota data appears in these locations on the forecasts page.

- A column that contains quotas for a specific period. If your forecast includes product families or forecast groups, this column includes quotas for each product family or group
- A row that contains the percentages attained for a specific period in a specific forecast rollup.

Watch a brief video about how quotas and quota attainments work on the forecasts page.

## Show and Hide Quotas in Pipeline Forecasts

If your Salesforce admin has set up quotas, you can show or hide quota data so that your forecasts page shows you the information that you need. The quota information can be revenue or quantity, depending on the type of forecast that you’re using. If multiple forecast types are available, each type maintains separate quota information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26028e156">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26028e156 ">To show and hide quotas on the forecasts page:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26028e156 ">
                  <p>View All Forecasts</p>
                  <p>OR</p>
                  <p>Allow Forecasting</p>
                  <p style="margin-bottom:0;">OR</p>
                  <p style="margin-bottom:0;">Delegated forecast manager
                    status</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26028e156 ">To access role-based forecasts in Lightning Experience:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26028e156 ">View Roles and Role Hierarchy</td>

              </tr>
            </tbody>
          </table>

Quota data appears in these locations on the forecasts page.

- A column that contains quotas for a specific period. If your forecast includes product families or forecast groups, this column includes quotas for each product family or group
- A row that contains the percentages attained for a specific period in a specific forecast rollup.

Quota attainment progress bars use these colors:

- Grey: 0%
- Red: From 1% through 33%
- Orange: From 34% through 66%
- Green: 67% and above

1. Do one of the following.
    1. If you’re using Lightning Experience, click the gear in the upper right of the forecasts page.
    2. If you’re using Salesforce Classic, click **Display Options**.
2. To show your quota for each period, select **Show Quota Column**.
3. To show your quota attainment for a specific rollup in a selected period, select **Show Quota % Attainment**. The percentage and progress bar shown below each forecast indicates the proportion of the user’s quota that the forecast represents.

![Four forecast columns showing quota attainment percentage and progress bar below each amount](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_showing_hiding_quotas.png)

- In product family forecasts, sales managers can’t see their own quotas and quota attainment for individual product families. Only their total quota appears in the rollup table. For example, if three sales reps have combined quota amounts of $75,000 and their forecast manager has an individual quota of $30,000, the manager’s quota is $105,000.
- In forecast types based on opportunity revenue or quantity, the quota value shown in the month or quarter row is the quota input for that month or quarter. For example, if a manager's quota is input as $500 for February, $500 is shown as the quota for February. The quota value in the Total row is the sum of the month and quarter values.
- In forecast types based on opportunity with user role or territory with product family, and in the My Territory summary view, the quota value shown in the month or quarter row is the sum value. For example, if a manager’s quota is $500 for February, and their single subordinate’s quota for February is $500, the quota shown for February is $1000. The quota value in the Total row is the sum of all month or quarter values.
- You can edit direct subordinates’ quotas only (“Manage Quotas” permission required)—not your own.
- In territory forecasts, quotas can be assigned to the forecast manager if one is defined. If the territory doesn’t have a forecast manager, quotas can be assigned to a user who is a member of the territory.