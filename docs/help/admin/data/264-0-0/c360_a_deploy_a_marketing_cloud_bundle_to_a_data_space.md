---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbf09a4f9a480597967e3b99430befe987af6f7bd3d57f223cf04c8bbee0263a
title: Deploy a Marketing Cloud Engagement Bundle to a Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_deploy_a_marketing_cloud_bundle_to_a_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_deploy_a_marketing_cloud_bundle_to_a_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97eee678726b2c60738d5bebb0400082a298857413a02a97363a2563793d908d
description: Add Marketing Cloud Engagement data to a Data 360 data space based on the mapping.
products:
  - Data 360
release: "264"
---
# Deploy a Marketing Cloud Engagement Bundle to a Data Space

Add Marketing Cloud Engagement data to a Data 360 data space based on the mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d215596e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215596e61 ">To deploy a Marketing Cloud Engagement bundle:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215596e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Streams tab, and click **New**.
2. Select **Marketing Cloud**, and click **Next**.
3. Select a data space for each business unit. Business unit to data space mapping is applicable only for bundles.
    
    Each business unit must be mapped to at least one data space, and you can map a business unit to multiple data spaces. You can also map a data space to many business units.
    
    If Allow Profile Business Unit Mapping Data is enabled in Engagement setup, make sure that the Engagement subscribers are mapped to the same business unit ingested into Data Cloud. If the SFMC Subscribers BU mapping data stream is empty, applications like Data Explorer, Segmentation, and Activation don’t get data for Individual and contact point DMOs.
    
    ![BU Data Space Mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_bu_ds_mapping.png)
4. Click **Next**.
5. Select a standard Engagement data bundle, and click **Next**.
6. Optionally edit labels or add formula fields.
7. Click **Deploy**.
    
    If you’re ingesting a new business unit, you must deploy the data streams again.

#### See Also

- [_Salesforce Help_: Set Up Marketing Cloud Connection in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_marketing_cloud_connection.htm&release=264.0.0&type=5 "After you create your Data 360 instance, control the scope of data ingestion and activation from Marketing Cloud Engagement and other sources. Before integrating with Data 360, make sure that your Engagement user’s default business unit (BU) is set to the Enterprise ID (EID). Set up your data sources to tell Data 360 where to pull data from, also known as ingest, for data mapping and segments. You can connect multiple EIDs to a single Data 360 org, where each EID has its own connection to Data 360. For each of these connections, you can set up multiple data streams using data bundles or data extensions. Each connection also has its own business unit-to-data space mapping configuration. Data 360 supports only Engagement Enterprise 2.0 account connections.")