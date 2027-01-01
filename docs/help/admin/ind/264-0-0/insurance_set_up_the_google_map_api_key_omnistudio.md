---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aa886a44ae2d47be7c5cc6537d0d280168ae591eb72c46dc7a7e1fc2b9644ad
title: Set up the Google Map API Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_the_google_map_api_key_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_the_google_map_api_key_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b5d294b7b5be5c49e408a807b1d35ddf40c82c29d6d6e3ea575ac5862dc556a
description: Use Google Map APIs to automatically populate address fields in the Property and Casualty application.
products:
  - Insurance
release: "264"
---
# Set up the Google Map API Key

Use Google Map APIs to automatically populate address fields in the Property and Casualty application.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Google Map API functionality is not bundled with Property and Casualty Application.

1. Enable location services in your browser.
2. In the App Launcher, search for OmniScript and open **Vlocity OmniScript Designer**.
3. Using the Find in page bar, search for the OmniScript you want to modify and open its active version.
4. Click **Deactivate Version**. This will take a couple of minutes.
5. Locate the Type Ahead Block component that you want to enable the functionality for and open its **Properties**.
    
    For information on which OmniScripts and components you can modify in the Property and Casualty application, see this [table](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_the_google_map_api_key_omnistudio.htm&release=264.0.0&type=5)
6. Scroll down the Properties tab and deselect **Use data JSON**.
7. In **GOOGLE MAPS AUTOCOMPLETE** , select **Enable Google Maps Autocomplete**.
8. Enter the API Key in the **Google Maps API Key** field.
9. Click **Activate Version**.
    
    Here's a list of the OmniScripts and their respective components that support this functionality in the Property and Casualty application. By default, this functionality is disabled for all OmniScripts.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70566e142">
                  <p style="margin-bottom:0;">Type/SubType</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70566e148">
                  <p style="margin-bottom:0;">OmniScript Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70566e154">
                  <p style="margin-bottom:0;">Element Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Type/SubType" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e142 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Account/EstablishAccount</strong>
                  </p>
                </td>

                <td data-label="OmniScript Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e148 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">MatchorCreateAccountContacts</strong>
                  </p>
                </td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e154 ">
                  <p>
                    <strong class="uicontrol">AccountSearch</strong>
                  </p>
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">newAddress</strong>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/SubType" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e142 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">ins/SetupPaymentPlan</strong>
                  </p>
                </td>

                <td data-label="OmniScript Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e148 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">PaymentPlanSetUp</strong>
                  </p>
                </td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e154 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">billingAddress</strong>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/SubType" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e142 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">lwcAccount/UpdateBillingAddress</strong>
                  </p>
                </td>

                <td data-label="OmniScript Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e148 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">AccountUpdateBillingAddress</strong>
                  </p>
                </td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e154 ">
                  <p>
                    <strong class="uicontrol">CurrentAddress</strong>
                  </p>
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">BillingAddress</strong>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/SubType" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e142 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">property/HomeQuote</strong>
                  </p>
                </td>

                <td data-label="OmniScript Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e148 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Homeowners Quote</strong>
                  </p>
                </td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e154 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">propertyAddress</strong>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/SubType" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e142 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">watercraft/multiVesselQuote</strong>
                  </p>
                </td>

                <td data-label="OmniScript Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e148 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Marine - Multi Vessel</strong>
                  </p>
                </td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d70566e154 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">mopAddress</strong>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>