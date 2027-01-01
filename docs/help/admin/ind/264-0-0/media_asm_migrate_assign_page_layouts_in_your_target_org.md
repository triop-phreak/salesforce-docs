---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a156ce00adf8e6a2d6fa2024af88517c9f21af3d3097a4e5c491707a399aa93
title: Assign Page Layouts in Your Target Org for Advertising Sales Management Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_assign_page_layouts_in_your_target_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_page_layouts_in_your_target_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6af1c95ab25eca55eec59db4fd2c74ce2095cafe17d7775d742eb7502c1ddc7
description: Page layouts define the fields, standard custom buttons, and related lists that a user can view and edit while entering data for a specific object. Assign page layouts for certain objects to fully leverage the features of Advertising Sales Management.
products:
  - Media
release: "264"
---
# Assign Page Layouts in Your Target Org for Advertising Sales Management Winter '24

Page layouts define the fields, standard custom buttons, and related lists that a user can view and edit while entering data for a specific object. Assign page layouts for certain objects to fully leverage the features of Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In your target org, go to **Settings** and click **Setup**.
2. In Object Manager, click the object that you want to assign a page layout to.
3. Select **Page Layouts** and click **Page Layout Assignment**.
4. Click **Edit Assignment**.
5. Select the cell for the user profile and the record type that you want to assign the page layout to.
6. From **Page Layout to Use**, select the appropriate layout.
    
    This table lists the page layout that you must select for each object.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78421e119">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78421e122">Page Layout to Use</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Opportunity</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Opportunity (Vlocity Media AdSales) Layout</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Quote (standard object)</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">
                  <p>Media Plan (Vlocity Media AdSales) Layout</p>
                  <p style="margin-bottom:0;">Media Plan Template Layout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Order</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">
                  <ul>
                    <li>
                      <p>Order (Vlocity XOM) Layout V11</p>
                    </li>

                    <li>
                      <p>Order Media Planner(Vlocity XOM) Layout</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Account</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Account (Vlocity Media AdSales) Layout</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Ad Server Account</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Ad Server Account Layout</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Ad Server User</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Ad Server User Layout</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Ad Quote</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Ad Quote Layout</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Ad Quote Line</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Ad Quote Line Layout</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e119 ">Ad Space Specification</td>

                <td data-label="Page Layout to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d78421e122 ">Ad Space Specification Layout</td>

              </tr>
            </tbody>
          </table>
7. Save your changes.