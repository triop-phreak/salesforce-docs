---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9046b24da7da9a15649e0a88093ca1948e5576fea4f1ff7fb3f743a19b3878a5
title: Clone and Activate Flexcards to Get Vehicle Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_getstatusclone_the_flexcards_to_get_vehicle_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_getstatusclone_the_flexcards_to_get_vehicle_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ab81f400a265d3c885076c2ac5a8fbdf629ce2a4aa4695f9e36d3e7f285ba8b
description: Clone the predefined Flexcards and activate the new cards before you show vehicle status and metrics on the Vehicle Status Panel.
products:
  - Automotive
release: "264"
---
# Clone and Activate Flexcards to Get Vehicle Status

Clone the predefined Flexcards and activate the new cards before you show vehicle status and metrics on the Vehicle Status Panel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37440e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37440e63 ">To clone and activate a Flexcard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37440e63 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

Enable the Omnistudio Metadata setting and disable the Managed Package Runtime setting in Setup.

1. From the App Launcher, find and select **Omnistudio**.
2. In the Omnistudio app, from the navigation bar, select **Omnnistudio FlexCards**.
3. Click **ConnectedServicesVehicleStatusParentCard** and select the first version of the card.
4. Click **Clone**.
5. Enter a card name.
6. If necessary, change the card title and the description.
7. Click **Clone**.
    
    The new card is created.
8. On the new card, click **Activate**.
9. Repeat steps 2–7 for these cards.
    - ConnectedServicesVehicleSingleMetricCard
    - ConnectedServicesVehicleDisplayNameCard
    - ConnectedServicesVehicleStatusRefreshTime