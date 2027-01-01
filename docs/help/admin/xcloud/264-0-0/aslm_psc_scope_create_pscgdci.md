---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a858af325eb34024078731627cfb8370521a9cf7f22f16562e23809b3fbf19b
title: Create a Product Service Campaign Group Definition Causal Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_scope_create_pscgdci.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_create_pscgdci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 108c2c1b14ce709b5d03701da6fd26a3895a0a053f79bc2e6f97547f27a1ca97
description: Specify information about the impacted item that caused the service campaign to be initiated, such as an airbag that needs to be repaired or replaced.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign Group Definition Causal Item

Specify information about the impacted item that caused the service campaign to be initiated, such as an airbag that needs to be repaired or replaced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5181e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5181e71 ">To create and update Product Service Campaign Group Definition Causal Items</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5181e71 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Service Campaign Group Definition Causal Items**.
2. Click **New**.
    
    The name of the record is automatically populated.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d5181e119-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d5181e119-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e130">Product Service Campaign Group Definition</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e130">The product service campaign group definition associated with the product service
              campaign group definition causal item.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e139">Product</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e139">The faulty product that is the cause of a product service campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e148">Description</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e148">The description of the product service campaign group definition causal item.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e157">Make Name</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e157">The make name on the product record related to the product service campaign group
              definition causal item.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e167">Model Name</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e167">The model name on the product record related to the product service campaign group
              definition causal item.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e176">Model Year</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e176">The model year on the product record related to the product service campaign group
              definition causal item.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e185">Business Brand</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e185">The business brand on the product record related to the product service campaign group
              definition causal item.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e194">Remediation Type</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e194">The remediation plan for a product service campaign.<div><a name="aslm_psc_scope_create_pscgdci__ul_yjj_mdf_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgdci__ul_yjj_mdf_ngc">
                  <li>Replace</li>

                  <li>Repair</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d5181e119-option" id="d5181e214">Replacement Request Type</th>

            <td style="vertical-align:top;" headers="d5181e119-desc d5181e214">The type of replacement requested for a product service event.<div><a name="aslm_psc_scope_create_pscgdci__ul_idm_ndf_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgdci__ul_idm_ndf_ngc">
                  <li>Request a Product Return with Credit</li>

                  <li>Request Credit without Product Return</li>

                </ul>
              </div>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="aslm_psc_scope_create_pscgdci__note_kbq_n4j_pgc"><a name="aslm_psc_scope_create_pscgdci__note_kbq_n4j_pgc"><!-- --></a><span class="slds-text-title_caps">Note</span> If the replacement type is for a product return with credit,
                      dealers can return causal parts to their supplier or original equipment manufacturer and
                      receive credit from them. If the replacement type is for credit without product return,
                      dealers can scrap the causal parts without returning them and still receive credit from
                      their supplier or original equipment manufacturer.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody></table>
4. Save your work.