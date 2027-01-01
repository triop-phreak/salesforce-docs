---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f07aa73d33d9e2b77a3d19e01c02469244c3101298721f7531700006faaf90d
title: Supported Objects and Fields for Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_supported_object_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_supported_object_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012f5c99dade17bff619e7c97329bf9180eaa3bbe31968b9da4c2245c406a020
description: Data Processing Engine (DPE) works with a broad range of Salesforce object and field types. Use this reference to confirm whether DPE supports an object for Data 360 ingestion, CRM Analytics (CRMA) data sync, and Bulk API 2.0 operations. Knowing the support boundaries up front helps you design transformations that read and write back data reliably.
products:
  - Cross Cloud
release: "264"
---
# Supported Objects and Fields for Data Processing Engine

Data Processing Engine (DPE) works with a broad range of Salesforce object and field types. Use this reference to confirm whether DPE supports an object for Data 360 ingestion, CRM Analytics (CRMA) data sync, and Bulk API 2.0 operations. Knowing the support boundaries up front helps you design transformations that read and write back data reliably.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Supported Objects and Fields

Support for these objects and fields varies by runtime platform. This table shows where DPE supports each one.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e80">Suffix</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e83">Component or Object Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e86">Supported for <span>Data 360</span> ingestion</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e92">Supported for CRMA Data Sync</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e95">Supported for Bulk API 2.0 Upload</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e99">Allowed Bulk API 2.0 Operations</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15189e102">Details and Workarounds</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__s</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Custom Address Component or Geolocation Component</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">No</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">Yes</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">Yes</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">insert, update, upsert</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p style="margin-bottom:0;"><span>Data 360</span> doesn't support custom address or geolocation
                components.</p>
              <p style="margin-bottom:0;">For Bulk API 2.0, use a separate CSV column for each field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__pc</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Person Account Custom Field</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">Yes</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">Yes</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">insert, update, upsert</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p><span>Data 360</span> ingests them through the standard Account stream. </p>
              <p>DPE doesn't yet
                support them for writeback because they need special handling. </p>
              <p style="margin-bottom:0;">Bulk API 2.0
                writes to them only when you target the Account object directly and supply the
                correct person account Record Type ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__pr</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Person Account Relationship</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">Yes</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">Yes</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">insert, update, upsert</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p>DPE doesn't yet support them for writeback because they need special handling.
              </p>
              <p style="margin-bottom:0;">Bulk API 2.0 supports them only for linking records by external ID with dot
                notation (for example, Field__pr.ExternalID__c).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__e</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Platform Event</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 "><span>Data 360</span> captures them live through streaming ingestion, but CRMA and Bulk
              API 2.0 require static database rows.</td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__mdt</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Custom Metadata Type</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">Yes</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p>Custom metadata types provide read-only reference data for analytics and data
                lake platforms. </p>
              <p style="margin-bottom:0;">Bulk API 2.0 can't write to them because updates modify setup
                metadata, so use the Metadata API or CLI instead.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__b</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Big Object</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">No</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">Yes</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">insert</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p>Big objects store high-scale raw data.</p>
              <p style="margin-bottom:0;">Bulk API 2.0 supports insert only. To
                update, overwrite records through the composite index. To delete, use Apex
                (deleteImmediate).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__share</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Sharing </td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">No</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">Salesforce calculates these security tables and blocks them from replication
              syncs and asynchronous bulk writes.</td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__history</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">History</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">Yes</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p>Field history tables hold system audit trails.</p>
              <p style="margin-bottom:0;">Both data platforms ingest
                historical rows for change-tracking analysis, but you can't create or rewrite
                historical entries through Bulk API 2.0.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__feed</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Chatter </td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">No</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">Yes</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">insert, delete</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">Bulk API 2.0 lets you upload raw collaborative posts or purge feed
              programmatically.</td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__ChangeEvent</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Change Data Capture</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">
              <p>Change events from a real-time system log stream. </p>
              <p style="margin-bottom:0;"><span>Data 360</span> captures
                changes instantly through streaming connectors, while CRMA data sync and Bulk API
                2.0 handle only batched data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__ka</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Knowledge Article</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">No</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">The knowledge article acts as an abstract virtual parent wrapper, so you can't
              query or write data rows directly to it.</td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__kav</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Knowledge Article Version</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">Yes</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">Yes</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">Yes</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">insert, update, upsert</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">The table stores text content, translations, and publication states. Acts like
              a standard or custom object.</td>

          </tr>
          <tr class="">
            <td data-label="Suffix" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e80 ">__Tag</td>

            <td data-label="Component or Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e83 ">Tags</td>

            <td data-label="Supported for Data 360 ingestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e86 ">No</td>

            <td data-label="Supported for CRMA Data Sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e92 ">No</td>

            <td data-label="Supported for Bulk API 2.0 Upload" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e95 ">No</td>

            <td data-label="Allowed Bulk API 2.0 Operations" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e99 ">None</td>

            <td data-label="Details and Workarounds" class="slds-cell-wrap" style="vertical-align:top;" headers="d15189e102 ">Salesforce uses these internal index tables only to render tags in the core
              Salesforce UI.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)