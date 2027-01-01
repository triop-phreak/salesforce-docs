---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a145f41af8ad87b84818b1d2816d6d57a126d197e2c340c7ea1b2d1a8651ca1d
title: Migrate Cache Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_migrate_cache_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_migrate_cache_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fb6e86e901de2c081db67d49a0137338c164d0b1f1d4f8d481af0ffdb846ef1
description: Run this job only when you need to synchronize cache records with an off-platform caching system, such as AWS.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Migrate Cache Records

Run this job only when you need to synchronize cache records with an off-platform caching system, such as AWS.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97175e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97175e38">
            <p style="margin-bottom:0;">All releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e38 ">
            <p style="margin-bottom:0;">
              <code>cacheMigrationJobs</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e32 ">
            <p style="margin-bottom:0;">Where to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e38 ">
            <p style="margin-bottom:0;">Cacheable API Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e32 ">
            <p style="margin-bottom:0;">Risks of Running This
              Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e38 ">
            <p style="margin-bottom:0;">Low risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e32 ">
            <p style="margin-bottom:0;">When Not to Run This
              Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e38 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d97175e38 ">
            <p style="margin-bottom:0;">When you need to synchronize new/updated cached API response records
              based on modified sales catalog and product models with off-platform
              caching systems, such as AWS.</p>
          </td>

        </tr>
      </tbody>
    </table>