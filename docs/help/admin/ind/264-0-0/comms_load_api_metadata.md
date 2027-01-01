---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99fb63c106d84d06e5a5ef52eed3df1bf5ddcbb865f8c9b7193eb138c6f3d0d5
title: Load API Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_load_api_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_load_api_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce6ee858476371dc169fb0ee2a06666193213a2d60bea352e07fc8a192851338
description: This populates the Vlocity API Metadata table as part of Digital Commerce Cache Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Load API Metadata

This populates the Vlocity API Metadata table as part of Digital Commerce Cache Management.

Run the Load API MetaData job before running the [Populate API Cache](https://help.salesforce.com/s/articleView?id=ind.comms_populate_api_cache.htm&release=264.0.0&type=5 "This job processes existing data and populates the API cache as part of Digital Commerce Cache Management.") job.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d298420e44">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d298420e50">
              <p style="margin-bottom:0;">All releases</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e44 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e50 ">
              <p style="margin-bottom:0;"><code>loadAPIMetadataCAJob</code>&nbsp;in&nbsp;<code>TelcoAdminConsoleHandler</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e44 ">
              <p style="margin-bottom:0;">Where to Run This Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e50 ">
              <p style="margin-bottom:0;">Cacheable API Jobs link on the CMT Administration tab.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e44 ">
              <p style="margin-bottom:0;">Risks of Running This
                Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e50 ">
              <p style="margin-bottom:0;">Low risk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e44 ">
              <p style="margin-bottom:0;">When Not to Run This
                Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e50 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e44 ">
              <p style="margin-bottom:0;">When to Run This Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e50 ">
              <p style="margin-bottom:0;">When you need to load or refresh API metadata.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e44 ">
              <p style="margin-bottom:0;">More Information</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d298420e50 ">
              <p>This job refreshes the records on the Vlocity API Metadata object.</p>
              <p style="margin-bottom:0;">You see the
                message&nbsp;Successfully Completed!&nbsp;after running this job.</p>
            </td>

          </tr>
        </tbody>
      </table>