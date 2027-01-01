---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92a4cfc7b5245a35a02d8fa49cb9713b5155d2bc8ee9adfff9dcdeaf3691e87a
title: Hydrate a Data Cloud One Companion Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_hydratable_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_hydratable_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f624202145206649d4919db0e4bbd1ff8fb4d3824ad697df4df1459e07da9224
description: Hydrate an eligible Data Cloud One companion sandbox while establishing a companion connection from the home org sandbox to retain Data 360 metadata copied from the production companion org.
products:
  - Data 360
release: "264"
---
# Hydrate a Data Cloud One Companion Sandbox

Hydrate an eligible Data Cloud One companion sandbox while establishing a companion connection from the home org sandbox to retain Data 360 metadata copied from the production companion org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d154078e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154078e69 ">Initiate the connection in the home sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154078e69 ">Home Sandbox user with Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154078e69 ">Authorize the connection to the companion sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154078e69 ">Companion Sandbox user with System Administrator profile</td>

          </tr>
        </tbody>
      </table>

To hydrate a companion sandbox and retain inherited metadata when connecting to a home sandbox, ensure that:

- The production companion org has an active Data Cloud One connection to the production home org. If the production orgs aren’t connected through Data Cloud One, hydration isn’t needed. You can connect sandboxes directly using standard Data Cloud One setup.
- The companion sandbox was created or refreshed from the production companion org after the companion connection was established. If the companion sandbox was created or refreshed before the production connection was established, hydration isn’t needed, and you can connect the sandboxes using standard Data Cloud One setup.
- The home sandbox has the Ingestion API connector enabled, and the `remote_connection_full_sync_feed` and `remote_connection_incremental_sync_feed` data streams are active.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note This feature applies only when creating or refreshing a companion sandbox. Cloned sandboxes, sandboxes created before Winter ’27, or multiple sandboxes from the same companion lineage aren't eligible for hydration and require standard metadata cleanup before connecting.

You can set up a Data Cloud One connection between a home sandbox and an eligible companion sandbox without deleting Data 360 metadata copied from the production companion org. The connection hydrates the companion sandbox by reconciling its inherited metadata with the home sandbox.

Data Cloud One treats inherited production metadata as a valid baseline. After the connection is active, you can build, test, and iterate on inherited metadata and dependent platform assets, such as calculated insights, segments, flows, Apex, reports, enrichments, and Agentforce actions, without rebuilding from scratch.

Hydration applies only when creating or refreshing a companion sandbox. It isn't applicable to home org sandbox refresh scenarios.

1. In the home sandbox, from Setup, enter Data Cloud One in the Quick Find box, and then select **Data Cloud One**.
2. Click **New**.
3. When prompted, log in to the companion sandbox using its admin credentials.
4. Review the pre-populated connection details.
    
    The connection name is pre-selected from your production companion connection and can't be edited.
    
    Data spaces are pre-selected based on what the companion sandbox inherited from production. You can share or unshare data spaces after setup.
5. Click **Connect**.
    
    Establishing the connection is an asynchronous process that takes several minutes.
6. In the companion sandbox, monitor connection progress. From Setup, enter Data Cloud Setup Home in the Quick Find box, and then select **Data Cloud Setup Home**.

When Data Cloud One finishes reconciling inherited metadata, the connection reaches an active state. If the connection encounters metadata drift, Companion Sync Status displays Error. See [Resolve Metadata Drift in Data Cloud One Sandboxes](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_cloud_one_resolve_connection_errors_in_sandbox.htm).

- **[Resolve Metadata Drift in Data Cloud One Sandboxes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_resolve_connection_errors_in_sandbox.htm&release=264.0.0&type=5)**  
    Resolve metadata drift and synchronization errors when connecting a Data Cloud One companion sandbox to a home sandbox.

#### See Also

- [_Salesforce Help_: Considerations for Data Cloud One in a Sandbox Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandboxes.htm&language=en_US)