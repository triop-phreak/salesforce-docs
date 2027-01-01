---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28d118d34680c5f6ad28417fa0d3c39fb6c6758fee41be9059b9896f159e4fe
title: Deploy the Data Streams for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_deploy_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_deploy_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb2d2e7de32f729b61468e623aacd65e77814d98a95c3e645f35608f14e44f1c
description: To import Public Sector data from your Salesforce org into Data 360, deploy data kits or individual data bundles. A data kit is a collection of data bundles, and each data bundle is a collection of data streams.
products:
  - Public Sector
release: "264"
---
# Deploy the Data Streams for Public Sector

To import Public Sector data from your Salesforce org into Data 360, deploy data kits or individual data bundles. A data kit is a collection of data bundles, and each data bundle is a collection of data streams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103854e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103854e60 ">To deploy data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103854e60 ">Data 360 org: Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Public Sector has multiple data kits. Some data kits contain a single data bundle and some contain multiple data bundles. You can deploy data kits in two ways.

## Deploy a Data Kit from Setup

Deploy an entire data kit, including all its data bundles, from Setup.

1. From Setup, in the Quick Find box, enter Data Kits, and then select **Data Kits**.
2. Select the data kit that you want to deploy.
3. Click **Deploy**.
    
    All data bundles within the selected data kit are deployed.

## Deploy a Data Bundle from the Data Streams Tab

Deploy individual data bundles from the Data Streams tab in the Data 360 app.

1. Log in to the Data 360 org.
2. In the Data 360 app, click the **Data Streams** tab.
3. Click **New**.
4. Select **Salesforce CRM**, and then click **Next**.
5. In the Salesforce org, select the Salesforce CRM org that you want to ingest data from.
6. Select the data bundle that you want to deploy.
7. Click **Next**.
8. Select a data space.
    
    By default, all fields from a data bundle are deployed.
9. Click **Next**.
10. Select the relevant data streams and the fields that you want to deploy.
11. Click **Deploy**.
    
    The Data Streams tab shows the progress. When the deployment is completed, the status of the data streams changes to Active.