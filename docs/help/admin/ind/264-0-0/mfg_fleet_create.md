---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7476fd09d29a9583cfad2f35c47d5a5949e9a8d27f6fffc7339ce5b51e8c8d5
title: Create Fleets in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_fleet_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_fleet_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f67267f5f9ccf2ed65c05d378654d8912458f2e602f99fb5fbbae9652ccb2f2
description: Create a fleet to track the activities of a group of assets and to capture key details such as the type of the fleet, the duration when the fleet is operational, and the owner of the fleet.
products:
  - Manufacturing
release: "264"
---
# Create Fleets in Manufacturing Cloud

Create a fleet to track the activities of a group of assets and to capture key details such as the type of the fleet, the duration when the fleet is operational, and the owner of the fleet.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33772e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33772e69 ">To create fleets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33772e69 ">Use Fleet Management Features</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fleets**.
2. Click **New**.
3. Enter a name for the fleet.
4. Search for and select a parent fleet, if applicable.
5. Select the date from when the fleet is operational.
6. Select the date until when the fleet is operational.
7. In Current Owner, select an account.
8. Select the type.
    - Employee
    - Material
    - Executive
    - Commercial
9. Select the status.
    - Active
    - Inactive
10. Save your changes.