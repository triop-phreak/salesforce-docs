---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d793e4368fab1cce4b186e8e26c35a997e3cccfbea7293f2475f15a38b0e2ac
title: Set up the Google Maps API Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_the_google_maps_api_key_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_the_google_maps_api_key_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0026c3aea61510eef75747787127ef58b384779d97723dfd487b942a7ea3ad4
description: Did you know that the Group Voluntary Benefits Application supports Google Map APIs to automatically populate address fields?
products:
  - Insurance
release: "264"
---
# Set up the Google Maps API Key

Did you know that the Group Voluntary Benefits Application supports Google Map APIs to automatically populate address fields?

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Google Map API functionality is not bundled with Group Voluntary Benefits Application.

However, by default, this functionality is disabled for all OmniScripts. To enable the Google Map API functionality:

1. Enable location services in your browser.
2. In the App Launcher, search for OmniScript and open **Vlocity OmniScript Designer**.
3. Using the Find in page bar, search for the OmniScript you want to modify and open its active version.
4. Click **Deactivate Version**. This will take a couple of minutes.
5. Locate the Type Ahead Block component that you want to enable the functionality for and open its **Properties**.
6. Scroll down the Properties tab and deselect **Use data JSON**.
7. In **GOOGLE MAPS AUTOCOMPLETE** , select **Enable Google Maps Autocomplete**.
8. Enter the API Key in the **Google Maps API Key** field.
9. Click **Activate Version**. And that's all there is to it!
    
    Here's a list of the OmniScripts and their respective components that support this functionality in the Group Voluntary Benefits application.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d300244e135">
                  <p style="margin-bottom:0;">Type/SubType</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d300244e141">
                  <p style="margin-bottom:0;">OmniScript Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d300244e147">
                  <p style="margin-bottom:0;">Element Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Type/SubType" class="slds-cell-wrap" style="vertical-align:top;" headers="d300244e135 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">InsAccount/UpdateBillingAddress</strong>
                  </p>
                </td>

                <td data-label="OmniScript Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d300244e141 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">AccountUpdateBillingAddress</strong>
                  </p>
                </td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d300244e147 ">
                  <p>
                    <strong class="uicontrol">CurrentAddress</strong>
                  </p>
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Billing Address</strong>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>