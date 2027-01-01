---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0235ae9a80ee58700bbc497e7056338831830f4fe5762762c215dc9c3e5a0467
title: Refresh Both Home and Companion Sandboxes Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_refresh_both_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_refresh_both_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5f9bde3956bce8621e067347106efb62a99847c2f4b80b192251315cd711f00
description: Refresh both your home org sandbox and companion org sandbox from production at the same time to start both orgs in a clean state and restore your Data Cloud One setup.
products:
  - Data 360
release: "264"
---
# Refresh Both Home and Companion Sandboxes Simultaneously

Refresh both your home org sandbox and companion org sandbox from production at the same time to start both orgs in a clean state and restore your Data Cloud One setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d63501e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63501e69 ">To manage connections and provision Data 360 in the home org sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63501e69 ">Home Sandbox user with Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63501e69 ">To view and delete components or configurations in the companion org
              sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63501e69 ">Companion Sandbox user with Data Cloud One User permission set</td>

          </tr>
        </tbody>
      </table>

When you refresh home and companion sandboxes from production at the same time, both orgs start from a clean slate. The home sandbox is provisioned in a zero state with no Data 360 tenant, connections, or leftover links to old sandbox Org IDs. Starting both sandboxes in a clean state eliminates the need to remove dependent components, disconnect Data Cloud One, or clean up metadata.

After you refresh the sandboxes, if the companion production org is connected to the home production org, Data 360 metadata is copied from production to the refreshed companion sandbox. Any metadata or components deployed in the companion production org are restored after you reconnect.

1. In the refreshed home sandbox, from Setup, enter Data Cloud Setup in the Quick Find box, and then select **Data Cloud Setup**.
2. Complete the Data Cloud provisioning process. See [Data Cloud Provisioning](https://architect.salesforce.com/docs/architect/decision-guides/guide/data-360-provisioning.html).
3. In **Data Cloud Setup**, select **Salesforce CRM**, and select **Verify Connection** on your standard CRM connection.
4. Select **Re-authenticate**, and log in with your refreshed companion sandbox credentials to confirm that the connector targets the new sandbox.
5. From Setup, enter Ingestion API in the Quick Find box, and then select **Ingestion API**. Confirm that `remote_connection_full_sync_feed` and `remote_connection_incremental_sync_feed` are active.
6. From Data Cloud Setup, select **Data Cloud One**, and click **Connect an Org**.
7. When prompted, log in to the refreshed companion sandbox using admin credentials, and select your default and custom data spaces to share.