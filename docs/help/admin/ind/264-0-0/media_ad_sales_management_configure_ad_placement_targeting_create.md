---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86cb0f38c4b4d5b04a1771b6d3b1b6ecc64cf07080f255fbf3ed4d3fa6e471ea
title: Configure Targeting Options in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_targeting_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c25c643fe311ed6797647a6f14659a1a87304ff2a44877de0d0e526632b89ed
description: The ad sales admin adds the targeting categories, segments, and segment values that media planners and sales reps use to design their targeting criteria for ad placements in media plans and media proposals. The ad sales admin configures targeting options based on the requirements of various advertisers and agencies that the publisher works with.
products:
  - Media
release: "264"
---
# Configure Targeting Options in Advertising Sales Management

The ad sales admin adds the targeting categories, segments, and segment values that media planners and sales reps use to design their targeting criteria for ad placements in media plans and media proposals. The ad sales admin configures targeting options based on the requirements of various advertisers and agencies that the publisher works with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23269e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e63 ">To create targeting categories, segments, and values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e63 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Before you create the targeting options, work with the media planners and sales reps in your company to understand the types of targeting criteria they typically create for their media proposals and media plans. You can design the targeting categories, segments, and segment values based on the requirements of the media planners and sales reps.

Media planners and sales reps can only create targeting criteria for media proposals by using targeting categories and segments of the media type Digital. To create targeting categories and segments for media proposals, select Digital as the media type of the ad target categories and ad target segments that you create. For media plans, media planners and sales reps can use targeting categories and segments that either have Digital as the media type or don't have a media type.

## Add Targeting Categories

Targeting categories are logical groupings of similar targeting segments. For example, demography is a targeting category that can include segments, such as age and education level.

1. From the App Launcher, find and select **Ad Target Categories**.
2. Click **New** and complete these key aspects of the category: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d23269e127-option" id="d23269e131">Name and code</th>

              <td style="vertical-align:top;" headers="d23269e127-desc d23269e131">The unique name and code that media planners and sales reps use to identify a
                category. <p>Targeting categories that use the <samp class="parmname">CUSTOM-</samp> prefix in the
                  Code field are classified as custom categories. When Advanced Targeting is enabled during
                  the creation of a media plan or a media proposal, these custom categories and their
                  associated segments are excluded from the standard targeting menu. They're accessible only
                  within the Advanced Targeting section. Make sure that your media plan includes at least one
                  standard targeting category for each product. </p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e127-option" id="d23269e145">Display sequence</th>

              <td style="vertical-align:top;" headers="d23269e127-desc d23269e145">The display sequence is used to decide the sequence in which categories are shown
                when media planners and sales reps configure their media proposal or media plan's targeting
                criteria.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e127-option" id="d23269e154">Media type</th>

              <td style="vertical-align:top;" headers="d23269e127-desc d23269e154">The media type specifies the type of ad products the category belongs to. If a
                category is only for Digital ad products, select Digital. For categories that span across
                digital ad products and the services that your company offers, select None.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e127-option" id="d23269e163">Active</th>

              <td style="vertical-align:top;" headers="d23269e127-desc d23269e163">Indicate whether the category is available for media planners and sales reps to use
                for their targeting criteria.</td>

            </tr>
          </tbody></table>
3. Save your changes.

![Targeting Categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Targeting Categories

The ad sales admin at Gotham Media has added two categories for Demographics and Geography.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e199">Category</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e202">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e199 ">Demographics</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e202 ">
                    <ul>
                      <li>Name: Demographics</li>

                      <li>Code: Demographics</li>

                      <li>Display Sequence: 1</li>

                      <li>Media Type: Digital</li>

                      <li>Is Active: Selected</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e199 ">Geography</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e202 ">
                    <ul>
                      <li>Name: Geography</li>

                      <li>Code: Geography</li>

                      <li>Display Sequence: 2</li>

                      <li>Media Type: Digital</li>

                      <li>Is Active: Selected</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

## Add Targeting Segments

Targeting segments are the types of attributes that media planners and sales reps use in their media proposal or media plan's targeting criteria. For example, age and education level are segments of the Demographic targeting category, country and states are segments of the Geography targeting category.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Configure each category with either one hierarchical segment set or multiple standalone segments. Don't mix these types within the same category or assign more than one hierarchical set to a single category.

1. From the App Launcher, find and select **Ad Target Category Segments**.
2. Click **New** and complete these key aspects of the segment: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d23269e302-option" id="d23269e306">Name and code</th>

              <td style="vertical-align:top;" headers="d23269e302-desc d23269e306">The unique name and code that media planners and sales reps use to identify a
                segment.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e302-option" id="d23269e315">Display sequence</th>

              <td style="vertical-align:top;" headers="d23269e302-desc d23269e315">The display sequence is used to decide the sequence in which segments are shown
                within their related category when media planners and sales reps configure their media
                proposal or media plan's targeting criteria.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e302-option" id="d23269e324">Dependent segments</th>

              <td style="vertical-align:top;" headers="d23269e302-desc d23269e324">An existing segment that the current segment depends on.<p>For example, the segment
                  for states depends on the segment for countries.</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e302-option" id="d23269e335">Data type and display type</th>

              <td style="vertical-align:top;" headers="d23269e302-desc d23269e335">The type of values that segment contains and the way in which the segment values are
                shown to media planners and sales reps.<p>If you want sales reps to select multiple values
                  for a segment, select:</p>
                <ul>
                  <li>Data Type: Muti-Picklist</li>

                  <li>Display Type: Checklist</li>

                </ul>
                <p>If you want sales reps to select only one value for a segment, select:</p>
                <ul>
                  <li>Data Type: Picklist</li>

                  <li>Display Type: Radio</li>

                </ul>
                <p>For segments where media planners and sales reps are likely to enter values,
                  select:</p>
                <ul>
                  <li>Data Type: Text Area With Validation</li>

                  <li>Display Type: Text Area With Validation (to make sure that the entered values match the
                    configured segment values)</li>

                </ul>
                <p>There are other options available for data type and display type but those options
                  are reserved for future use.</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e302-option" id="d23269e376">Active</th>

              <td style="vertical-align:top;" headers="d23269e302-desc d23269e376">Indicate whether the segment is available for sales reps to use.</td>

            </tr>
          </tbody></table>
3. Save your changes.

![Targeting Segments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Targeting Segments

The ad sales admin at Global Media has added these segments:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e412">Segment</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e415">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e412 ">Age Group</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e415 ">
                    <ul>
                      <li>Name: Age Group</li>

                      <li>Code: AgeGroup</li>

                      <li>Display Sequence: 1</li>

                      <li>Data Type: Picklist</li>

                      <li>Display Type: Radio Button</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e412 ">Education Level</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e415 ">
                    <ul>
                      <li>Name: Education Level</li>

                      <li>Code: EducationLevel</li>

                      <li>Display Sequence: 2</li>

                      <li>Data Type: Picklist</li>

                      <li>Display Type: Radio Button</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e412 ">Country</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e415 ">
                    <ul>
                      <li>Name: Country</li>

                      <li>Code: Country</li>

                      <li>Display Sequence: 1</li>

                      <li>Data Type: Multiselect Picklist</li>

                      <li>Display Type: Checklist</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e412 ">State</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e415 ">
                    <ul>
                      <li>Name: State</li>

                      <li>Code: State</li>

                      <li>Dependent Category Segment: Country</li>

                      <li>Display Sequence: 2</li>

                      <li>Data Type: Multiselect Picklist</li>

                      <li>Display Type: Checklist</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

If the ad sales admin wanted to create a segment for postal codes that media planners and sales reps can use to specify the postal codes that a media proposal or media plan is targeted towards, here's how it can be configured.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e552">Segment</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e555">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e552 ">Postal Code</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e555 ">
                    <ul>
                      <li>Name: Postal Code</li>

                      <li>Code: PostalCode</li>

                      <li>Dependent Category Segment: State</li>

                      <li>Display Sequence: 3</li>

                      <li>Data Type: Text Area With Validation</li>

                      <li>Display Type: Text Area With Validation</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

## Add Targeting Segment Values

Target segment values are the actual values that media planners and sales reps use to define their media proposal and media plan targeting criteria. For example, USA, Canada, and Australia are values for the Country segment and High School and Masters are values for the Education Level segment.

1. From the ad target category segment that a segment value is a part of, click **Related**.
2. On the Ad Target Segment Values related list, click **New** and complete these key aspects of the segment value: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d23269e628-option" id="d23269e632">Name</th>

              <td style="vertical-align:top;" headers="d23269e628-desc d23269e632">The unique name that sales reps use to identify a value.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e628-option" id="d23269e641">Ad target category segment</th>

              <td style="vertical-align:top;" headers="d23269e628-desc d23269e641">The ad target category segment that the value belongs to.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e628-option" id="d23269e650">Dependent segment value</th>

              <td style="vertical-align:top;" headers="d23269e628-desc d23269e650">The value from another segment that the current value depends on.<p>For example, New
                  York from the States segment depends on USA from the Country segment.</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e628-option" id="d23269e661">Server identifier</th>

              <td style="vertical-align:top;" headers="d23269e628-desc d23269e661">The unique identifier of the value in your external ad server.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e628-option" id="d23269e670">Price adjustment</th>

              <td style="vertical-align:top;" headers="d23269e628-desc d23269e670">The type of discount and the value of the discount that your company offers to
                advertisers for serving advertisements to a specific targeting value.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d23269e628-option" id="d23269e680">Rank</th>

              <td style="vertical-align:top;" headers="d23269e628-desc d23269e680">The rank of the ad targeting value among all the targeting values in the related
                targeting segment. <p>If the targeting criteria of an ad placement in a media plan consist
                  of multiple targeting values, then the sequence in which the ad placement's discounts are
                  calculated for each targeting value depends on the rank of the targeting
                  value.</p>
              </td>

            </tr>
          </tbody></table>
3. Save your changes.

![Targeting Segment Values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Targeting Segment Values

The ad sales admin at Global Media has added these values for the segments that are part of the Demographics and Geography categories.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e721">Category</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e724">Segment</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e727">Segment Value</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e730">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d23269e721 ">Demographics</td>

                  <td data-label="Segment" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23269e724 ">Age Group</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">18-34</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: 18–34</li>

                      <li>Target Category Segment: Age Group</li>

                      <li>Ad Server Identifier: GothamServerAgeGroup18To34</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">35–54</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: 35–54</li>

                      <li>Target Category Segment: Age Group</li>

                      <li>Ad Server Identifier: GothamServerAgeGroup35To54</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">55+</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: 55+</li>

                      <li>Target Category Segment: Age Group</li>

                      <li>Ad Server Identifier: GothamServerAgeGroup55Plus</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23269e724 ">Education Level</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">High School</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: High School</li>

                      <li>Target Category Segment: Education Level</li>

                      <li>Ad Server Identifier: GothamServerEducationLevelHighSchool</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Masters</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Masters</li>

                      <li>Target Category Segment: Education Level</li>

                      <li>Ad Server Identifier: GothamServerEducationLevelMasters</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d23269e721 ">Geography</td>

                  <td data-label="Segment" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23269e724 ">Country</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">USA</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: USA</li>

                      <li>Target Category Segment: Country</li>

                      <li>Ad Server Identifier: GothamServerCountryUSA</li>

                      <li>Price Adjustment Type: Amount</li>

                      <li>Price Adjustment Value: 5</li>

                      <li>Rank: 1</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Canada</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Canada</li>

                      <li>Target Category Segment: Country</li>

                      <li>Ad Server Identifier: GothamServerCountryCanada</li>

                      <li>Price Adjustment Type: Percentage</li>

                      <li>Price Adjustment Value: 2</li>

                      <li>Rank: 2</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Australia</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Australia</li>

                      <li>Target Category Segment: Country</li>

                      <li>Ad Server Identifier: GothamServerCountryAustralia</li>

                      <li>Price Adjustment Type: Price Override</li>

                      <li>Price Adjustment Value: 25</li>

                      <li>Rank: 3</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d23269e724 ">State</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">California</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: California</li>

                      <li>Target Category Segment: State</li>

                      <li>Dependent Segment Value: USA</li>

                      <li>Ad Server Identifier: GothamServerStateCalifornia</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Texas</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Texas</li>

                      <li>Target Category Segment: State</li>

                      <li>Dependent Segment Value: USA</li>

                      <li>Ad Server Identifier: GothamServerStateTexas</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Ontario</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Ontario</li>

                      <li>Target Category Segment: State</li>

                      <li>Dependent Segment Value: Canada</li>

                      <li>Ad Server Identifier: GothamServerStateOntario</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">British Columbia</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: British Columbia</li>

                      <li>Target Category Segment: State</li>

                      <li>Dependent Segment Value: Canada</li>

                      <li>Ad Server Identifier: GothamServerStateBritishColumbia</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Victoria</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Victoria</li>

                      <li>Target Category Segment: State</li>

                      <li>Dependent Segment Value: Australia</li>

                      <li>Ad Server Identifier: GothamServerStateVictoria</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e727 ">Queensland</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e730 ">
                    <ul>
                      <li>Name: Queensland</li>

                      <li>Target Category Segment: State</li>

                      <li>Dependent Segment Value: Australia</li>

                      <li>Ad Server Identifier: GothamServerStateQueensland</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

If the ad sales admin wanted to create segment values for postal codes that media planners and sales reps can use in their media proposal or media plan targeting criteria, here are the two ways it can be configured:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e1122">Category</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e1125">Segment</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e1128">Segment Value</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23269e1131">Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d23269e1122 d23269e1125 d23269e1128 d23269e1131 ">Business requirement: The postal codes aren't dependent on
                    any other segment that's part of the Geography category.</td>

                </tr>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23269e1122 ">Geography</td>

                  <td data-label="Segment" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23269e1125 ">Postal Codes</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">90210</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: 90210</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Ad Server Identifier: GothamServerCode90210</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">94115</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: 94115</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Ad Server Identifier: GothamServerCode9415</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">77002</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: 77002</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Ad Server Identifier: GothamServerCode77002</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">78701</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: 78701</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Ad Server Identifier: GothamServerCode78701</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d23269e1122 d23269e1125 d23269e1128 d23269e1131 ">Business requirement: The postal codes are dependent on the
                    values of the State segment that's part of the Geography category.</td>

                </tr>
                <tr class="">
                  <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23269e1122 ">Geography</td>

                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1125 ">Postal Codes</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">90210</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: 90210</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Dependent Segment Value: California</li>

                      <li>Ad Server Identifier: GothamServerCode90210</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1125 ">&nbsp;</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">94115</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: Queensland</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Dependent Segment Value: California</li>

                      <li>Ad Server Identifier: GothamServerCode94115</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1125 ">&nbsp;</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">77002</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: Queensland</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Dependent Segment Value: Texas</li>

                      <li>Ad Server Identifier: GothamServerCode77002</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1125 ">&nbsp;</td>

                  <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1128 ">78701</td>

                  <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23269e1131 ">
                    <ul>
                      <li>Name: Queensland</li>

                      <li>Target Category Segment: Postal Codes</li>

                      <li>Dependent Segment Value: Texas</li>

                      <li>Ad Server Identifier: GothamServerCode78701</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>