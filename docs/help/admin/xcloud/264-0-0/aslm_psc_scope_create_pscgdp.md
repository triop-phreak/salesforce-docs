---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c21473b1d7c695a376654265f5954f75721aca162534e3778e2ddee3ed2d2ee6
title: Create a Product Service Campaign Group Definition Partner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_scope_create_pscgdp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_create_pscgdp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20b27a3467e935961e9a4739654efd38b96477f4541e26d0f95642c316fab603
description: Specify information about the coordinating partner, such as a supplier or a distributor, that needs to be communicated regarding a particular product service campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign Group Definition Partner

Specify information about the coordinating partner, such as a supplier or a distributor, that needs to be communicated regarding a particular product service campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19107e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19107e69 ">To create and update Product Service Campaign Group Definition Partners</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19107e69 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added pick-list values for the Type field.

1. From the App Launcher, find and select **Product Service Campaign Group Definition Partners**.
2. Click **New**.
    
    The name of the record is automatically populated.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d19107e117-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d19107e117-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d19107e117-option" id="d19107e128">Product Service Campaign Group Definition</th>

            <td style="vertical-align:top;" headers="d19107e117-desc d19107e128">The product service campaign group definition associated with the product service
              campaign group definition partner.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d19107e117-option" id="d19107e137">Related Record</th>

            <td style="vertical-align:top;" headers="d19107e117-desc d19107e137">The associated product service campaign definition and product service campaign group
              definition cause records.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d19107e117-option" id="d19107e146">Type</th>

            <td style="vertical-align:top;" headers="d19107e117-desc d19107e146">The role of the partner.<div><a name="aslm_psc_scope_create_pscgdp__ul_hqn_r2f_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgdp__ul_hqn_r2f_ngc">
                  <li>Manufacturer</li>

                  <li>Importer</li>

                  <li>Supplier</li>

                  <li>Seller</li>

                  <li>Dealer</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d19107e117-option" id="d19107e175">Account</th>

            <td style="vertical-align:top;" headers="d19107e117-desc d19107e175">The associated account of the partner.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d19107e117-option" id="d19107e185">Engagement Channel Type</th>

            <td style="vertical-align:top;" headers="d19107e117-desc d19107e185">The channel of communication with the partner.<div><a name="aslm_psc_scope_create_pscgdp__ul_hmh_t2f_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgdp__ul_hmh_t2f_ngc">
                  <li>Snail Mail</li>

                  <li>Email</li>

                  <li>Phone</li>

                  <li>Website</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d19107e117-option" id="d19107e211">Point Of Contact</th>

            <td style="vertical-align:top;" headers="d19107e117-desc d19107e211">The point of contact for the partner.</td>

          </tr>
        </tbody></table>
4. Save your work.