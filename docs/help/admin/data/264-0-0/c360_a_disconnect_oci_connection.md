---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 602b68fc33c834caa641d7a050c0d4dbdbaf3950f4e2571c40277de82dbb7ac2
title: Disconnect an Omnichannel Inventory Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disconnect_oci_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_oci_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4811ef3764b30135835c96b5d431be128766b8907116414b9cf6d147206dea5c
description: You can delete a connection to Omnichannel Inventory if you don't need it. Removing the connection stops Data 360 from using your inventory as a data source and data action target.
products:
  - Data 360
release: "264"
---
# Disconnect an Omnichannel Inventory Connection

You can delete a connection to Omnichannel Inventory if you don't need it. Removing the connection stops Data 360 from using your inventory as a data source and data action target.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65094e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65094e63 ">To disconnect Omnichannel Inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65094e63 ">
              <p>One of these permisison sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Commerce Intelligence Admin</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Disconnecting deletes the data streams and associated data action targets for this connection. This action can’t be undone.

1. From Data Cloud Setup, in the Quick Find box, enter Omnichannel Inventory Connector, and then select **Omnichannel Inventory Connector**.
2. Find the connector that you want to disconnect.
3. From the dropdown menu next to the connection name, select **Disconnect**.
4. Click **Disconnect**.

The connector is removed from the list of connected Omnichannel Inventory instances.

#### See Also

- [Set Up an Omnichannel Inventory Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_oci_connection.htm&release=264.0.0&type=5 "Ingest your Omnichannel Inventory data into Data 360 using the Omnichannel Inventory connector.")
- _Salesforce Help_: Set Up an Omnichannel Inventory Connection