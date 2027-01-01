---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31c8be36f7e392970e27bbb138355e75329014abadad05bcb7b72714091c4db0
title: Refresh a Home Org Sandbox Independently
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_refresh_home_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_refresh_home_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f073924b450aa5e40fa81cc809bae0fb84d9b048be049f3aad4597fe8a5e986
description: If you refresh a home org sandbox without refreshing its connected companion sandboxes, disconnect the companion connections before starting the refresh to prevent broken metadata references. Reconnect the companion sandboxes after the home sandbox is reprovisioned.
products:
  - Data 360
release: "264"
---
# Refresh a Home Org Sandbox Independently

If you refresh a home org sandbox without refreshing its connected companion sandboxes, disconnect the companion connections before starting the refresh to prevent broken metadata references. Reconnect the companion sandboxes after the home sandbox is reprovisioned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d82094e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82094e69 ">To manage connections and provision Data 360 in the home org sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82094e69 ">Home Sandbox user with Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82094e69 ">To view and delete components or configurations in the companion org
              sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82094e69 ">Companion Sandbox user with Data Cloud One User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If your home sandbox is connected to multiple companion sandboxes, repeat the disconnection and reconnection procedures for each connected companion sandbox.

1. Disconnect connected companion sandboxes before refreshing the home org sandbox.
    1. In the unrefreshed home sandbox, from Setup, enter Data Cloud Setup in the Quick Find box, and then select **Data Cloud Setup**.
    2. Select **Data Cloud One**.
    3. Next to the connection for a companion sandbox, select **Unshare** for each shared data space from the action dropdown menu, and review the list of dependent components.
    4. In the companion sandbox, remove all listed components that block unsharing.
    5. In the home sandbox, select **Unshare** again for each data space to complete unsharing.
    6. Select **Disconnect** from the action dropdown menu to delete the companion connection.
2. Refresh the home org sandbox.
    1. Log in to the home production org.
    2. From Setup, enter Sandboxes in the Quick Find box, select **Sandboxes**, and click **Refresh** next to the home sandbox name.
3. Reconnect companion sandboxes after the home org sandbox is reprovisioned.
    1. In the refreshed home sandbox, from Setup, enter Data Cloud Setup in the Quick Find box, and then select **Data Cloud Setup**.
    2. Complete the Data Cloud provisioning process. See [Data Cloud Provisioning](https://architect.salesforce.com/docs/architect/decision-guides/guide/data-360-provisioning.html).
    3. From Setup, enter Ingestion API in the Quick Find box, and then select **Ingestion API**. Confirm that `remote_connection_full_sync_feed` and `remote_connection_incremental_sync_feed` are active.
    4. From Data Cloud Setup, select **Salesforce CRM**.
    5. Next to the connector for your companion sandbox, select **Verify Connection** (or **Activate Connection** if the connection is inactive), and enter system administrator credentials for that companion sandbox.
    6. From Data Cloud Setup, select **Data Cloud One**, and click **Connect an Org**.
    7. When prompted, log in with admin credentials for the refreshed companion sandbox.
    8. In the connection setup screen, select the required default and custom data spaces to share, and finish establishing the connection.
    9. From the App Launcher, find and select **Data Cloud**, and verify that data streams targeting the companion sandbox are active.
    10. In the companion sandbox, review the companion connection details page. If metadata drift prevents establishing a connection, resolve it before proceeding. See [Resolve Connection Errors in Data Cloud One Sandbox Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_resolve_connection_errors_in_sandbox.htm&type=5&language=en_US).