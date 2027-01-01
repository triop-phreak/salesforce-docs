---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc99a5ec0a3c100edaf6b51a23a20f47d97e37fe75feb21024233d47bde169de
title: Add Assets to Fleets in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_fleet_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_fleet_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eb1673eeb7fec0101512a61ae279b2ed295f4644f6d160aa919b9acc352fdd2
description: Add assets to a fleet and monitor important information such as the status of an asset in relation to the fleet, the usage of an asset, and the period when they’re a part of the fleet.
products:
  - Manufacturing
release: "264"
---
# Add Assets to Fleets in Manufacturing Cloud

Add assets to a fleet and monitor important information such as the status of an asset in relation to the fleet, the usage of an asset, and the period when they’re a part of the fleet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14365e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14365e69 ">To create fleets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14365e69 ">Use Fleet Management Features</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fleet Assets**.
2. Click **New**.
3. Search for and select an asset.
4. Search for and select a fleet.
5. Select the date from when the asset is a part of a fleet.
6. Select the date until when the asset is a part of a fleet.
7. Select the status.
    
    - Registered
    - Active
    - Assigned
    - Under Maintenance
    - Out of Service
    - Inactive
    
    The Active Asset Count field on a Fleet record considers only the Fleet Asset records that are in the Active status.
8. Save your changes.