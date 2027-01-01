---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57baa62748c92f1c1e1bc03f588e8242a891c641e64a3e19f931c2e2a031c321
title: Set Up Transit Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_transit_time_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_transit_time_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48b61568817daedeadae5964f676714642fa36df1ec9ff2ee3fff45c3fa08d04
description: Define expected transit durations for partner inventory between locations, link partner accounts to locations, and assign default lead times at the account level. The configuration enables accurate calculation of partner inventory availability, supports reconciliation, and provides visibility into claims processing.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up Transit Time

Define expected transit durations for partner inventory between locations, link partner accounts to locations, and assign default lead times at the account level. The configuration enables accurate calculation of partner inventory availability, supports reconciliation, and provides visibility into claims processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21411e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21411e65 ">
              <p style="margin-bottom:0;">To set up the feature</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21411e65 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

## Define Transit Time Details

Create a Transit Time record to define expected movement durations between locations.

1. From the App Launcher, find and select **Transit Time**.
2. Click **New**.
3. Enter source and destination locations where partner inventory moves.
4. For Usage Type, select **Channel Partner Inventory**.
5. Enter a duration and select a duration type.
6. Set the status to **Active** and save your changes.

Transit Time and Account Lead Time records define inventory availability, support reconciliation, and provide claims visibility.

## Add Account to Location Page Layout

Optionally, link partner accounts to locations by adding the Account field to the Location page layout. This enables account-level configuration and custom rules.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click the object **Location**.
3. In the left menu, click on **Page Layouts**, and select **Location Layout**.
4. In the layout editor, click the **Fields** panel.
5. Drag the Account field from the panel and drop it onto the desired section of the page layout.
6. Save your changes.

The Account field appears on the Location page, allowing you to link partner accounts to specific locations.

## Create an Account Lead Time Record

Define default lead times at the account level for calculating partner inventory availability when no specific transit time record exists. Specify the account, lead time type, and duration to ensure consistent processing of partner inventory for reconciliation and claims.

1. From the App Launcher, find and select **Account Lead Time**.
2. Click **New**.
3. Enter a duration and select a duration type.
4. Select the partner account for which the lead time applies.
5. Select a lead time type.
6. Select the record status as **Active** to make it available for processing.
7. Save your changes.

If a transaction has no matching Transit Time record and no matching Account Lead Time record, the inventory is considered immediately available.