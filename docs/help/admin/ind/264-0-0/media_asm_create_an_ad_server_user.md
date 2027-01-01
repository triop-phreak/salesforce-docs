---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 797cc3af2eef1033df326be0e5bbb8fdb9a247087e2714e9266264cae33ec1c4
title: Create an Ad Server User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_an_ad_server_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae8c105227a5cba48c4e56a266c8865be3ace44aa60371749ade0224e31bd9fb
description: After you have created an ad server account for your external ad server, create a User Ad Server record for every unique user in Advertising Sales Management.
products:
  - Media
release: "264"
---
# Create an Ad Server User

After you have created an ad server account for your external ad server, create a User Ad Server record for every unique user in Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Ad Server Users**.
2. Click **New**.
3. Configure the new ad server user and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37196e87">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37196e90">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37196e93">Sample Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e87 ">Ad Server User Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e90 ">Enter a name for the ad server user account.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e93 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e87 ">Ad Server</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e90 ">Specify the external ad server account</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e93 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e87 ">Ad Server User Identifier</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e90 ">Specify the ad server user identifier</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e93 ">
                  <p>Google Ad Manager Trafficker: 248110849</p>
                  <p>xG Linear Sales Planner: MG</p>
                  <p style="margin-bottom:0;">Triton Trafficker: salesforce_bapi</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e87 ">User Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e90 ">Specify the user type.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e93 ">
                  <p>FreeWheel: Trafficker</p>
                  <p>Google Ad Manager: Publisher, OtherPersonas, Salespeople, Agencies, Trafficker, Buyer, Sellers</p>
                  <p>xG Linear: Sales Planner</p>
                  <p style="margin-bottom:0;">Triton: Trafficker, Publisher, OtherPersonas, Buyer</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e87 ">Ad Server User Properties</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e90 ">Enter the office code in this field. You can get the office code from your external ad server.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37196e93 ">N/A</td>

              </tr>
            </tbody>
          </table>