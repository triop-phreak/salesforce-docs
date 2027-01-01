---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71b991072a6d4848d16d516e2ff9924d9c6140a50ba564113aedfcc5312c3a39
title: How Decision Tables Work with Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd4f97e714f533d172e5dd9707ac8af8dab3e1de408db441dd0c814ce0546ddd
description: The decision table-based reference implementation to ensures that the quick action availability and the Line Item Configuration panel setting for ad placements are driven by the configuration of media plans and ad placements.
products:
  - Media
release: "264"
---
# How Decision Tables Work with Media Plans

The decision table-based reference implementation to ensures that the quick action availability and the Line Item Configuration panel setting for ad placements are driven by the configuration of media plans and ad placements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

## Parent Decision Table for Media Plans

Parent Decision Table for Media Plans decides works as a router. When a media plan is opened or refreshed, this decision table is run behind-the-scenes. The decision table looks at the media plan's configuration and decides which child decision tables to run. The child decision tables actually control the configuration of ad placements in media plans.

![Parent decision table for media plan configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_placement_parent_dt.png)

The inputs to the decision table (1) such as the media plan's related opportunity deal type, quote status, and quote original action type decide the decision table's output (2). The outputs are the API names of the decision tables to run.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e81">Media Plan Configuration</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e84">Output</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Media Plan Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e81 ">
                  <ul>
                    <li>Ad Opportunity deal type is Direct-sales</li>

                    <li>Quote status is Draft</li>

                    <li>Quote action type is empty</li>

                  </ul>
                </td>

                <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e84 ">
                  <p>These two decision tables are run:</p>
                  <ul>
                    <li>ASM_Draft_Grid_Rules</li>

                    <li>ASM_Draft_FieldConfig_Rules</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## ASM Draft Grid Rules Decision Table and ASM Draft Amend Grid Rules Decision Tables

Both decision tables decide which quick actions are available on the Ad Placement table and which Line Item Configuration panel tabs are available for ad placements in media plans. The ASM Draft Grid Rules decision table is run for media plans that media planners and sales reps are currently working on and haven't been converted to orders. The ASM Draft Amend Grid Rules decision table is run for media plans that are created for amended orders by ad operations specialists.

![Quick actions and Line Item Configuration panel decision table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_placement_grid_dt.png)

The inputs to the decision table (1) such as the media plan's media type and the related quote line action type, and the ad placement's product configuration and product classification decide the decision table's output (2). The output includes the keys of the quick actions and Line Item Configuration panel tabs that are available for ad placements. Keys are values that uniquely identify quick actions and tabs.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Here are a few examples of how the decision tables control the quick action availability and Line Item Configuration panel tab settings based on the configuration of the media plan and the ad placement:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e156">Business Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e159">Media Plan and Ad Placement Configuration (Input)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e162">Quick Actions and Line Item Configuration Panel Tabs (Output)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e156 ">The decision table is deciding the configuration of a static simple ad
                  placement which is a service in a media plan that a media planner is working
                  on.</td>

                <td data-label="Media Plan and Ad Placement Configuration (Input)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e159 ">
                  <ul>
                    <li>Media plan:<ul>
                        <li>Quote's Original Action Type: N/A</li>

                      </ul>
                    </li>

                    <li>Ad placement:<ul>
                        <li>Product family: Digital</li>

                        <li>Product configuration: Simple Static Product</li>

                        <li>Product classification: Digital Non Media</li>

                      </ul>
                    </li>

                  </ul>
                </td>

                <td data-label="Quick Actions and Line Item Configuration Panel Tabs (Output)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e162 ">
                  <ul>
                    <li>Available quick actions:<ul>
                        <li>Edit</li>

                        <li>Clone</li>

                        <li>Delete</li>

                      </ul>
                    </li>

                    <li>Available Line Item Configuration panel tabs:<ul>
                        <li>Line Item</li>

                        <li>Attributes</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e156 ">The decision table is deciding the configuration of a configurable bundled
                  product which is an ad product that an ad operations specialist is amending for an
                  order.</td>

                <td data-label="Media Plan and Ad Placement Configuration (Input)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e159 ">
                  <ul>
                    <li>Media plan:<ul>
                        <li>Quote's Original Action Type: Amend</li>

                      </ul>
                    </li>

                    <li>Ad placement:<ul>
                        <li>Product family: Digital</li>

                        <li>Product configuration: Configurable Bundled Product</li>

                        <li>Product classification: Digital Non Media</li>

                      </ul>
                    </li>

                  </ul>
                </td>

                <td data-label="Quick Actions and Line Item Configuration Panel Tabs (Output)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e162 ">
                  <ul>
                    <li>Available quick actions:<ul>
                        <li>Edit</li>

                        <li>Clone</li>

                        <li>Delete</li>

                      </ul>
                    </li>

                    <li>Available Line Item Configuration panel tabs:<ul>
                        <li>Line Item</li>

                        <li>Bundles</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## ASM Draft FieldConfig Rules Decision Table and ASM Draft Amend FieldConfig Rules Decision Table

Both decision tables decide which fields are available for media planners, sales reps, and ad operations specialists on the Line Item tab of the Line Item Configuration panel for ad placements in media plans. The ASM Draft FieldConfig Rules decision table is run for media plans that media planners and sales reps are currently working on and haven't been converted to orders. The ASM Draft Amend FieldConfig Rules decision table is run for media plans that are created for amended orders by ad operations specialists.

![Line Item tab on Line Item Configuration panel decision table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_placement_config_dt.png)

The inputs to the decision table (1) such as the media plan's media type and the related quote line action type, and the ad placement's product configuration and product classification decide the decision table's output (2). The output includes the developer names of the fields that are displayed, mandated, and hidden on the Line Item tab of the Line Item Configuration panel.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Here are a few examples of how the decision tables control the quick action availability and Line Item Configuration panel tab settings based on the configuration of the media plan and the ad placement:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e337">Business Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e340">Media Plan and Ad Placement Configuration (Input)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19013e343">Quick Actions and Line Item Configuration Panel Tabs (Output)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e337 ">The decision table is deciding the configuration of the Line Item tab for a
                  static simple ad placement which is a service in a media planner is working
                  on.</td>

                <td data-label="Media Plan and Ad Placement Configuration (Input)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e340 ">
                  <ul>
                    <li>Media plan:<ul>
                        <li>Quote's Original Action Type: N/A</li>

                      </ul>
                    </li>

                    <li>Ad placement:<ul>
                        <li>Product family: Digital</li>

                        <li>Product configuration: Simple Static Product</li>

                        <li>Product classification: Digital Non Media</li>

                        <li>Configuration key: sidepanel-lineitemdetails</li>

                      </ul>
                    </li>

                  </ul>
                </td>

                <td data-label="Quick Actions and Line Item Configuration Panel Tabs (Output)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e343 ">
                  <ul>
                    <li>Read only fields:<ul>
                        <li>Quantity from Quote Line Item</li>

                        <li>Pricing Model from Ad Quote Line</li>

                      </ul>
                    </li>

                    <li>Hidden fields:<ul>
                        <li>Discount Amount from Quote Line Item</li>

                        <li>Discount from Quote Line Item</li>

                        <li>Ad Server Fees from Ad Quote Line</li>

                        <li>Revised Price from Ad Quote Line</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e337 ">The decision table is deciding the configuration of the Line Item tab for a
                  configurable bundled product which is an ad product that an ad operations specialist
                  is amending for an order.</td>

                <td data-label="Media Plan and Ad Placement Configuration (Input)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e340 ">
                  <ul>
                    <li>Media plan:<ul>
                        <li>Quote's Original Action Type: Amend</li>

                      </ul>
                    </li>

                    <li>Ad placement:<ul>
                        <li>Product family: Digital</li>

                        <li>Product configuration: Configurable Bundled Product</li>

                        <li>Product classification: Digital Non Media</li>

                        <li>Configuration key: sidepanel-lineitemdetails</li>

                      </ul>
                    </li>

                  </ul>
                </td>

                <td data-label="Quick Actions and Line Item Configuration Panel Tabs (Output)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19013e343 ">
                  <ul>
                    <li>Read only fields:<ul>
                        <li>Pricing Model from Ad Quote Line</li>

                      </ul>
                    </li>

                    <li>Hidden fields:<ul>
                        <li>Discount Amount from Quote Line Item</li>

                        <li>Discount from Quote Line Item</li>

                        <li>Ad Server Fees from Ad Quote Line</li>

                        <li>Revised Price from Ad Quote Line</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>