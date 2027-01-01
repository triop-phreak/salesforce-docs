---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92c9bdc8ef1a8eb2ac1b55d7eb1fba0d42da95e3e43fbcfe486433c261729df1
title: Set Up Entitlement and Asset Lookup Filters on Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_setting_filtered_lookups.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_setting_filtered_lookups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65eb7736be7966d528477f3a320595ab4eef108dc36c663290d1968193069f97
description: Set up lookup filters on entitlement-related case fields to restrict the entitlements that users can select on a case.
products:
  - Service Cloud
release: "264"
---
# Set Up Entitlement and Asset Lookup Filters on Cases

Set up lookup filters on entitlement-related case fields to restrict the entitlements that users can select on a case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184323e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e58 ">To set up entitlement-related lookups on cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e58 ">Manage Entitlements</td>

          </tr>
        </tbody>
      </table>

For example, when experience users create a case and use the lookup on the Entitlement Name field, you can set up lookup filters so they can choose only entitlements registered to their account or contact.

1. From Setup, enter Entitlement Settings in the Quick Find box, then select **Entitlement Settings**.
2. Choose the item(s) you'd like returned in the lookup fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184323e119">Lookup Field on Cases</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184323e122">Click...</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184323e125">To Return...</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Lookup Field on Cases" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d184323e119 "><samp class="parmname">Asset</samp></td>

                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Same account on the case</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">
                  <p>Assets registered to the account on the case.</p>
                  <div>
                    <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png" alt="Tip"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If you want the lookup field to return all assets that share
                          an account with the case, select only this option.</div>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Same contact on the case</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">Assets registered to the contact on the case.</td>

              </tr>
              <tr class="">
                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Entitlements on the case's account</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">Assets associated with entitlements that belong to the case’s
                  account.</td>

              </tr>
              <tr class="">
                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Entitlements on the case's contact</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">
                  <p>Assets associated with entitlements related to the case’s contact.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In Lightning Experience,
                        the Entitlements related list isn’t available on Contacts.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Lookup Field on Cases" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d184323e119 "><samp class="parmname">Entitlement</samp></td>

                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Active status</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">Entitlements with an Active <samp class="parmname">Status</samp>.</td>

              </tr>
              <tr class="">
                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Same account on the case</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">Entitlements associated with the account on the case.</td>

              </tr>
              <tr class="">
                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Same asset on the case</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">Entitlements associated with the asset on the case.</td>

              </tr>
              <tr class="">
                <td data-label="Click..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e122 "><samp class="parmname">Same contact on the case</samp></td>

                <td data-label="To Return..." class="slds-cell-wrap" style="vertical-align:top;" headers="d184323e125 ">Entitlements associated with the contact on the case.</td>

              </tr>
            </tbody>
          </table>Choosing multiple items acts as an AND function, so the more items you select, the more it restricts the options returned. For example, choosing Same account on the case and Same contact on the case means the Asset lookup field only returns assets registered to both the account and the contact on the case.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip Choose items that match the way your support reps verify support eligibility. For example, choose the account-related items if your support reps verify support eligibility based on accounts.
3. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note Equivalent lookup filters aren’t available for work orders.