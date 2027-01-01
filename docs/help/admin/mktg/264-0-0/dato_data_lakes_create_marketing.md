---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b0671940d39b2bf26467b237da49bbe4838ebebc4ab69979d0e31189ee9c267
title: Use a Marketing Vendor to Create a Granular Data Center Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_create_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a23df50351e08ec9fabf0a00106fd54622ae2ee4c1664bee73222ed73966b62
description: Use a marketing vendor to pull in your granular data when creating a Granular Data Center data stream. Marketing vendors are set up the same way as Marketing Cloud Intelligence API connectors, but these connectors are big data compatible and work differently.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use a Marketing Vendor to Create a Granular Data Center Data Stream

Use a marketing vendor to pull in your granular data when creating a Granular Data Center data stream. Marketing vendors are set up the same way as Marketing Cloud Intelligence API connectors, but these connectors are big data compatible and work differently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61041e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61041e38 ">To create a Granular Data Center data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61041e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

These marketing vendors are supported:

- Salesforce Marketing Cloud Granular
- Adobe Analytics
- Google Search Console
- Google Analytics Custom
- Google DFA Custom
- Amazon Web Services
- Facebook Ads Custom
- Google AdWords Custom
- Google DS Custom
- Adobe Analytics Custom

To create a Granular Data Center data stream:

1. From the **Connect & Mix** tab, select **Granular Data Center**, and then **Granular Data Center Data Streams**.
2. Click **Add New**.
3. Select **Marketing Vendors**.
    
    ![data\_lake\_marketing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/dato_data_lakes_marketing.png)
4. Select a marketing vendor from the list.
    
    ![marketing\_vendorslist](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lakes_marketing_vendors.png)
5. If you don’t see the vendor you’re using, click **Go to Marketplace** for more connectors and download it there.
6. Define the connector’s details.
7. To change the mapping and customize the data, click **Mapping**. (See [Mapping Data Lake Data](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping.htm&release=264.0.0&type=5 "If you uploaded a file or used a technical vendor to create a Granular Data Center data stream, you’re redirected to a mapping preview screen. Here you can verify that your data has been identified correctly, change mapping, add mapping formulas, and more. When data is uploaded to a Granular Data Center data stream, a table is created. The table is dynamic according to the type of loaded data. The type affects the data load options and behavior.") for more information.)
8. To define advanced settings, click **Advanced Settings**. (See [Advanced Settings in Marketing Cloud Intelligence Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams.htm&language=en_US) for more information.)
    
    Not all settings are relevant to Granular Data Center data streams, so some options don’t appear or are disabled.
9. Save your work.
    
    A new Granular Data Center data stream is created with all the correlating tables.