---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e0de8cb4f336dd2ab9acccfc0220cd99c9a37820d4c2e53313b3afcb935cbf9
title: Run a Schedule-Triggered Flow for Advanced Account Forecast Product Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_product_category_run_schedule_triggered_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_schedule_triggered_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66fe0371a2d89e456e75c749a4af775b82d2ae264aa90f5fb40b881ed82074a1
description: Schedule flows to generate forecasts at the product category level.
products:
  - Manufacturing
release: "264"
---
# Run a Schedule-Triggered Flow for Advanced Account Forecast Product Category

Schedule flows to generate forecasts at the product category level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51850e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51850e66 ">To run a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51850e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click to open a schedule-triggered flow for Advanced Account Forecast Product Category.
3. In the Start node, click **Edit**.
4. Specify a start date, start time, and frequency for the flow, and click **Done**.
5. Double-click to open the Run Data Processing Job node.
6. Enter the AccountId and AdvAccountForecastSetId.
7. Click **Done**.
8. Click **Activate**.

The flow runs as per the specified schedule.