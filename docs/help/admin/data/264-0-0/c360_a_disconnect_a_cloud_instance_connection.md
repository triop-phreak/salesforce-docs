---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbffe0c4b971b66413eda8f2583080e656bbc828dd5e58d8648ac301ba13f34f
title: Disconnect a B2C Commerce Instance Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disconnect_a_cloud_instance_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_cloud_instance_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d3d351f6230671f11623113efa5b8ba731d52c7fbaa555f9f43d5dc7782f80
description: You can delete a connection to your B2C Commerce instance. Removing the connection stops data ingestion from your B2C Commerce instance to Data 360.
products:
  - Data 360
release: "264"
---
# Disconnect a B2C Commerce Instance Connection

You can delete a connection to your B2C Commerce instance. Removing the connection stops data ingestion from your B2C Commerce instance to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d217237e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217237e59 ">To disconnect a connection </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217237e59 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From **Setup** click **Data Cloud Setup**.
2. Under Salesforce Integrations, select **B2C Commerce**.
3. Find the connector that you want to disconnect.
4. Click ▼ next to the connection name, and select **Disconnect**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If the connection that you’re disconnecting has data streams or activations, you’re notified that Data 360 can’t disconnect it. Delete the data streams or activations, and try again.
    
    The instance and all its data is removed from Data 360.

#### See Also

- [_Salesforce Help_: Delete a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_data_stream.htm&release=264.0.0&type=5 "You can delete a data stream in Data 360 if the connection is no longer needed.")