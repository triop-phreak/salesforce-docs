---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9282b2ef4c854c0557ba2675c9e060c3bd8f7ffb4602407b79115e95ef05a400
title: Review Currencies Connection Status in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_multi_currency_view_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_view_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0f83d7903f2becb13a9c68e1f8959f2916b73f6265644cfb3d014056e41533d
description: If your Data Cloud org uses multiple currencies from your Salesforce CRM org, you can review the associated connection’s status.
products:
  - Data 360
release: "264"
---
# Review Currencies Connection Status in Data Cloud

If your Data Cloud org uses multiple currencies from your Salesforce CRM org, you can review the associated connection’s status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d216711e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216711e63 ">To disable a connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216711e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to **Data Cloud Setup**.
2. Under Admin Tools, click **Currency Connections**.
    
    You can review the following information about each currencies connection: source type, status, exchange rates, available currencies, and the org id for the connection.
3. To review information about the currencies associated with the connection, from its dropdown menu, click **View Details**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

If a connection isn’t enabled, from its dropdown menu, click **Retry**.