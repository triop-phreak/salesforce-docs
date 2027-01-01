---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ab0620ece0ef8ec570703b58249fe4cadb2c3b1b721232699bdb64cc90b102
title: Recover Billing Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_recover.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_recover.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e713fa21205f826eb8a4936eaf9bb495a7e3fed40c6d77a9584c947743ffc4c
description: Update Forecast Status from Processing to Pending Forecast or Forecasted so stuck billing schedules can be included in the next forecast run.
products:
  - Revenue Cloud
release: "264"
---
# Recover Billing Schedules

Update Forecast Status from Processing to Pending Forecast or Forecasted so stuck billing schedules can be included in the next forecast run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154630e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154630e73 ">To recover billing schedules from a failed forecast run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154630e73 ">Recover Forecast Billing Schedules user permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Assign the Recover Forecast Billing Schedules user permission in a permission set. It isn’t included in the Billing Admin permission set. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

When a billing forecast run fails partway through, some billing schedules can remain with Forecast Status set to Processing. A user with the Recover Forecast Billing Schedules user permission can update Forecast Status from Processing to either:

- Pending Forecast: The schedule is queued for the next forecast run.
- Forecasted: The schedule is marked as already reflecting current forecast data, without running a forecast on it again.

Performing this action changes the forecast status only. It doesn’t change the billing schedule Status used for invoicing.

To recover billing schedules:

1. Open the billing schedule that has Forecast Status set to Processing.
2. Change Forecast Status to Pending Forecast or Forecasted.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Use this recovery step only for billing schedules that remain in progress after a failed or interrupted forecast run. Recover these schedules before starting a new forecast run. Running both at the same time can result in conflicting forecast statuses.

After you recover the schedules, run forecast again if you need updated Billing Forecast records. For a Once run that refreshes matching schedules, select **Recalculate All Forecast Lines**. See [Schedule Billing Forecast Runs](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_schedule.htm&release=264.0.0&type=5 "Create a billing forecast scheduler to run forecasts once or on a recurring schedule, then filter the billing schedules to include, similar to the invoice scheduler.").