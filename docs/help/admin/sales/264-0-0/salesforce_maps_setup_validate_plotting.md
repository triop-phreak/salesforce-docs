---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d63baf4157baed6bbd30c9f4725a607dc728f5d64aec4989695690ed618b00
title: Validate That Records Plot Correctly in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_validate_plotting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_validate_plotting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b2c5fcf115e20325c467f95ee32209f8dedad0b218a513c5590fddd1a4045ef
description: After geocoding data, verify that records appear in the correct geographic locations on the map. To validate settings, plot a temporary marker layer and confirm that records appear in the expected geographic locations.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Validate That Records Plot Correctly in Salesforce Maps

After geocoding data, verify that records appear in the correct geographic locations on the map. To validate settings, plot a temporary marker layer and confirm that records appear in the expected geographic locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2888e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e80 ">To create and plot marker layers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e80 ">Folder Permissions, and Create Data Layers granted through a Salesforce Maps permission group</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Maps, select **Layers** | **New** | **Marker Layer**.
2. Select one of your base objects, and click **Plot**.
3. Confirm that records appear in roughly the correct locations on the map.
4. If records don't plot, spot-check one that failed: confirm that its address fields are populated and valid and that the base object's address source and latitude and longitude fields are accurate. Then re-run a geocoding batch.
5. When you're done, you can either remove the temporary layer or keep it for future validation.