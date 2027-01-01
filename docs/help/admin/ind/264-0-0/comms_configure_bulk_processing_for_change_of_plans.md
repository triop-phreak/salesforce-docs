---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dd1997756bcf00eae577f707b1b6fc8b0cfa254e3e096b76edef022ff3ad142
title: Configure Bulk Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_bulk_processing_for_change_of_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_bulk_processing_for_change_of_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c7a112576bac4807e48d64a419a4a2b9ac2e3374498641ed903737f6f70b005
description: To replace offers in bulk, you must add a custom metadata type for ListToObjects. Otherwise, sales agents see "Bulk Replace" errors when they use the change of plans feature to replace offers in bulk.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Bulk Processing

To replace offers in bulk, you must add a custom metadata type for ListToObjects. Otherwise, sales agents see "Bulk Replace" errors when they use the change of plans feature to replace offers in bulk.

1. From Setup, search for and open Custom Metadata Types.
2. From the list of custom metadata types, click **Manage Records** for Function Definition.
3. Click **New**, and enter the following field values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284629e59">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284629e65">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e59 ">
                  <p style="margin-bottom:0;">Label</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e65 ">
                  <p style="margin-bottom:0;">ListToObjects</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e59 ">
                  <p style="margin-bottom:0;">Method Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e65 ">
                  <p style="margin-bottom:0;">listToObjects</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e59 ">
                  <p style="margin-bottom:0;">Function Definition Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e65 ">
                  <p style="margin-bottom:0;">ListToObjects</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e59 ">
                  <p style="margin-bottom:0;">ClassName</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d284629e65 ">
                  <p style="margin-bottom:0;">ListToObjectsFunctionImplementation</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save the new function.
5. See also: [Replacing Plans from the Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.comms_replacing_plans_from_the_asset_viewer.htm&language=en_US)