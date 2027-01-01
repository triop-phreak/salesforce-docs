---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18e1e27ead0e9dc15eef8157d731d060cd0dd0c66148d392fe297d3519a1c906
title: Create an On-demand Usage Ratable Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_on_demand_usage_ratable_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_on_demand_usage_ratable_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7fdacf2ae363432098d412237cd26e38fd718b4470473070099ba967ebf8c24
description: To calculate rates for unrated usage summary records outside the specified schedule, create a usage ratable summary.
products:
  - Revenue Cloud
release: "264"
---
# Create an On-demand Usage Ratable Summary

To calculate rates for unrated usage summary records outside the specified schedule, create a usage ratable summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117892e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117892e60 ">To create usage ratable summaries:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117892e60 ">Usage Management Run Time User</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Usage Summaries**.
2. On the Usage Summaries list view page, click **Calculate Rate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Calculate Rate button is available only for users with System Admin access.
    
    A new usage ratable summary is created.

To view the newly created usage summary, go to the Usage Ratable Summary list view.