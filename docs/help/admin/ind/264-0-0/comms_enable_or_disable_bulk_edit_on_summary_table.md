---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff53d4b50abe74107f009145fcb097fc1305ed845f2cdb6202752572dc77d5a6
title: Enable or Disable Bulk Edit on Summary Table (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_or_disable_bulk_edit_on_summary_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_or_disable_bulk_edit_on_summary_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08d1f6ee81240be3811628d7be94258053df904782c14804c57702dd13a8c9ce
description: You can control the bulk edit feature on the Summary page in Enterprise Sales Management using the enableBulkEdit flag on the b2bSampleAppCard.
products:
  - Communications
release: "264"
---
# Enable or Disable Bulk Edit on Summary Table (Managed Package)

You can control the bulk edit feature on the Summary page in Enterprise Sales Management using the enableBulkEdit flag on the b2bSampleAppCard.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

The enableBulkEdit and enableSpreadsheet flags control whether the edit icon on the Summary page is visible to users and how it functions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.328611898016998%">
          <col style="width:30.31161473087819%">
          <col style="width:41.359773371104815%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38166e110">
              <p style="margin-bottom:0;"><samp class="parmname">enableBulkEdit</samp></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38166e117">
              <p style="margin-bottom:0;"><samp class="parmname">enableSpreadsheet</samp></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38166e124">
              <p style="margin-bottom:0;">Resulting UI Behavior</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="enableBulkEdit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e110 ">true</td>

            <td data-label="enableSpreadsheet" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e117 ">true</td>

            <td data-label="Resulting UI Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e124 ">The edit icon shows a popover to choose between Bulk Edit and Inline Edit. </td>

          </tr>
          <tr class="">
            <td data-label="enableBulkEdit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e110 ">true</td>

            <td data-label="enableSpreadsheet" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e117 ">false</td>

            <td data-label="Resulting UI Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e124 ">The edit icon directly opens the Bulk Edit modal. </td>

          </tr>
          <tr class="">
            <td data-label="enableBulkEdit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e110 ">false</td>

            <td data-label="enableSpreadsheet" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e117 ">true</td>

            <td data-label="Resulting UI Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e124 ">The edit icon opens the Inline Attribute modal. </td>

          </tr>
          <tr class="">
            <td data-label="enableBulkEdit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e110 ">false</td>

            <td data-label="enableSpreadsheet" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e117 ">false</td>

            <td data-label="Resulting UI Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38166e124 ">The edit icon is disabled. </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Locate the enableBulkEdit flag and set its value to true or false, as needed.
4. Save your changes to apply the new behavior.