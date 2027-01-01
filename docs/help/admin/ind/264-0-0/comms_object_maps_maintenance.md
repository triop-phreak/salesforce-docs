---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccbe6a2611b85ee3e6d4813d737865ed7eeb80a76bab273a59269e2427d3f327
title: Object Maps Maintenance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_object_maps_maintenance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_object_maps_maintenance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e268d4b0a089f829dd9fd93bd4e88f3f329314a37bf04c6abe88f15a4063a720
description: "The Object Map Maintenance job is part of the upgrade process when changes have been made to the default object mappings. This job deletes existing object mappings and creates the following default Object Mapper settings:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Object Maps Maintenance

The Object Map Maintenance job is part of the upgrade process when changes have been made to the default object mappings. This job deletes existing object mappings and creates the following default Object Mapper settings:

- Opportunity to quote
- Quote to order
- Order to asset
- Asset-related objects

The CPQ flow uses the Object Map Maintenance job to map source opportunities to destination opportunities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189174e62">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189174e68">
            <p style="margin-bottom:0;">All releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e62 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e68 ">
            <p style="margin-bottom:0;"><span class="apiname">processObjectMapperData</span> in <span class="apiname">TelcoPostInstall</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e62 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e68 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e62 ">
            <p style="margin-bottom:0;">Risks of Running this Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e68 ">
            <p style="margin-bottom:0;">High Risk. The Object Map Maintenance job completely removes existing object mappings and restores the default mappings.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e62 ">
            <p style="margin-bottom:0;">When Not to Run this Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e68 ">
            <p style="margin-bottom:0;">Do not run the Object Map Maintenance job on any environment without proper planning.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e62 ">
            <p style="margin-bottom:0;">When to Run this Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e68 ">
            <ul>
              <li>
                <p>After planning and documenting existing object mappings.</p>
              </li>

              <li>
                <p>To restore or re-create default object mappings</p>
              </li>

              <li>
                <p>After upgrades that introduce new objects to map</p>
              </li>

              <li>
                <p>On development or test environments, and then on production environments, but not on live production environments</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e62 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d189174e68 ">
            <p>If you have custom implementations to retain, record the customization details before running the Object Map Maintenance job.</p>
            <p>You can use the Object Map Maintenance job as a restore job.</p>
            <p>The Object Map Maintenance job may be helpful for troubleshooting, for example, to resolve issues in Industries Cart.</p>
            <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_mapping_objects_for_asset_based_ordering.htm&amp;language=en_US" target="_blank">Mapping Objects for Asset-Based Ordering</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>