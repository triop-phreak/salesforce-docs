---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26c2b305fbd84833c76251691127c7215cb6bd8a1a590ba9cc85487d9c94b6af
title: How to Model Audience Targeting Options in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_targeting_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3136f01cf1e9f201749f97b1f46944430120bebe34f5648434f5821f60cfda36
description: Familiarize yourself with the ways in which you can configure the various targeting options of your company. Understand how you can organize targeting options to ensure that sales reps and media planners can easily use the targeting options to create their targeting criteria for their media proposals and media plans.
products:
  - Media
release: "264"
---
# How to Model Audience Targeting Options in Advertising Sales Management

Familiarize yourself with the ways in which you can configure the various targeting options of your company. Understand how you can organize targeting options to ensure that sales reps and media planners can easily use the targeting options to create their targeting criteria for their media proposals and media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15221e65">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15221e68">Example</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15221e71">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has a set of high-level targeting categories.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">Gotham Media has high-level targeting categories such as Geography and
              Demographics.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Create Ad Target Category records for each high-level category.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has a set of segments as part of a high-level category.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">
              <p>Gotham Media has these child segments for the Geography category:</p>
              <ul>
                <li>Country</li>

                <li>State</li>

                <li>City</li>

              </ul>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Create Ad Target Category Segment records for each segment.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has a set of values for each segment.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">
              <p>Gotham Media's Age segment has these values:</p>
              <ul>
                <li>13 to 24</li>

                <li>25 to 44</li>

                <li>45 to 64</li>

                <li>65+</li>

              </ul>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Create Ad Target Segment Value records for each value and associate the values
              with the related segments.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has a set of hierarchical targeting options where media planners
              and sales reps can select values from within the hierarchy.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">
              <p>Gotham Media has this hierarchy of segments for the Geography category:</p>
              <ul>
                <li>Country<ul>
                    <li>State<ul>
                        <li>City</li>

                      </ul>
                    </li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">
              <ul>
                <li>Update the Ad Target Category Segment record of a segment to specify the
                  dependent segment. For example, edit the State segment to add Country as the
                  dependent segment</li>

                <li>Update the Ad Target Segment Value record of a segment value to specify the
                  dependent segment value. For example, edit the Alabama segment value to add USA
                  as the dependent segment value.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has created a large set of targeting segments but wants to only
              make a subset of them available for media planners and sales reps to select in the
              media proposals and media plans.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">Gotham Media has a demographic segments for education level and gender but
              wants sales reps to create targeting criteria that are based on education level and
              not gender.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Create Ad Available Target Segment records for each of the segments that are
              available for media planners and sales reps to use.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has create a large set of segment values but wants to only make a
              subset of them available for media planners and sales reps to select in the media
              proposals and media plans.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">Gotham Media serves advertisements to only state capitals.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Create Ad Available Target Segment Value records for each value and mark the
              values that are available for media planners and sales reps to select from.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher has a set of targeting segment values that are required for a
              specific product classifications and products.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">Gotham Media targets the 64+ age group for post-roll ads exclusively.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Create Ad Product Default Target Value records to associate each ad product
              with its required target segment values.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher wants to ensure that a set of ad products have a preset targeting
              criteria.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">Gotham Media has a preset targeting criteria that's included for all post-roll
              ads where the 64+ age group is included.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Update the Ad Product Default Target Value record that maps the Post-roll ad
              product with the 64+ segment value to indicate that the age group is
              included.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e65 ">A publisher wants to ensure that media planners and sales reps remove preset
              targeting criteria values for ad products in media plans.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e68 ">Gotham Media wants to ensure that media planners and sales reps can remove the
              64+ age group targeting criteria value for the post-roll ad product.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e71 ">Update the Ad Product Default Target Value record that maps the Post-roll ad
              product with the 64+ segment value to indicate that the age group is
              editable.</td>

          </tr>
        </tbody>
      </table>