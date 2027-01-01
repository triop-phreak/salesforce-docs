---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a240b1006d7df39283131d149dddcc5ae3d8af4778bf7b614e6157a8da2fecf
title: Create Categories for a Revenue Source Metric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bce3c12e7f475242d42a55469a803978159608e2f81c414e056100b4dbb3d408
description: By creating categories for a revenue metric, you can measure and track the performance of the metric. When creating categories, you can select the fields that store opportunity-related stage information.
products:
  - Financial Services
release: "264"
---
# Create Categories for a Revenue Source Metric

By creating categories for a revenue metric, you can measure and track the performance of the metric. When creating categories, you can select the fields that store opportunity-related stage information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d269161e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d269161e63 ">To create categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d269161e63 ">RI for Fins Admin</td>

          </tr>
        </tbody>
      </table>

You must set up objects and fields before you create categories.

1. On the Revenue Management Setup page, from the Configure Objects and Categories step, click **Create Categories**.
2. Enter a name for the category.
3. From the Stage Name list, find and select the field from the Revenue Data Source that you selected in the Set Up Objects and Fields step.
4. From the Closed Won Values list, find and select the picklist values that represent the Closed Won stage.
5. From the Closed Lost Values list, find and select the picklist values that represent the Closed Lost stage.
6. From the Close Date list, find and select the field from Revenue Data Source that stores the opportunity close date.
7. From the Revenue list, find and select the field from the Revenue Data Source object that stores the revenue details as either amount or quantity.
    
    In the CRM Analytics app, revenue is aggregated to provide visibility into opportunity performance.
8. To activate and access the category from the analytics dashboard, from the top-right corner of the window, turn on the **Status** toggle.
    
    ![Revenue Management Create Categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_revenue_management_create_categories.png)