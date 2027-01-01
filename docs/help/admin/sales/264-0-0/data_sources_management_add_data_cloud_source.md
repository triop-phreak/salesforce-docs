---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 852ccef31fee61cf4895397b5f662f7ab5f984e69aadf1bd0f6b7c7b29af0fd6
title: Set Up a Data Cloud Data Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_sources_management_add_data_cloud_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_sources_management_add_data_cloud_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 700f96c13092aded54ad413ee595ce6aa91678da785d5ab285293f4d82c194ff
description: Use a Data Cloud Data Model Object (DMO) or Data Lake Object (DLO) as the data source for a sales plan. Select the Data Cloud source, choose the columns that you want, and share the data source with the users who need it.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up a Data Cloud Data Source

Use a Data Cloud Data Model Object (DMO) or Data Lake Object (DLO) as the data source for a sales plan. Select the Data Cloud source, choose the columns that you want, and share the data source with the users who need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82326e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82326e68 ">To set up a data source and build a sales plan on Data Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82326e68 ">
              <p>Sales Planning Admin permission set</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Data Cloud User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82326e68 ">To set up a data source and build a sales plan on CRM Analytics data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82326e68 ">
              <p>Sales Planning Admin permission set</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up a Data Cloud data source, complete these steps.

- Set up and configure Data Cloud in your org.
- Create your DMOs or DLOs in Data Cloud. Sales Planning doesn't create DMOs. Build them in Data Cloud first, for example with Batch Data Transform, which is the Data Cloud equivalent of a CRM Analytics recipe.
- Assign the Data Cloud User permission set to everyone who works with sales plans that are built on Data Cloud objects.
- Grant the OAuth user on Salesforce Maps servers access to your Data Cloud DLOs and DMOs. Territory Planning uses this OAuth user for alignment optimizations.
- Rename any field whose API name contains special characters. For example, change `Owner.Name` to `OwnerName`. Fields with special characters in their API names aren't available in Sales Planning.

1. Click the **Sales Planning Settings** tab.
2. Select **Data Sources** in the left menu.
3. Click **Add**.
4. For the data source type, select **Data Cloud**.
5. In Dataset, search for and select the Data Cloud DMO or DLO that you want to connect to.
6. Add a name for your data source, and then select the columns that you want to include.
7. Save your changes.

#### See Also

- [Data Cloud Data Sources in Sales Planning](https://help.salesforce.com/s/articleView?id=sales.data_sources_management_data_cloud_sources.htm&release=264.0.0&type=5 "Build sales plans on Data Cloud Data Model Objects (DMOs) and Data Lake Objects (DLOs) in addition to CRM Analytics Data Pipeline datasets. Data Cloud is the foundational data platform across Salesforce, so you reuse data that your org already manages and scale beyond the license limits of Data Pipeline.")
- [Integrate Recipe Output with Data Cloud](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&type=5&language=en_US)