---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a13f8e0330a50e75ee71fa8fb07e726425b9943d8afbc1dc42fdd05956f4e53
title: Select Images for Property Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_select_images_for_property_claims_510104.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_select_images_for_property_claims_510104.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4350f45c90532569c3fa4f50f44171cb63b4e0a2def569ed3af4e4a10fac8c46
description: If images for the Property claims FNOL process aren't displaying correctly, configure them in the OmniScript.
products:
  - Insurance
release: "264"
---
# Select Images for Property Claims

If images for the Property claims FNOL process aren't displaying correctly, configure them in the OmniScript.

1. Use the App Launcher to navigate to OmniScripts.
2. Find the OmniScript:
    
    - Type/Subtype - Insproperty/claimsFSC
    - OmniScript Name - propertyClaimFNOLFsc
3. Deactivate the OmniScript.
4. Navigate to the element **enterDetailsofAccident**.
5. Select the element titled **peril**.
6. Scroll down to Options, and select these images for the options.
    
    Mostly, when you select the first image, that is the umbrella, the other images get selected automatically as originally configured.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67959e101">
                  <p style="margin-bottom:0;">Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67959e107">
                  <p style="margin-bottom:0;">Image Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Water</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">Umbrella</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Fire</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">Fire</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Vandalism</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">Vandalism</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">EarthQuake</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">EarthQuake</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Flooding</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">Flooding</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Burglary</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">Burglary</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Personal Liability</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">liability</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Guest Injury</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">GuestInjuryPNG</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e101 ">
                  <p style="margin-bottom:0;">Windstorm</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e107 ">
                  <p style="margin-bottom:0;">Windstorm</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Navigate to the next step, called **description**, in the same block.
8. If you don't see the image next to **Description**, edit the text to add the image DetailDocument from the **Image List**.
9. Navigate to the element **propertyDamagedDetails**.
10. Scroll down to Options and select these images:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67959e308">
                  <p style="margin-bottom:0;">Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67959e314">
                  <p style="margin-bottom:0;">Image Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e308 ">
                  <p style="margin-bottom:0;">Exterior of the House</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e314 ">
                  <p style="margin-bottom:0;">ExteriorOfHouse</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e308 ">
                  <p style="margin-bottom:0;">Interior of the House</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e314 ">
                  <p style="margin-bottom:0;">interionHousy</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e308 ">
                  <p style="margin-bottom:0;">Contents within the house</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e314 ">
                  <p style="margin-bottom:0;">ContentsWithin</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e308 ">
                  <p style="margin-bottom:0;">Other structures in property</p>
                </td>

                <td data-label="Image Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e314 ">
                  <p style="margin-bottom:0;">otherStructures</p>
                </td>

              </tr>
            </tbody>
          </table>
11. Click **Save**.
12. Activate the OmniScript.