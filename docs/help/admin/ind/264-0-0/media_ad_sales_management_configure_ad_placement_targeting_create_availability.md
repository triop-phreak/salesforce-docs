---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 222e35df957846a7d4c52ddcbbfcbb676775e2f9d2c4ba963dedde1fce8848d1
title: Make Targeting Options Available for Media Planners and Sales Reps in Ad Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_targeting_create_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61ce160ed842ec6a89f0e59fe989b3dc9162e2dcbb29bc5444a19dff759a9ef0
description: After the ad sales admin configure all the targeting options that the publisher has, the ad sales admin must only make available the segments and segment values that are relevant for media planners and sales reps to select in their media plans and proposals. The ability to make specific segments available ensures that ad sales admins can remove segments and values that become irrelevant after a period or were only available for a specific purpose. For example, segments related to operating systems can consists of values that are no longer relevant. Or, segments related to holiday shopping trends can be made available during the period when media planners and sales reps work on media proposals or media plans targeted towards the holiday season.
products:
  - Media
release: "264"
---
# Make Targeting Options Available for Media Planners and Sales Reps in Ad Sales Management

After the ad sales admin configure all the targeting options that the publisher has, the ad sales admin must only make available the segments and segment values that are relevant for media planners and sales reps to select in their media plans and proposals. The ability to make specific segments available ensures that ad sales admins can remove segments and values that become irrelevant after a period or were only available for a specific purpose. For example, segments related to operating systems can consists of values that are no longer relevant. Or, segments related to holiday shopping trends can be made available during the period when media planners and sales reps work on media proposals or media plans targeted towards the holiday season.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54303e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e65 ">To make targeting segments and segments value available:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e65 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Make Targeting Segments Available for Media Planners and Sales Reps

1. From the App Launcher, find and select **Ad Available Target Segments**.
2. Click **New** and complete these key aspects of the available segment:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d54303e123-option" id="d54303e127">Ad target category segment</th><td style="vertical-align:top;" headers="d54303e123-desc d54303e127">The segment that's available for media planners and sales reps to select and use in their targeting criteria for media proposals and media plans.</td></tr><tr class=""><th style="vertical-align:top;" headers="d54303e123-option" id="d54303e136">Ad target category</th><td style="vertical-align:top;" headers="d54303e123-desc d54303e136">The targeting category that the selected ad target category segment is a part of. When media planners and sales reps create their targeting criteria for a media proposal or a media plan, all the available segments and segment values are group within the category.</td></tr><tr class=""><th style="vertical-align:top;" headers="d54303e123-option" id="d54303e145">Product</th><td style="vertical-align:top;" headers="d54303e123-desc d54303e145">The product that the segment is only available for. When media planners and sales reps create their targeting criteria for a media proposal or a media plan, the segment is only available for the selected product.</td></tr><tr class=""><th style="vertical-align:top;" headers="d54303e123-option" id="d54303e154">Product Classification</th><td style="vertical-align:top;" headers="d54303e123-desc d54303e154">The product classification that the segment is only available for. When media planners and sales reps create their targeting criteria for a media proposal or a media plan, the segment is only available for the products that are created using the selected product classification.</td></tr><tr class=""><th style="vertical-align:top;" headers="d54303e123-option" id="d54303e163">Media type</th><td style="vertical-align:top;" headers="d54303e123-desc d54303e163">The media type specifies the type of ad products that the segment is available for. If a segment is only for Digital ad products. For segments that span across digital ad products and the services that you company offers, select None.</td></tr></tbody></table>
3. Save your changes.

![Segment Availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Segment Availability

The ad sales admin at Gotham Media has made the Age Group and Education Level segments of the Demographics category, and Country and State segments on the Geography category available:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:33.33333333333333%">
                <col style="width:33.33333333333333%">
                <col style="width:33.33333333333333%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54303e201">Category</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54303e204">Segment</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54303e207">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54303e201 ">Demographics</td>

                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e204 ">Age Group</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e207 ">
                    <ul>
                      <li>Ad Target Category: Demographics</li>

                      <li>Ad Target Category Segment: Age Group</li>

                      <li>Media Type: Digital</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e204 ">Education Level</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e207 ">
                    <ul>
                      <li>Ad Target Category: Demographics</li>

                      <li>Ad Target Category Segment: Education Level</li>

                      <li>Media Type: Digital</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54303e201 ">Geography</td>

                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e204 ">Country</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e207 ">
                    <ul>
                      <li>Ad Target Category: Geography</li>

                      <li>Ad Target Category Segment: State</li>

                      <li>Media Type: Digital</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e204 ">State</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e207 ">
                    <ul>
                      <li>Ad Target Category: Geography</li>

                      <li>Ad Target Category Segment: State</li>

                      <li>Media Type: Digital</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

## Make Targeting Segment Values Available for Media Planners and Sales Reps

1. From the App Launcher, find and select **Ad Available Target Segment Values**.
2. Click **New** and complete these key aspects of the category:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d54303e336-option" id="d54303e340">Ad available target segment value</th><td style="vertical-align:top;" headers="d54303e336-desc d54303e340">The segment value that's available for media planners and sales reps to select and use in their targeting criteria for media proposals and media plans.</td></tr><tr class=""><th style="vertical-align:top;" headers="d54303e336-option" id="d54303e349">Ad available target segment</th><td style="vertical-align:top;" headers="d54303e336-desc d54303e349">The segment that the selected segment value belongs to. When media planners and sales reps create their targeting criteria for a media proposal or a media plan, all the segment value is listed within the segment.</td></tr><tr class=""><th style="vertical-align:top;" headers="d54303e336-option" id="d54303e358">Included</th><td style="vertical-align:top;" headers="d54303e336-desc d54303e358">Ensure that media planners and sales reps can use the value in their media proposal and media plan targeting criteria. If deselected, the value isn't available for media planners and sales reps to use.</td></tr></tbody></table>
3. Save your changes.

![Segment Value Availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Segment Value Availability

The ad sales admin at Gotham Media has made these values available for the segments that the ad sales admin already made available:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:33.33333333333333%">
                <col style="width:33.33333333333333%">
                <col style="width:33.33333333333333%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54303e393">Available Segment</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54303e396">Segment Value</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54303e399">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Available Segment" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54303e393 ">Age Group</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">18-34</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: Age Group</li>

                      <li>Ad Target Segment Value: 18-34</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">35-54</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: Age Group</li>

                      <li>Ad Target Segment Value: 35-54</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Available Segment" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54303e393 ">Education Level</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">High School</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: Education Level</li>

                      <li>Ad Target Segment Value: High School</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">Masters</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: Education Level</li>

                      <li>Ad Target Segment Value: Masters</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Available Segment" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54303e393 ">Country</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">USA</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: Country</li>

                      <li>Ad Target Segment Value: USA</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">Canada</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: Country</li>

                      <li>Ad Target Segment Value: Canada</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Available Segment" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d54303e393 ">State</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">California</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: State</li>

                      <li>Ad Target Segment Value: California</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">Texas</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: State</li>

                      <li>Ad Target Segment Value: Texas</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">Ontario</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: State</li>

                      <li>Ad Target Segment Value: Ontario</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e396 ">British Columbia</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d54303e399 ">
                    <ul>
                      <li>Ad Available Target Segment: State</li>

                      <li>Ad Target Segment Value: British Columbia</li>

                      <li>Included: Selected</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>