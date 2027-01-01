---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71ec7c704f96055f722bfa486b51fa4e870228a85e8c6f3dd50d7c81b19b60f4
title: Create a Product Service Campaign Definition Partner Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_scope_create_pscdpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_create_pscdpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0dd655096b10455c7635c1755439532b41b1dade0b6c8443e45b2ce305f238f
description: Specify information about the partner-held inventory of the items that are impacted by a product service campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign Definition Partner Inventory

Specify information about the partner-held inventory of the items that are impacted by a product service campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33862e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33862e69 ">To create and update Product Service Campaign Definition Partner Inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33862e69 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added pick-list values for these fields.

- Partner Type
- Inventory Status

1. From the App Launcher, find and select **Product Service Campaign Definition Partner Inventory**.
2. Click **New**.
    
    The name of the record is automatically populated.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d33862e125-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d33862e125-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e136">Product Service Campaign Definition</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e136">The product service campaign definition associated with the product service campaign
              definition partner inventory.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e145">Partner Type</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e145">The role of the partner associated with a product service campaign.<div><a name="aslm_psc_scope_create_pscdpi__ul_sgc_22f_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscdpi__ul_sgc_22f_ngc">
                  <li>Distributor</li>

                  <li>Seller</li>

                  <li>Dealer</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e168">Partner Account</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e168">The account associated with the product service campaign definition partner
              inventory.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e177">Product Item</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e177">The unsold inventory of the partner associated with a product service
              campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e187">Point Of Contact</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e187">The point of contact for the partner associated with a product service
              campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e196">Inventory Status</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e196">The status of inventory at each partner location.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33862e125-option" id="d33862e205">Unsold Inventory Quantity</th>

            <td style="vertical-align:top;" headers="d33862e125-desc d33862e205">The number of unsold and impacted inventory units.</td>

          </tr>
        </tbody></table>
4. Save your work.