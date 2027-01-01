---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce65856f456e43bf4eeee1e41fbb7747f29b5e86e226f0c0aa20993ec8fb5b3f
title: Define Future Actuals Calculation Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_define_future_actuals_calc_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_define_future_actuals_calc_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aeb368be4ae8f72592a0b1ad9445c9230fe02a45aafb05937798188ed0386c8
description: Specify how many future schedules for sales agreements in your Salesforce org must be included in the actuals calculations. You can include a maximum of 24 schedules. When you create a sales agreement, you can change the number of future schedules for that agreement.
products:
  - Manufacturing
release: "264"
---
# Define Future Actuals Calculation Schedules

Specify how many future schedules for sales agreements in your Salesforce org must be included in the actuals calculations. You can include a maximum of 24 schedules. When you create a sales agreement, you can change the number of future schedules for that agreement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9326e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9326e89 ">To specify the number of future schedules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9326e89 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Sales Agreements**.
2. In the Number of Schedules field of the Future Actuals Calculation Schedule section, enter the number of future schedules to include in the actuals calculations.
    
    You can include a maximum of 24 schedules. To change the number of future schedules for a specific sales agreement, update the value in the Future Actuals Calculation Schedules field while creating a sales agreement.