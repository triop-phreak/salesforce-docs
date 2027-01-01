---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cab3da38fed42e2a1ebe1090d802105adc1f0db876b8b113b7290371a92b375
title: Remove Unused Setup Page Search Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_delete_dc_artifacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_delete_dc_artifacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7872d52bd19264553b8a72b7dbfc484a6008834cb165e9de5ba1ffc0f18ef3b7
description: Delete leftover Setup Page Search Metadata artifacts in Data 360 to reclaim storage without affecting the Setup agent.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Remove Unused Setup Page Search Metadata

Delete leftover Setup Page Search Metadata artifacts in Data 360 to reclaim storage without affecting the Setup agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63513e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63513e75 ">To use Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63513e75 ">
              <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
              <p>AND</p>
              <p style="margin-bottom:0;">The required permissions for the task listed in the
                table.</p>
            </td>

          </tr>
        </tbody>
      </table>

In early releases, Setup with Agentforce provisioned Data 360 artifacts that indexed Setup page titles, descriptions, and URLs. Salesforce now provides this metadata through a Salesforce-managed service. The leftover artifacts don’t process reads or writes and don’t receive data refreshes.

Leaving Setup Page leftover artifacts in place doesn’t affect Setup information and navigation. After you delete them, Salesforce doesn’t recreate them. If a listed artifact isn’t in your org, skip it and continue in the same order. Some artifacts, such as a search index, are created depending upon when you enabled Setup with Agentforce.

Salesforce uses these artifacts only for Setup page metadata. Confirm that each artifact name includes the stem `SetupPageSearchMetadata` before you delete it. If you see a reference to `SetupPageSearchMetadata__dlm` in custom segments, activations, calculated insights, or other retrievers, remove those dependencies first. If your org uses multiple data spaces, look for these artifacts in the default data space.

  
| Artifact Type | Label | API Name |
| --- | --- | --- |
| Retriever | Setup Page Search Metadata Retriever | Auto-generated ID. Identify this retriever by its label. |
| Search Index | Setup Page Search Metadata Index | `SetupPageSearchMetadataIndex_K7M3X` |
| Index-related DMOs | Setup Page Search Metadata Index DMO and Setup Page Search Metadata Chunk DMO | `SetupPageSearchMetadata_index_dlm` and `SetupPageSearchMetadata_chunk_dlm` |
| Data Model Object (DMO) | Setup Page Search Metadata | `SetupPageSearchMetadata__dlm` |
| Data Stream | Setup Page Search Metadata Stream | `SetupPageSearchMetadataStream_K7M3X` |
| Data Lake Object (DLO) | Setup Page Search Metadata Lake Object | `SetupPageSearchMetadata__dll` |
| Data Connector | Setup Page Search Metadata Connector\_K7M3X | `SetupPageSearchMetadataConnector_K7M3X` |

Delete artifacts in this order to avoid dependency errors: retriever, search index, data model object (DMO), data stream, data lake object (DLO), then data connector.

1. Delete the retriever. Open the Data Cloud app and select the **AI Models** tab. Select **Retrieve** from AI Models. Click the down arrow next to **Setup Page Search Metadata Retreiver** and select **Delete**.
2. Delete the search index. Select the **Search Indexes** tab. If you don't see Search Indexes listed, click the **More** tab to display a list of available tabs. Click the down arrow next to **Setup Page Search Metadata Index** and select **Delete**.
3. Delete the data model object. Select the **Data Model** tab. Click the down arrow next to **Setup Page Search Metadata** (`SetupPageSearchMetadata__dlm`) and select **Delete**. If prompted, remove the data mapping from the related DLO first, then click **Delete**.
4. Delete the data stream. Select the **Data Streams** tab. Click the down arrow next to **Setup Page Search Metadata Stream** (`SetupPageSearchMetadataStream_K7M3X`) and select **Delete**. Deleting the data stream often removes the related DLO. If **Setup Page Search Metadata Lake Object** remains, delete it before you delete the connector.
5. Delete the data connector. Go to **Data Cloud Setup**. Scroll down to Connect Other Data Sources and select **Ingestion API**. Click the down arrow next to **Setup Page Search Metadata Connector** (`SetupPageSearchMetadataConnector_K7M3X`) and select **Delete**.

After you delete these artifacts, search Data Model, Data Streams, Data Lake Objects, Search Indexes, Retrievers, and Connectors for `SetupPageSearchMetadata`. Confirm that no matching items remain. Then, in Setup, submit a prompt such as “How do I create a permission set?” and confirm that the Setup agent returns relevant answers and links.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If a deletion fails because of a dependency, confirm that you deleted upstream artifacts first: retriever, search index, DMO, data stream, DLO, then connector. If you find artifacts that don’t match these names, contact Salesforce Customer Support before you delete them.