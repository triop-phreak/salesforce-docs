---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 559fe0cf95de1c761ea1e7e7c3918264b8917fe39db17b59584d8a8e901d5e61
title: Create a Product Service Campaign Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_scope_create_pscd.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_create_pscd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16ccfff304739b188daeda4e9ed03989c1a48eb1deee31cceeb0b600351dad3
description: Specify information about the product or part that is impacted in a product service campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign Definition

Specify information about the product or part that is impacted in a product service campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16955e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16955e69 ">To create and update Product Service Campaign Definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16955e69 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Service Campaign Definitions**.
2. Click **New**.
    
    The name of the record is automatically populated.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d16955e117-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d16955e117-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e128">Product Service Campaign Group Definition</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e128">The product service campaign group definition associated with the product service
              campaign definition.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e137">Product</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e137">The impacted product of a product service campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e146">Description</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e146">The description of the product service campaign definition.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e155">Make Name</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e155">The make name on the product record related to the product service campaign definition.<div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="aslm_psc_scope_create_pscd__note_umq_nmc_pgc"><a name="aslm_psc_scope_create_pscd__note_umq_nmc_pgc"><!-- --></a><span class="slds-text-title_caps">Note</span> This field is derived from the associated product record.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e170">Model Name</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e170">The model name on the product record related to the product service campaign definition.<div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="aslm_psc_scope_create_pscd__note_ynx_nmc_pgc"><a name="aslm_psc_scope_create_pscd__note_ynx_nmc_pgc"><!-- --></a><span class="slds-text-title_caps">Note</span> This field is derived from the associated product record.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e184">Model Year</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e184">The model year on the product record related to the product service campaign definition.<div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="aslm_psc_scope_create_pscd__note_pw1_4mc_pgc"><a name="aslm_psc_scope_create_pscd__note_pw1_4mc_pgc"><!-- --></a><span class="slds-text-title_caps">Note</span> This field is derived from the associated product record.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e198">Business Brand</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e198">The business brand on the product record related to the product service campaign definition.<div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="aslm_psc_scope_create_pscd__note_rsd_4mc_pgc"><a name="aslm_psc_scope_create_pscd__note_rsd_4mc_pgc"><!-- --></a><span class="slds-text-title_caps">Note</span> This field is derived from the associated product record.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e212">Impacted Unit Count</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e212">The actual number of units impacted of the product service campaign definition.<div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="aslm_psc_scope_create_pscd__note_by3_ylc_pgc"><a name="aslm_psc_scope_create_pscd__note_by3_ylc_pgc"><!-- --></a><span class="slds-text-title_caps">Note</span> The value for the impacted unit count is rolled up to the parent
                      product service campaign group definition.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e226">Manufacturer Location</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e226">The location of the manufacturer associated with the product service campaign
              definition.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e235">Starting Serial Number</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e235">The serial number of the first impacted item in a serialized batch of items associated
              with a product service campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e245">Ending Serial Number</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e245">The serial number of the last impacted item in a serialized batch of items associated
              with a product service campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e254">Production Start Date</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e254">The date when a manufacturer began production for a faulty product associated with a
              product service campaign. </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d16955e117-option" id="d16955e263">Production End Date</th>

            <td style="vertical-align:top;" headers="d16955e117-desc d16955e263">The date when a manufacturer ended production for a faulty product associated with a
              product service campaign.</td>

          </tr>
        </tbody></table>
4. Save your work.