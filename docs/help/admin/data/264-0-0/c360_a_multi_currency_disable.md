---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e5b5597317fab8ec073f1d7d17aea14da8d5a7f606bacd949e0b4bfb584fd48
title: Disable a Currency Connection in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_multi_currency_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499812a79e59607c5ca7a9c02695094801e6f23ab5ab695e4297decface09a82
description: While we recommend keeping the currency connection in Data Cloud enabled, if you plan to disconnect a standard Salesforce CRM connection from Data Cloud, disable the currency connection to Data Cloud first.
products:
  - Data 360
release: "264"
---
# Disable a Currency Connection in Data Cloud

While we recommend keeping the currency connection in Data Cloud enabled, if you plan to disconnect a standard Salesforce CRM connection from Data Cloud, disable the currency connection to Data Cloud first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62921e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62921e61 ">To disable a connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62921e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to **Data Cloud Setup**.
2. Under Admin Tools, click **Currency Connections**.
3. From the connection’s dropdown menu, click **Disable**.

Then disable the related currency connection. For more information, see [Disable a Salesforce CRM connector](https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_salesforce_crm_connection.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note You can’t disable the connector to the Data Cloud home org.

In a multicurrency configuration, you must also [delete the associated CurrencyType data stream](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_data_stream.htm&language=en_US).