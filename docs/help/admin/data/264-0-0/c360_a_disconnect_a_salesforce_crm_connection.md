---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d423775d111a2b7799c0faa67bf0a3ac7d85a7c5aceac3b70e107971409d9f2f
title: Disconnect a Salesforce CRM Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disconnect_a_salesforce_crm_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_salesforce_crm_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb1f815c2d53e8a4c3a36a0562e898f117584c1f42e6fc37846143471e74bf5d
description: When you no longer need a connection, you can delete it. After you remove a standard Salesforce CRM connection, Data 360 stops ingesting data from the connected org and deletes all the data it ingested from that org, except trust files. Data ingested from the org is removed from unified profiles the next time that identity resolution runs.
products:
  - Data 360
release: "264"
---
# Disconnect a Salesforce CRM Connection

When you no longer need a connection, you can delete it. After you remove a standard Salesforce CRM connection, Data 360 stops ingesting data from the connected org and deletes all the data it ingested from that org, except trust files. Data ingested from the org is removed from unified profiles the next time that identity resolution runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d162719e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162719e63 ">To disconnect a connection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162719e63 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;"><span>Data 360</span> Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Data 360 Setup**.
2. In Salesforce Integrations, select **Salesforce CRM**.
3. Next to the connection that you want to remove, click ▼ and select **Disconnect**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If the connection you’re disconnecting has data streams and associated data action targets or is tied to a Data 360 One companion connection, you can’t remove the connection. To remove the connection, first delete the data streams or remove the companion connection.
    
    You can't edit or delete Salesforce system data streams that other applications use, such as these Digital Wallet system data streams: PF (ProvisionedFeature), TET (TenantEntitlementTransaction), or TUTM (TenantUsageTypeMultiplier). You also can't remove a connection that includes them. To remove the connection, contact Salesforce Customer Support.
4. Click **Disconnect** to get redirected to the login screen.
5. Log in to the org using your Salesforce credentials.
6. Confirm disconnection by entering the Data 360 org identifier. You can find this ID on the modal under **Data 360 Org Details**. This ID specifies which Data 360 org stops retrieving data from your source org.
7. Check the checkbox to agree to disconnect the connection and click **Disconnect**.
    
    The connection no longer appears in the list of standard Salesforce CRM connections.

After you remove the connection, you can't undo it.

The connection and all of its data is removed from Data 360, but the trust files aren't removed.