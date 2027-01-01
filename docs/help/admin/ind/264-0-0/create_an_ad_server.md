---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1629c2d65ee47902400b99a3f5fb0327c66cdfa6911c3f8162580e364b8fee72
title: Create an Ad Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_an_ad_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_an_ad_server.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec3220d6963dbf54fdcfa9170538289901b176c79132c3dd4d5a0f6440b63424
description: Create an ad server for your external ad server, to enable MuleSoft to communicate between Advertising Sales Management and your external ad server.
products:
  - Media
release: "264"
---
# Create an Ad Server

Create an ad server for your external ad server, to enable MuleSoft to communicate between Advertising Sales Management and your external ad server.

1. In the App Launcher, search for and click **Ad Servers**.
2. Click **New**.
3. Provide these details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63836e65">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63836e68">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63836e71">Sample Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e65 ">Ad Server</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e68 ">Enter the name of your external ad server application.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e71 ">
                  <p>Freewheel: FreeWheel</p>
                  <p>Google Ad Manager: GAM</p>
                  <p style="margin-bottom:0;">xG Linear: XGLinear</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e65 ">Ad Server Application Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e68 ">Enter the name of the ad server application.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e71 ">
                  <p>FreeWheel: FreeWheel</p>
                  <p>Google Ad Manager: GAM-app1</p>
                  <p style="margin-bottom:0;">xG Linear: XGLinear-app1</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e65 ">Ad Server Network Id</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e68 ">Enter the ID of the ad server network.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e71 ">
                  <p>FreeWheel:</p>
                  <p>Google Ad Manager: 22773096280</p>
                  <p style="margin-bottom:0;">xG Linear: XGLinear1</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e65 ">Allowed Ad Priority Types</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e68 ">Allowed Ad Priority Types</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e71 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e65 ">Ad Server Company</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e68 ">Specify the external ad server company.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e71 ">
                  <p>FreeWheel: FreeWheel</p>
                  <p>Google Ad Manager: GAM</p>
                  <p style="margin-bottom:0;">xG Linear: XG</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e65 ">Ad Server Properties</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e68 ">Use this field to specify the company code for the external ad server. You can get the company code from your external ad server.</td>

                <td data-label="Sample Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d63836e71 ">N/A</td>

              </tr>
            </tbody>
          </table>