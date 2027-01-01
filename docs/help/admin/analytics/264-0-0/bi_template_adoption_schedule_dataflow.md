---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a9d311e4b793c1fe3d3f570c5fc46c6be5cd01cb89a65c505a7951685aca826
title: Schedule the Data Refresh for the Adoption Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_adoption_schedule_dataflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_adoption_schedule_dataflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58ca1c33f4973e787ee88edac59db6d70326c6539aa2d86cbe4417c38093810f
description: The Adoption Analytics template creates a dataset called WaveChange, which collects the logs that track how often users open CRM Analytics apps, dashboards, and lenses. To keep the data in your app up to date, schedule the Adoption Analytics app to refresh daily.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Schedule the Data Refresh for the Adoption Analytics App

The Adoption Analytics template creates a dataset called WaveChange, which collects the logs that track how often users open CRM Analytics apps, dashboards, and lenses. To keep the data in your app up to date, schedule the Adoption Analytics app to refresh daily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191719e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191719e64 ">To create and manage the Adoption Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191719e64 ">
              <p>Access Adoption Analytics Templates and Apps</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage CRM Analytics
                Templated Apps</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191719e64 ">To use the Adoption Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191719e64 ">Use CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

Set the app to refresh at least 1 hour after the WaveChange dataset is refreshed, which usually happens overnight.

1. In Data Manager, on the Datasets tab, scroll to the WaveChange dataset and look for the refresh time in the Data Refreshed column.
2. Schedule your app refresh by following the steps described in [Schedule Data Refresh for a CRM Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_schedule_dataflow.htm&release=264.0.0&type=5 "The app creation process includes data assets that import the latest data to CRM Analytics. Schedule the app to be refreshed every day to ensure that your app uses up-to-date data. An app refresh runs all the data assets associated with the app in the required order, including recipes, dataflows, connectors, Einstein Discovery models, and prediction definitions.").