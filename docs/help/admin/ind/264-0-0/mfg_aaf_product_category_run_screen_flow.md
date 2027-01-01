---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0e9ddfa0313025154c5738f10aa2b4110b13ff23b2e4b5db3d308b8081694d1
title: Run a Screen Flow for Advanced Account Forecast Product Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_product_category_run_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29cfaea451cfaccf098438c3d6ccceec51003a000ab9e2ca8307765a4507a575
description: Run the screen flows with the DPE definitions to generate forecasts at the product category level.
products:
  - Manufacturing
release: "264"
---
# Run a Screen Flow for Advanced Account Forecast Product Category

Run the screen flows with the DPE definitions to generate forecasts at the product category level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94369e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94369e66 ">To run a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94369e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click to open a screen flow for Advanced Account Forecast Product Category.
3. Click **Run**.
4. Enter the AccountId and AdvAccountForecastSetId.
5. Click **Next**.
6. Click **Finish**.

Use Monitor Workflow Services in Setup to track the progress, success, and failure of the flow run.