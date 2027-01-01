---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 190662243ae0a8f54ef48a56c27c706f5da1396feab1e343633bd0dfe88998ae
title: Create Fleets in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_fleetcreate_fleets_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_fleetcreate_fleets_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1872ce6ada68b38a7a14de415fa24b36200d0335935a11d6313105dbbb8ed3f
description: Create a fleet to represent a group of vehicles that operate together or are owned by the same account.
products:
  - Automotive
release: "264"
---
# Create Fleets in Automotive Cloud

Create a fleet to represent a group of vehicles that operate together or are owned by the same account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21053e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21053e63 ">To create fleets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21053e63 ">Use Fleet Management Features</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fleets**.
2. Click **New**.
3. Enter a name for the fleet.
4. Search for and select a Parent Fleet if applicable.
5. For Effective Start Date, select the date from when the fleet is operational.
6. For Effective End Date, select the date till when the fleet is operational.
7. For Current Owner, select an Account.
8. For Type, select one of the following:
    - Employee
    - Material
    - Executive
    - Commercial
9. For Status, select **Active** or **Inactive**.
10. For Location, select the location where the fleet is either registered or has its headquarters.
11. Click **Save**.
    
    The Active Asset Count field is automatically updated based on how many active Fleet Asset records are related to the fleet.

You can create record alerts and action plans for a fleet.