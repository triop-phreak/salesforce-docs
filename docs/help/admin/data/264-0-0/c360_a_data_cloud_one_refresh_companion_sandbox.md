---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02277b541a583177271d723b33089d417e80c4fac9d98ec9e201dbd4a2d9a29b
title: Refresh a Companion Org Sandbox Independently
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_refresh_companion_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_refresh_companion_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5dcda98d7e289a46d2707dde87bb820fa95b6c093509dc092016f1e8689258d
description: If you refresh a companion org sandbox while the home org sandbox remains active, choose between two workflows to manage the Data Cloud One connection.
products:
  - Data 360
release: "264"
---
# Refresh a Companion Org Sandbox Independently

If you refresh a companion org sandbox while the home org sandbox remains active, choose between two workflows to manage the Data Cloud One connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d104059e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104059e69 ">To manage Data Cloud One connections in the home org sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104059e69 ">Home Sandbox user with Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104059e69 ">To view and delete components or configurations in the companion org
              sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104059e69 ">Companion Sandbox user with Data Cloud One User permission set</td>

          </tr>
        </tbody>
      </table>

When refreshing a companion org sandbox independently of the home org sandbox, select one of these workflows:

- Option 1: Refresh the companion sandbox first, and then disconnect from the home org. This approach minimizes manual metadata cleanup. However, the **Disconnect** button in the home org sandbox remains disabled for up to 3 days while the standard sandbox recovery window completes.
- Option 2: Disconnect the Data Cloud One connection before refreshing. This approach prevents broken metadata references and allows you to reconnect immediately after the refresh. However, it requires manually deleting dependent Data Cloud metadata and unsharing all data spaces before disconnecting.

1. Select a refresh workflow based on your metadata cleanup and timing requirements.
    - Option 1: Refresh the companion sandbox first, and then disconnect from the home org sandbox after the recovery window elapses.
    - Option 2: Unshare data spaces, delete dependent Data Cloud components in the companion sandbox, disconnect the connection in the home sandbox, and then refresh.
2. For Option 1, refresh the companion sandbox in Setup and disconnect the connection after the recovery window elapses.
    1. Log in to the companion production org.
    2. From Setup, enter Sandboxes in the Quick Find box, and then select **Sandboxes**.
    3. Next to the companion sandbox name, click **Refresh**.
    4. In the home sandbox, from Setup, enter Data Cloud Setup in the Quick Find box, and then select **Data Cloud Setup**.
    5. Select **Data Cloud One**.
    6. In the connection list, locate the refreshed companion sandbox, and click **Disconnect**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note The **Disconnect** button is disabled by default after a refresh. It can take up to 3 days for the button to become active to honor the standard sandbox recovery window.
3. For Option 2, disconnect the Data Cloud One connection before refreshing the companion sandbox.
    1. In the home sandbox, from Setup, enter Data Cloud Setup in the Quick Find box, and then select **Data Cloud Setup**.
    2. Select **Data Cloud One**.
    3. Next to the connection for the companion sandbox, select **Unshare** for each shared data space from the action dropdown menu, and review the list of dependent components.
    4. In the companion sandbox, delete or remove all listed components that block unsharing.
    5. Return to the home sandbox, select **Unshare** again for each data space, and then select **Disconnect** from the action dropdown menu to delete the companion Data Cloud One connection.
    6. Log in to the companion production org, navigate to **Sandboxes** in Setup, and click **Refresh** next to the companion sandbox name.

After the companion sandbox is refreshed and disconnected from the home org, establish a new connection in Data Cloud Setup, re-authenticate credentials, confirm active ingestion API feeds, and verify data streams in the Data Cloud app. See [Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&type=5&language=en_US) and [Resolve Connection Errors in Data Cloud One Sandbox Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_resolve_connection_errors_in_sandbox.htm&type=5&language=en_US).