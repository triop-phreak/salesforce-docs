---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b82c0bcfa70f640080227c9cd1246581ed3e673067485bdbf90665023e36eaba
title: Update a Data Cloud Data Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_sources_management_update_data_cloud_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_sources_management_update_data_cloud_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a94e516e2b61f69b1dc4a898d7ccaec91a077b07c5d0cec3e7ae026c2cc5a3
description: When the underlying dataset changes, for example when a field is added in Data Cloud, the new field isn't included automatically. Edit the data source to add the column to your sales plan.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Update a Data Cloud Data Source

When the underlying dataset changes, for example when a field is added in Data Cloud, the new field isn't included automatically. Edit the data source to add the column to your sales plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25745e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25745e70 ">To edit a data source that's built on Data Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25745e70 ">
              <p>Sales Planning Admin permission set</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Data Cloud User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click the **Sales Planning Settings** tab.
2. Select **Data Sources** in the left menu.
3. Edit the data source that you want to update.
4. Select the new column that you want to include.
5. Save your changes.

#### See Also

- [Data Cloud Data Sources in Sales Planning](https://help.salesforce.com/s/articleView?id=sales.data_sources_management_data_cloud_sources.htm&release=264.0.0&type=5 "Build sales plans on Data Cloud Data Model Objects (DMOs) and Data Lake Objects (DLOs) in addition to CRM Analytics Data Pipeline datasets. Data Cloud is the foundational data platform across Salesforce, so you reuse data that your org already manages and scale beyond the license limits of Data Pipeline.")
- [Integrate Recipe Output with Data Cloud](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&type=5&language=en_US)