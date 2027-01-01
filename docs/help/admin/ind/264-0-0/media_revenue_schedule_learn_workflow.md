---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc12adba9835e9274c6f3336e03af5379fda75f99ab334c324dfc9bc1dfd2b16
title: Revenue Schedules for Media Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_learn_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f22eac7fa6c3f442a16a42e42593507a600cf9c258a3ae9470c3cee2f75c093e
description: The workflow of Revenue Schedules for Media primarily involves members of the sales team. Before working with Revenue Schedules for Media, understand its typical workflow.
products:
  - Media
release: "264"
---
# Revenue Schedules for Media Workflow

The workflow of Revenue Schedules for Media primarily involves members of the sales team. Before working with Revenue Schedules for Media, understand its typical workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

![Workflow diagram for revenue schedules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_workflow.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28070e72">Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28070e75">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28070e78">System</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28070e72 ">Advertisement campaign negotiations in progress</td>

            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d28070e75 ">
              <p>Sales team creates an opportunity and:</p>
              <ul>
                <li>Adds the sales reps who are part of the opportunity</li>

                <li>Adds the products required for the opportunity</li>

              </ul>
            </td>

            <td data-label="System" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28070e78 ">Salesforce</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d28070e75 ">Sales team generates the revenue schedules for the opportunity products based on
              either broadcast or Gregorian calendar</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d28070e72 ">Order execution in progress</td>

            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d28070e75 ">Ad operations team creates the confirmed order in external ad server.</td>

            <td data-label="System" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28070e78 ">External system</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d28070e75 ">Ad operations team generates monthly order invoices for advertiser in external billing
              system.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d28070e75 ">Automated integration updates monthly actual revenue information in Opportunity Line
              Item Schedule Actual records.</td>

            <td data-label="System" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28070e78 ">Salesforce</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d28070e75 ">Sales team generates adjusted amounts for future schedules for opportunity products
              based on actual revenue.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If you have Media Cloud - Advanced, your company can use Advertising Sales Management to manage ad sales processes such as configuring media plans for opportunities, converting media plans to orders, and sending order data to external ad servers.