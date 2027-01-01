---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d289eed5056915825e32661fee3a2cb55038e59535c80c34ad6450b2a9ac919c
title: Deploy Data Streams from the Automotive Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streams_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streams_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eac55c98b668c1f7f75b46782cb75cd478e0efcf274c6a1150596dc935176dcf
description: Create a data stream to connect your Salesforce org to Data Cloud. After you install the Automotive data kit in your org, deploy the predefined data stream mappings that you need. These data streams collect data from Automotive Cloud and store them in Data Cloud. This information is then used to run calculated insights and create further segmentations and transformations in Data Cloud.
products:
  - Automotive
release: "264"
---
# Deploy Data Streams from the Automotive Data Kit

Create a data stream to connect your Salesforce org to Data Cloud. After you install the Automotive data kit in your org, deploy the predefined data stream mappings that you need. These data streams collect data from Automotive Cloud and store them in Data Cloud. This information is then used to run calculated insights and create further segmentations and transformations in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11252e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11252e63 ">To use Data Cloud for Automotive Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11252e63 ">
              <p>Salesforce org: Automotive Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the **Data Streams** tab.
2. Click **New**.
3. Select **Salesforce CRM**, and then click **Next**.
4. Select the Salesforce org where your Automotive Cloud data resides.
    
    If you have only one org connected to Data Cloud, it’s selected by default.
5. In Custom Data Bundles, select **Automotive**.
6. Click **Next**.
7. Select a data space.
    
    By default, all fields from a data kit are deployed. However, to prevent deployment errors, you can deselect the fields that aren’t in the org or instance by using the data kit. A data kit requires fields with mappings, formula fields, and their source fields to be deployed.
8. Click **Next**.
9. In the Name column, update the name of each data stream to the stream name in the table.
10. Click **Deploy**.
    
    The Data Streams tab shows the progress. When the data streams show an Active status, you’re ready to continue.

To see a list of the data streams that you can deploy as part of the data kit, see [Automotive Cloud Data Streams](https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_data_streams.htm&release=264.0.0&type=5 "Automotive Data Kit contains predefined data streams that map data model objects in Data Cloud to similar objects in Automotive Cloud. The data streams enable a flow of near real-time data related to sales, service, finance, and other aspects of your automotive business from Automotive Cloud to Data Cloud. The fields on the data model objects are mapped to the corresponding fields on the source objects in Automotive Cloud. You can map other fields as required, or delete the mappings that you don’t use.").