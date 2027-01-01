---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1219f9f1844f5c4b03852c4ca1f954fc875bc6f26a567c2d4416d75f08c721c0
title: Regenerate Cached API Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_regenerate_cached_api_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_regenerate_cached_api_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e0acfec61f12af72a1aa752da8dec71057c5a90c5cb4033866a64a117ff1e11
description: This job re-generates the cached API response objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Regenerate Cached API Records

This job re-generates the cached API response objects.

Before running the Populate API Cache job, run these jobs:

- [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&release=264.0.0&type=5 "This job builds a streamlined version of the product hierarchies in the Data Store sObjects, enabling the (formerly ) and Refresh Platform Cache (Incremental) jobs to use the hierarchy data.")
- [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&release=264.0.0&type=5 "This job clears the org cache in the CPQPartition platform cache. The job does not affect other cache partitions.")
- [Refresh Platform Cache (Full)](https://help.salesforce.com/s/articleView?id=ind.comms_refresh_platform_cache_full.htm&release=264.0.0&type=5 "This job copies product hierarchy data to the platform cache and rebuilds the product attribute cache.")
- [Load API Metadata](https://help.salesforce.com/s/articleView?id=ind.comms_load_api_metadata.htm&release=264.0.0&type=5 "This populates the Vlocity API Metadata table as part of Digital Commerce Cache Management.")

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57975e90">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57975e96">
            <p style="margin-bottom:0;">All releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e90 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e96 ">
            <p style="margin-bottom:0;">
              <code>regenerateCacheAPIRecordsJobs</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e90 ">
            <p style="margin-bottom:0;">Where to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e96 ">
            <p style="margin-bottom:0;">Cacheable API Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e90 ">
            <p style="margin-bottom:0;">Risks of Running This
              Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e96 ">
            <p style="margin-bottom:0;">Low risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e90 ">
            <p style="margin-bottom:0;">When Not to Run This
              Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e96 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e90 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d57975e96 ">
            <p style="margin-bottom:0;">When your product model or sales catalog has been
              modified.</p>
          </td>

        </tr>
      </tbody>
    </table>