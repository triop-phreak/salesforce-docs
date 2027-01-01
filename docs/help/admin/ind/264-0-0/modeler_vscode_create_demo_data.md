---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76f2d64ee71c5e2a391f03939285ca82fbbb22639491c5d162a13b96e2b5b52a
title: Create Demo Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_demo_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_demo_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96cb7db884a5019113ecefd4757568fca789b9c2981261fd6d0b0eb89e5f8201
description: Add display items to the Display object. You can create sample data manually or by importing a CSV file through the Data Import Wizard.
products:
  - Consumer Goods
release: "264"
---
# Create Demo Data

Add display items to the Display object. You can create sample data manually or by importing a CSV file through the Data Import Wizard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11764e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11764e63 ">To create a demo data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11764e63 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. To import the demo data through Data Loader, use this CSV content.
    
    `"NAME","COMPETITOR_DISPLAY__C","DESCRIPTION__C","TYPE__C","SALES_ORG__C" "Super Bowl Snacks","false","Super Bowl Special","Glorifier","0001" "Summer Sale Dump Bin - Last Chance","true","Season Sale","Dump Bin","0001" "Super Bowl Competitor Shelf","true","Huge shelf with competitor super bowl packs and specials","Shelf","0001" "New beverages tastings","false","Tasting give aways for new beverages","Table","0001" "New Autumn Arrival","false","New autumn products special","Freestanding","0001" "Super Bowl Beer Special","false","Super Bowl beer tasing packs","Isle","0001" "Super Bowl Snacks - Sales Org 0002","false","Super Bowl Special","Glorifier","0002"`
2. To manually create display records in your Salesforce, perform these steps:
    1. From the App Launcher, find and select **Displays**.
    2. In the Displays page, click **New**.
    3. Create a minimum of six unique display records for a sales org. Let's use 0001 for this example.
    4. Mark a few of those displays as competitor displays.
    5. Create one display in a different org. For example, 0002.
    6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

Here’s a list of sample displays:

| Display Name | Description | Competitor Display | Type | Sales Org |
| --- | --- | --- | --- | --- |
| New Autumn Arrival | New autumn products special | No | Freestanding | 0001 |
| New beverages tastings | Tasting giveaways for new beverages | No | Table | 0001 |
| Summer Sale Dump Bin - Last Chance | Seasons sale | Yes | Dump bin | 0001 |
| Super Bowl Beer Special | Super Bowl beer tasting packs | No | Isle | 0001 |
| Super Bowl Competitor Shelf | Huge shelf with competitor super bowl packs and specials. | Yes | Shelf | 0001 |
| Super Bowl Snacks | Super Bowl Special | No | Glorifier | 0001 |
| Super Bowl Snacks - Sales Org 0002 | Super Bowl Special | No | Glorifier | 0002 |