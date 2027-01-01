---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 865e94b6d3fab83879cbbb26e7c0f60e6ed70c773b76ae6d02e85925fc212326
title: Resolve Metadata Drift in Data Cloud One Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_resolve_connection_errors_in_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_resolve_connection_errors_in_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d59e59cf12eb0dccf875371c4f378f2bca385e37a8e885c421a8987481de50f7
description: Resolve metadata drift and synchronization errors when connecting a Data Cloud One companion sandbox to a home sandbox.
products:
  - Data 360
release: "264"
---
# Resolve Metadata Drift in Data Cloud One Sandboxes

Resolve metadata drift and synchronization errors when connecting a Data Cloud One companion sandbox to a home sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d193526e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193526e69 ">View and delete drifted components in the companion sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193526e69 ">Data Cloud One User AND access to the components to be deleted</td>

          </tr>
        </tbody>
      </table>

When connecting a companion sandbox to a home sandbox, the connection can fail to complete and the **Companion Sync Status** shows or changes to **Error**. This error indicates metadata drift between the sandboxes.

Metadata drift occurs when inherited Data 360 metadata in the companion sandbox diverges from metadata definitions recognized by the home sandbox. Common causes include:

- The home and companion sandboxes were created or refreshed at different times, and production metadata changed in the interim.
- Shared metadata or data spaces that the companion sandbox expects were deleted from the home sandbox before the connection was established.
- Metadata definitions were modified in the home sandbox and conflict with inherited companion sandbox configurations.

When drift occurs, delete only the drifted entities identified in the companion sandbox error log. A full metadata cleanup isn’t required.

1. In the companion sandbox, from Setup, enter Data Cloud in the Quick Find box, and then select **Data Cloud Connection Details**.
2. Locate the companion connection displaying an **Error** status and navigate to the companion connection details page.
3. Next to the error status, click the **Download** icon to retrieve the error log.
    
    Error logs are available for download only from the companion sandbox. While the home sandbox displays the error status, it doesn't provide the log file.
4. Open the error log and review the specific companion entities causing the drift.
5. If you can’t access the Data Cloud One app, navigate to **Data Cloud Connections** in Setup, click **Assign Users**, and assign the **Data Cloud One User** permission set to your user account.
6. From the App Launcher, find and select **Data Cloud One** app.
7. Navigate to the tabs corresponding to the entities in the error log, and delete the conflicting items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

Delete entities in reverse dependency order. Remove downstream dependent assets, such as Flows, Agentforce actions, or enrichments, first, and then delete parent entities, such as Calculated Insights or Segments.

Data Cloud One automatically detects the cleanup during the next sync cycle and completes the connection. You shouldn’t re-initiate the connection.

## Resolve Drift Caused by Deleted Data Spaces

If a shared data space is deleted from the home sandbox before connecting a companion sandbox that inherited it, the connection fails. To establish the connection, take one of these actions:

- Connect the companion sandbox to a compatible home sandbox that contains the original data space.
- Refresh the appropriate sandboxes to align their metadata lineages.