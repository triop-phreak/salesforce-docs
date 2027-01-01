---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef8ebea07cc312cffecff2a628e9f0b4b16286769ec6208eac2914912b8a0c87
title: Export Data Filter Results in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095c6c50bc786171e770b334d45e8a57d3b285b27f6697d37ee5df6ed8eb7a5b
description: Download the results of a data filter in .csv format from the Data Filter results in Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Export Data Filter Results in Salesforce Spiff

Download the results of a data filter in .csv format from the Data Filter results in Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10113e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10113e77 ">To export data filter results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10113e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: View</p>
            </td>

          </tr>
        </tbody>
      </table>

Only synced connector fields are included in the exported file. Calculated fields created in Spiff aren't included. When you expand an object in Designer and review the fields, connector fields have a purple plug icon and calculated fields have a turquoise icon.

1. In Designer, click **Data**, and select the Filters tab.
2. Select the data filter view that you want to export (1), select the data you want to show, and click **Export** (2).
    
    ![Export filter results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_export_filter_result.png)
3. In the confirmation message that specifies the exported data, click the link to open the Export History page.
    
    If the message closes before you click the link, you can access the Export History page from the Data Sources tab.
4. Hover over the export file that was created, click the three dots next to the Done status, and select **Download**.