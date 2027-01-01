---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36e054a84ce3bf6b5d7f3d5889a4f0bed972b9c0ebf5be036669659c4936b809
title: Audience Targeting Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_targeting_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebbb778897d1480bdf9b33ad06fed6c38c87c72099443b47c721218f10320641
description: Each publisher has their own nuances when it comes to configuring their targeting options. Before an ad sales admin adds their audience targeting options, they must understand how to model their company's ad targeting options in Salesforce.
products:
  - Media
release: "264"
---
# Audience Targeting Strategy

Each publisher has their own nuances when it comes to configuring their targeting options. Before an ad sales admin adds their audience targeting options, they must understand how to model their company's ad targeting options in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Key Questions

Here's the list of questions that the ad sales admin must answer before they create audience targeting records:

 
| Question | Action |
| --- | --- |
| What are my targeting categories? | List the high-level target categories |
| Which are the applicable values for each targeting segments? | Map the targeting values with the targeting segments that they are a part of. |
| Which are the segments that are dependent on another segment? | Map the segments that are dependent on another segment. |
| Which are the targeting values that are dependent on another targeting value? | Map the targeting values that are dependent on another targeting value. |
| Which are the targeting segments and values that must be made available for media planners and sales reps to choose from in their media proposals and media plans? | Mark the segments and related targeting values that must be available for media planners and sales reps to choose from. |
| Which are the targeting values that are exclusive to a product classification or product? | Mark the targeting values that are only available for a specific set of products created from product classifications or a specific set of ad products. |
| Are there any targeting criteria that isn't available for media planners and sales reps to select for a product? | List the targeting values that must not be available for media planners and sales reps to select for a specific set of products created from product classifications or a specific set of ad products. |

![Geographic Targeting Plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Geographic Targeting Plan Here's how the ad sales admin at Gotham Media has decided to configure geographic targeting: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e158">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e161">Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e164">Segment Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d27515e158 ">Geographic</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e161 ">Country</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e164 ">
                  <ul>
                    <li>USA</li>

                    <li>Canada</li>

                    <li>Australia</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e161 ">State</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e164 ">
                  <ul>
                    <li>California</li>

                    <li>Texas</li>

                    <li>New York</li>

                    <li>Ontario</li>

                    <li>British Columbia</li>

                    <li>Alberta</li>

                    <li>New South Wales</li>

                    <li>Victoria</li>

                    <li>Queensland</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e161 ">City</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e164 ">
                  <ul>
                    <li>Los Angeles</li>

                    <li>San Francisco</li>

                    <li>Houston</li>

                    <li>Dallas</li>

                    <li>New York City</li>

                    <li>Buffalo</li>

                    <li>Toronto</li>

                    <li>Ottawa</li>

                    <li>Vancouver</li>

                    <li>Victoria</li>

                    <li>Calgary</li>

                    <li>Edmonton</li>

                    <li>Sydney</li>

                    <li>Newcastle</li>

                    <li>Melbourne</li>

                    <li>Geelong</li>

                    <li>Brisbane</li>

                    <li>Gold Coast</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Here's how the ad sales admin has created a dependency between the segments and the values of the Geography category:

  
| Parent Segment | Child Segment | Grandchild Segment |
| --- | --- | --- |
| Country | State | City |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e363">Parent Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e366">Child Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e369">Grandchild Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parent Value" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d27515e363 ">USA</td>

                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">California</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Los Angeles</li>

                    <li>San Francisco</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">Texas</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Houston</li>

                    <li>Dallas</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">New York</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>New York City</li>

                    <li>Buffalo</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parent Value" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d27515e363 ">Canada</td>

                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">Ontario</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Toronto</li>

                    <li>Ottawa</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">British Columbia</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Vancouver</li>

                    <li>Victoria</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">Alberta</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Calgary</li>

                    <li>Edmonton</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parent Value" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d27515e363 ">Australia</td>

                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">New South Wales</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Sydney</li>

                    <li>Newcastle</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">Victoria</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Melbourne</li>

                    <li>Geelong</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Child Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e366 ">Queensland</td>

                <td data-label="Grandchild Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e369 ">
                  <ul>
                    <li>Brisbane</li>

                    <li>Gold Coast</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Out of all the segments and values, the ad sales admin has selected the segments and values that are currently available for media planners and sales reps to choose in their media plan:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e561">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e564">Available Parent Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e567">Available Parent Segment Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e570">Available Child Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e573">Available Child Segment Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e577">Available Grandchild Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e580">Available Grandchild Segment Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d27515e561 ">Geographic</td>

                <td data-label="Available Parent Segment" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d27515e564 ">Country</td>

                <td data-label="Available Parent Segment Value" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d27515e567 ">USA</td>

                <td data-label="Available Child Segment" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d27515e570 ">State</td>

                <td data-label="Available Child Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e573 ">California</td>

                <td data-label="Available Grandchild Segment" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d27515e577 ">City</td>

                <td data-label="Available Grandchild Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e580 ">
                  <ul>
                    <li>Los Angeles</li>

                    <li>San Francisco</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Available Child Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e573 ">Texas</td>

                <td data-label="Available Grandchild Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e580 ">Houston</td>

              </tr>
              <tr class="">
                <td data-label="Available Child Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e573 ">New York</td>

                <td data-label="Available Grandchild Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e580 ">Buffalo</td>

              </tr>
              <tr class="">
                <td data-label="Available Parent Segment Value" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d27515e567 ">Canada</td>

                <td data-label="Available Child Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e573 ">Ontario</td>

                <td data-label="Available Grandchild Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e580 ">
                  <ul>
                    <li>Toronto</li>

                    <li>Ottawa</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Available Child Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e573 ">Alberta</td>

                <td data-label="Available Grandchild Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e580 ">
                  <ul>
                    <li>Calgary</li>

                    <li>Edmonton</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

![Demographic Targeting Plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Demographic Targeting Plan

Here's how the ad sales admin at Gotham Media has decided to configure demographic targeting:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e700">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e703">Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e706">Segment Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d27515e700 ">Demographic</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e703 ">Age</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e706 ">
                  <ul>
                    <li>13 to 17</li>

                    <li>18 to 24</li>

                    <li>25 to 34</li>

                    <li>35 to 44</li>

                    <li>45 to 54</li>

                    <li>55 to 64</li>

                    <li>65+</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e703 ">Education</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e706 ">
                  <ul>
                    <li>High School</li>

                    <li>Bachelor's Degree</li>

                    <li>Master's Degree</li>

                    <li>Doctorate or Higher</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e703 ">Income Level</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e706 ">
                  <ul>
                    <li>Less then $25,000</li>

                    <li>$25,000 to $50,000</li>

                    <li>$50,000 to $100,000</li>

                    <li>$100,000 to $150,000</li>

                    <li>$150,000 and above</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e703 ">Family Status</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e706 ">
                  <ul>
                    <li>Single</li>

                    <li>Married without Children</li>

                    <li>Married with Children</li>

                    <li>Single Parent</li>

                    <li>Empty Nester</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Out of the all the segment values for demographic targeting, here are the list of values that the ad sales admin has made available for media planners and sales reps to select in their media plans and media proposals:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e846">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e849">Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e852">Segment Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d27515e846 ">Demographic</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e849 ">Age</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e852 ">
                  <ul>
                    <li>25 to 34</li>

                    <li>35 to 44</li>

                    <li>45 to 54</li>

                    <li>55 to 64</li>

                    <li>65+</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e849 ">Education</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e852 ">
                  <ul>
                    <li>Bachelor's Degree</li>

                    <li>Master's Degree</li>

                    <li>Doctorate or Higher</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e849 ">Income Level</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e852 ">
                  <ul>
                    <li>Less then $25,000</li>

                    <li>$25,000 to $50,000</li>

                    <li>$50,000 to $100,000</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e849 ">Family Status</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e852 ">
                  <ul>
                    <li>Single</li>

                    <li>Married without Children</li>

                    <li>Married with Children</li>

                    <li>Single Parent</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Apart from the making segment values available, the ad sales admin has also tied a few of the segment values to specific ad products:

  
| Product | Segment | Segment Value |
| --- | --- | --- |
| Post-roll Video | Age | 65+ |
| Skyscraper | Family Status | Single |

![Operating System and Postal Targeting Plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Operating System and Postal Targeting Plan

The ad sales admin at Gotham Media has created two lightweight categories for device operating system based targeting and for postal code based targeting:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e1032">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e1035">Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27515e1038">Segment Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d27515e1032 ">Operating System</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1035 ">Mobile</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1038 ">
                  <ul>
                    <li>iOS</li>

                    <li>Android</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1035 ">Laptops and Tablets</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1038 ">
                  <ul>
                    <li>Mac</li>

                    <li>Windows</li>

                    <li>Linux</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1032 ">Postal</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1035 ">Postal Codes</td>

                <td data-label="Segment Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27515e1038 ">List of all postal codes where ads are served.</td>

              </tr>
            </tbody>
          </table>

All the segments and values from the Operating System and Postal categories are available for media planners and sales reps to select from.