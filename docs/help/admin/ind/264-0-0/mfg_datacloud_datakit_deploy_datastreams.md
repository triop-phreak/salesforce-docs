---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 029a0148cbf560e6fe717e0d2f9780e33ce81a78ee99cd2e4728fc5f629caf18
title: Deploy the Data Streams From the Manufacturing Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datakit_deploy_datastreams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_deploy_datastreams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c459d5bde937a9f26003f3bd041c2e383ef76ee8a73b7148838186b5f6a54f76
description: Create a data stream to connect your Salesforce org to Data 360. These data streams collect data from Manufacturing Cloud and store them in Data 360. Deploy the data streams that you need from the Manufacturing data kit. You can run calculated insights and create segmentations and transformations, by using the data from Manufacturing Cloud that’s stored in Data 360.
products:
  - Manufacturing
release: "264"
---
# Deploy the Data Streams From the Manufacturing Data Kit

Create a data stream to connect your Salesforce org to Data 360. These data streams collect data from Manufacturing Cloud and store them in Data 360. Deploy the data streams that you need from the Manufacturing data kit. You can run calculated insights and create segmentations and transformations, by using the data from Manufacturing Cloud that’s stored in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117397e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117397e81 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117397e81 ">
              <p>Salesforce org: Manufacturing Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the **Data Streams** tab.
2. Click **New**.
3. Select **Salesforce CRM**, then click **Next**.
4. Select the Salesforce org where your Manufacturing Cloud data resides.
    
    If you have only one org connected to
    
    Data 360
    
    , it’s selected by default.
5. In the Custom Data Bundles, select **Manufacturing**.
6. Click **Next**.
7. Select a data space.
8. Review and select the fields that you want to deploy.
    
    By default, all the fields from a data kit are deployed. However, to prevent deployment errors, you can deselect fields that aren’t in the org or instance. A data kit requires fields with mappings, formula fields, and their source fields to be deployed.
9. Click **Next**.
10. In the Name column, update the name of each data stream as necessary.
11. Click **Deploy**.
    
    The Data Streams tab shows the progress. When the data streams show an Active status, you’re ready to continue.

To see a list of all the data streams that you can deploy as part of the data kit, see [Manufacturing Cloud Data Streams](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_datastreams.htm&release=264.0.0&type=5 "Data streams map data model objects in Data 360 to objects in your Salesforce org. The Manufacturing data kit contains predefined data streams for data model objects on asset, customer, sales, service, and other manufacturing business data. The fields on the data model objects are mapped to the corresponding fields on the source objects in Manufacturing Cloud. You can map other fields as required, or delete the mappings that you don’t use.").