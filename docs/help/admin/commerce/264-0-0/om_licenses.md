---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d07b8e32c82a918f6bb0bc58174d197372b33da707faee53fc64c126ae31506
title: Salesforce Order Management Licenses and Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32f1a26503fe4cf94e084d5a0d98151371ee459391ba8532a6302e51a33560bc
description: Salesforce Order Management (SOM) license allocations are based on either the anticipated gross merchandise volume (GMV) of the order summary record or the number of order summary records created. Order summary records can be either managed or unmanaged.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Salesforce Order Management Licenses and Allocations

Salesforce Order Management (SOM) license allocations are based on either the anticipated gross merchandise volume (GMV) of the order summary record or the number of order summary records created. Order summary records can be either managed or unmanaged.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Licenses and Related Limits

This table lists the licenses available for SOM. You can purchase as many licenses as you need, but you can’t mix and match licenses. For example, you can’t mix OM Growth PPO with OM Growth GMV.

Some limits shown in the table are per license. For example, one OM Starter PPO license includes 100 MB of data storage per org. If you buy six OM Starter PPO licenses, you get 600 MB of data storage. Some limits are absolute, for example, the number of fulfillment order Connect API calls per hour, per org is 25,000, regardless of how many OM Starter PPO licenses you buy.

All limits, whether quantity or dollar amount, are per org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:11.523588553750967%">
          <col style="width:11.523588553750967%">
          <col style="width:11.523588553750967%">
          <col style="width:11.678267594740912%">
          <col style="width:11.446249033255993%">
          <col style="width:11.523588553750967%">
          <col style="width:11.523588553750967%">
          <col style="width:7.733952049497293%">
          <col style="width:11.523588553750967%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e84">License </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e87">Order Visibility (PPO)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e90">Unmanaged Orders (GMV)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e93">OMLite Included in Commerce on Core (B2B/D2C) PPO</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e96">OMLite Included in Commerce on Core (B2B/D2C) GMV</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e100">OM Starter PPO</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e103">OM Growth PPO</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e106">OM Growth GMV</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27790e109">Omnichannel Inventory</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Managed orders</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">1,000 per license</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">$1,000 per license</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">1,000 per license</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">1,000 per license</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">$1,000 per license</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Unmanaged orders</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">1,000 per license</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">$1,000 per license</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">10 per license</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">3,000 per license</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">3,000 per license</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">—</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Permission sets for internal users</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">100,000</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">100,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">100,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">100,000</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">100,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">100,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">100,000</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">50,000</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Data storage per org</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">50 MB per license</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">50 MB per license</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">—</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">100 MB per license</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">100 MB per license</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">50 MB per license</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">API Calls per Day, per org</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">1,000 per license</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">1,000 per license</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">—</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">1,000 per license</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">1,000 per license</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">1,000 per license</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">High-Volume Platform Events</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">—</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">100 per license</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">100 per license</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">100 per license</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Scheduled Path Flows</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">—</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">100 per license</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">100 per license</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">100 per license</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Create Order Summary connect API calls per hour, per org</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">100,000</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">100,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">112,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">112,000</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">130,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">130,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">
              <p>30,000</p>
              <p style="margin-bottom:0;">1,000 additional per license</p>
            </td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Fulfillment Order connect API calls per hour</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">25,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">25,000</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">90,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">90,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">
              <p>90,000</p>
              <p style="margin-bottom:0;">3,000 additional per license</p>
            </td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Order Summary/Order Payment connect API calls per hour</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">60,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">60,000</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">60,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">60,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">
              <p>60,000</p>
              <p style="margin-bottom:0;">2,000 additional per license</p>
            </td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Routing connect API calls per hour</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">—</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">180,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">180,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">180,000</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">—</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Omnichannel Inventory locations</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">20</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">20</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">20</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">500</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">20</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">100</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Omnichannel Inventory API family limit per hour</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">300,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">300,000</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">300,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">300,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">300,000</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">300,000</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e84 ">Omnichannel Inventory API upload limit per hour</td>

            <td data-label="Order Visibility (PPO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e87 ">—</td>

            <td data-label="Unmanaged Orders (GMV)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e90 ">—</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e93 ">2,000</td>

            <td data-label="OMLite Included in Commerce on Core (B2B/D2C) GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e96 ">2,000</td>

            <td data-label="OM Starter PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e100 ">2,000</td>

            <td data-label="OM Growth PPO" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e103 ">2,000</td>

            <td data-label="OM Growth GMV" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e106 ">2,000</td>

            <td data-label="Omnichannel Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d27790e109 ">2,000</td>

          </tr>
        </tbody>
      </table>

## Definitions That Affect Licenses

OM Growth PPO

OM Grown PPO (Price Per Order) is an Order Management license that is sold in blocks of 1,000 Order Summary records. When you purchase a single Order Management license, you get 1,000 managed order summary records.

OM Growth GMV

OM Grown GMV is the fully featured Order Management license that is sold in blocks of US$1,000 or the equivalent amount in whichever currency you’re using. When you purchase a single Order Management license, you get the gross merchandise value of $1,000 of managed order summary records. For example, if your average order value is $100, you get 10 order summary records.

Managed Order

Managed orders use Order Management for order lifecycles, which lets you use internal actions, such as fulfillment, routing, discount, and return. Managed order summaries count toward the number of order summaries allowed by your license.

Unmanaged Order

Unmanaged orders are historical orders that you bring into the system so that you can have a complete record of a customer’s order history. Because these orders are unmanaged, you can’t take internal actions, such as discounting or returning.

Commerce on Core with OMLite

The Commerce licenses—Connected Commerce, B2B Commerce Growth, and D2C Commerce Growth—all contain OMLite, which provides the most basic Order Management functionality. With OMLite, you can create managed and unmanaged orders and perform cancel and return actions on managed orders.

High-Volume Platform Events (Delivery)

There are two types of platform events: standard and custom. Standard events are defined by Salesforce while custom events are defined by the user, including Real-Time Event Monitoring events. The delivery allocation determines how many event notifications can be delivered to CometD and Pub/Sub API subscribers, empApi Lightning components, and event relays. Delivery allocation excludes non-API subscribers, such as Apex triggers, flows, and Process Builder processes. For more information, see [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm).

Connect APIs

You’re allocated a specific amount of Connect API calls for each product area. For example, Create Order Summary allocates 30,000 per hour. The GMV license allocates an additional amount per quantity purchased. Connect APIs have an hourly limit.

sObject APIs

You get a certain number of API calls in a 24-hour period equal to the number of records that you purchase. For example, if you purchase 100,000 orders over your contract period, you get 100,000 sObject API calls in a 24-hour time period.

Omnichannel Inventory Additional Locations 100

You can purchase additional quantities of Omnichannel Inventory locations in blocks of 100.

## Licenses for Internal Users

As an internal user, you can use a Salesforce Standard License, a Sales Cloud or Service Cloud standard user license, or an Identity license paired with the Order Management permission set.

- **[Track Entitlements by Setting a Billing Type](https://help.salesforce.com/s/articleView?id=commerce.om_set_billing_type.htm&release=264.0.0&type=5)**  
    Control how order summary records are counted against entitlements by assigning a billing type to your sales channels.

#### See Also

- [Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_order_management.htm&release=264.0.0&type=5 "Order Management is your central hub for handling all aspects of the order lifecycle, including order capture, fulfillment, shipping, payment processing, and service.")
- [Order Management Lifecycle Types](https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_types.htm&release=264.0.0&type=5 "An order summary’s lifecycle type specifies whether you manage it with Order Management features.")
- [Order Management Editions](https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&release=264.0.0&type=5 "Learn about the editions and user interfaces that support Order Management.")