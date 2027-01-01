---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c5209e146d4bd8335a03c531c37fe13f7ab2c689ac1664b79f6e90170ae6c9b
title: Create an Annual Emissions Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_an_annual_emissions_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_annual_emissions_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4582a98e14fcf9763a1b6648c3042a0cab47bae45f6ed958074f82eec8ec366
description: An annual emissions inventory aggregates emissions from carbon footprint records. You can create one annual emissions inventory record for an account for a specific year.
products:
  - Net Zero
release: "264"
---
# Create an Annual Emissions Inventory

An annual emissions inventory aggregates emissions from carbon footprint records. You can create one annual emissions inventory record for an account for a specific year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34199e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34199e72 "> To create an annual emissions inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34199e72 ">Carbon Accounting User AND Lock and Recalculate Carbon Footprints User</td>

          </tr>
        </tbody>
      </table>

For extended organizational boundaries, you can create multiple inventories in the same org for the different accounts in the company hierarchy. Net Zero Cloud considers the annual emissions inventory that doesn’t relate to any account as the parent company annual emissions inventory. We recommend that you always relate the annual emissions inventory to an account.

1. From the App Launcher, find and select **Annual Emissions Inventories**.
2. Click **New**.
3. Enter an inventory name.
4. Select the year that the carbon emissions inventory data corresponds to.
5. Select the account name of the company, its subsidiary, or its business unit.
6. To override the calculated values, enter the override values. Net Zero Cloud recalculates the total emissions values by using only the override values, not by aggregating the carbon footprint records.
7. From the Scope 2 Emissions Type dropdown, select how the total scope 2 emissions are calculated from market- or location-based emissions.
    
    By default, scope 2 electricity emissions are calculated from location-based emissions.
8. From the Scope 3 Emissions Type dropdown, select how the total scope 3 emissions are calculated from market- or location-based emissions.
    
    By default, emissions are calculated from location-based emissions.
9. Save your changes.