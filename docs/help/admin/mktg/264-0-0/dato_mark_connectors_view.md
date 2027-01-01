---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caa5d413611b1efc7188250669edb5802cc8a2d089126b633d473be7edd4b798
title: View Marketplace Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_connectors_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_connectors_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b17a496ffc0afc5f3456f0b33178683e5039e17e8d31888fab98c3d1afff497
description: Explore the available connectors in the Marketplace to find the one that works best for your business needs. Here you can view the available connectors, get more information, and install a connector in your account.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View Marketplace Connectors

Explore the available connectors in the Marketplace to find the one that works best for your business needs. Here you can view the available connectors, get more information, and install a connector in your account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38040e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38040e38 ">To view Marketplace connectors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38040e38 ">Admin, Power User, and Viewer</td>

          </tr>
        </tbody>
      </table>

1. Access the Marketplace main page from the **Marketplace** tab in Intelligence.
2. Select the **Connectors** tab.
    
    ![main page connectors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_connectors_main.png)
    
    If the connector’s been installed a green checkmark appears next to the connector’s name.
3. To view more information about a connector, click a tile to expand.
4. To see how the source fields are going to be mapped, click **View Dataset**.
    
    ![view data set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_connectors_dataset.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - **Source**—Shows the source fields that are found in the source data.
    - **Intelligence**—Shows how the source fields are mapped to Intelligence fields.
    - Blue fields indicate that you must add extended properties to the data stream in order for the field to be available. If you hover over the blue field you can see the exact properties. If you don’t add them, the field isn’t pulled. For more information, see [Create a Data Stream with an API Connector](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_create.htm&release=264.0.0&type=5 "Use an API connector to create an API data stream. You can choose from one of thousands of API connectors, or you can go to the Marketplace and install connectors."). Some of the connectors provide the mapping of the source fields to Intelligence fields. Others allow the admin to control the mapping dynamically. For example, the Granular Data Center connectors look like this when clicking **View Dataset**:
        
        ![data lake connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_connectors_data_lake.png)