---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f14cc25c5567b8b8edfa2882a893a1a7b27522fcfcd2ba4c62db0e5136958d9
title: Create Datasets That Include High Account Volumes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_data_sets_aggregate_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_data_sets_aggregate_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f6b0aece40f6bd9d7f9bd0a910226f89a805117b78d6e8b3e34681a3264acb1
description: Import high volumes of accounts while staying within dataset allocations. Aggregate records as a single unit within each territory boundary in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create Datasets That Include High Account Volumes

Import high volumes of accounts while staying within dataset allocations. Aggregate records as a single unit within each territory boundary in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24485e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24485e77 ">To create datasets in Territory Planning:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24485e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. If you plan to use SOQL queries as data sources for your datasets, it’s best to enable Bulk API, which speeds the import process and reduces the likelihood of you encountering Salesforce governor limits. Otherwise, skip to Step 2.
    
    From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**. Next to the Salesforce Maps package, click **Configure**. Under Territory Planning, select **Data Management**, and then select **Bulk API**.
2. In Territory Planning, click **Datasets**, then click **Create**. Enter a name for the dataset.
    
    ![Create a dataset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_data_set_create_1.png)
3. Select territory boundaries and filter them as needed, then click **Apply** | **Next**.
    
    ![Select territory boundaries and filter them](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_data_set_create_soql_7.png)
4. Include any combination of reports and SOQL queries as your sources. If you expect to exceed the 250,000 record allocation for your dataset, select **Aggregate Records** for any of your sources. While aggregating records reduces granularity for some records, it helps you stay within the dataset’s 250,000 record allocation.
    
    ![Add sources that include any combination of SOQL queries and reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_data_set_create_soql_8.png)
5. Click **Next**.
6. If you don’t see the options you need for unit assignment, latitude, or longitude, turn on **Import Object Fields**, then select a unit assignment field such as Owner ID.
    
    ![Select object fields for create a dataset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_data_set_create_report_2.png)
7. To supplement your data with attributes from external sources in CSV files, click **Import from CSV**, then add the CSV files that you want.
    
    ![Import external values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_data_set_create_etm_7.png)
8. Click **Finish**.

#### See Also

- [Create Datasets from Reports](https://help.salesforce.com/s/articleView?id=sales.territory_planning_data_sets_reports.htm&release=264.0.0&type=5 "Plan territories by specifying which Salesforce records to include in Territory Planning datasets. For your data sources, you select from reports that you’ve run from your custom report types.")
- [Create Datasets from SOQL Queries](https://help.salesforce.com/s/articleView?id=sales.territory_planning_data_sets_soql_queries.htm&release=264.0.0&type=5 "Plan territories by specifying which Salesforce records to include in datasets by using SOQL queries that you write in Territory Planning.")