---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4670c0f32db00d88487d520f754f0037b4a65868fd58aa9a1a1a94e729830b78
title: Store Hierarchy & Store Area Goals Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_store_hierarchy_and_area_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_hierarchy_and_area_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bd0c03a8634f678269543c92a55a3627b2725744ca4dad36a436783786f59f4
description: The Dashboard Report, which is shown in the Point of Sale (POS) app, requires data setup pertaining to revenue targets assigned to areas, stores, or associates. These targets can be uploaded into the system using a file upload in CMS. It requires the below two files to be uploaded in the same order.
products:
  - Commerce
release: "264"
---
# Store Hierarchy & Store Area Goals Feed

The Dashboard Report, which is shown in the Point of Sale (POS) app, requires data setup pertaining to revenue targets assigned to areas, stores, or associates. These targets can be uploaded into the system using a file upload in CMS. It requires the below two files to be uploaded in the same order.

1. Store area hierarchy
2. Store area goals

Important: All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.

## Set Up Feeds

Set up store hierarchy and store area goal feeds.

### Store Hierarchy

1. In the CMS go to **Feeds** | **Manual Upload**.
2. Expand Stores and click **Upload** next to Store Hierarchy.
3. Upload the store hierarchy file, select the appropriate file type, and click **Upload**.

### Store Area Goal

1. In the CMS go to **Feeds** | **Manual Upload**.
2. Expand Stores and click **Upload** next to Store Area Goal.
3. Upload the store area goal file, select the appropriate file type, and click **Upload**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

- It is necessary to upload the store hierarchy file first and the store area goal file needs to be uploaded second.
- All the stores/store areas listed under the store area goal file should also be listed in the store area hierarchy file.

## Store Hierarchy Feed Specification

This file should be uploaded first into CMS and should capture all the stores with their area/regions.

### Format

The feed formats are CSV (comma-separated) and TSV (tab-separated).

### Types

This is a supported full file upload as every upload wipes out the previous data.

### Content

    
| Field Name | Mandatory | Description | Data Type | Example Data |
| --- | --- | --- | --- | --- |
| storeId | Yes | The store ID for which the regional area hierarchy is to be defined. | Number | 1 |
| area1Name | No | The area name of all the stores that directly report to level 1. | String | BAY-AREA |
| area1ManagerId | No | The ID of the manager of area level 1. | Number | 3100 |
| area2Name | No | The area name of all the stores that directly report to level 2. | String | NORTH-CALIFORNIA |
| area2ManagerId | No | The ID of the manager of area level 2. | Number | 4000 |
| area3Name | No | The area name of all the stores that directly report to level 3. | String | US-WEST |
| area3ManagerId | No | The ID of the manager of area level 3. | Number | 3000 |
| area4Name | No | The area name of all the stores that directly report to level 4. | String | US |
| area4ManagerId | No | The ID of the manager of area level 4. | Number | 7000 |
| area5Name | No | The area name of all the stores that directly report to level 5. | String | NORTH-AMERICA |
| area5ManagerId | No | The ID of the manager of area level 5. | Number | 8000 |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Fxample feed: [store\_area\_hierarchy.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/store_area_hierarchy.csv)

## Store Area Goal Feed Specification

This file contains the revenue targets assigned to areas, stores, or associates. It is necessary to run the store hierarchy file before running this file pertaining to goals.

### Format

The feed formats are CSV (comma-separated) and TSV (tab-separated).

### Types

his is a supported full file upload as every upload wipes out the previous data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The store hierarchy file should capture all the stores and the store-areas for which the goals are defined in this file.

### Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124692e520">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124692e523">Mandatory</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124692e526">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124692e529">Data Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124692e532">Example Data</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">GMVGoals</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The GMV target.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">50000.00</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">OrdersGoals</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The order total target.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">5000.00</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">AOVGoals</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The AOV (average order value) target.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">10.00</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">StoreID</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The store ID. If provided, the goal will be set for the store. Also, the same will be
                  assigned to the store manager.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">1</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">StoreAssociateID</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The store associate's ID. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">123</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">RangeType</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">
                  <p>The period type can be any of the following to set the goal corresponding to a specific
                    duration: YEAR, QUARTER, MONTH, WEEK, or DAY. </p>
                  <p style="margin-bottom:0;">Important: If not set, the default will be YEAR. </p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">YEAR, QUARTER, MONTH, WEEK, or DAY</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">Year</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The year of the store area goal. If not provided, the default will be set to the
                  current year.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">2019</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">Quarter</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The quarter of the store area goal. This is required if RangeType is set QUARTER
                  otherwise, it will be smart-defaulted based on any of the above RangeType.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">1, 2, 3, or 4</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">Month</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The month of the store area goal. This is required if RangeType is set MONTH
                  otherwise, it will be smart-defaulted based on any of the above RangeType.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">01 for January, 02 for February, etc.</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">Week</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The week of the store area goal. This is required if RangeType is set WEEK otherwise,
                  it will be smart-defaulted based on any of the above RangeType.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">48 is for the week of 11/25/2019 to 12/1/2019</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">Day</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The day of the store area goal. This is required if RangeType is set DAY otherwise, it
                  will be smart-defaulted based on any of the above RangeType.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">329 for 11/25/2019</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">StartDateStr</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The effective date for the goal. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">
                  <p>Supported date formats are: </p>
                  <ul>
                    <li>Saturday, January 1, 2021 </li>

                    <li>Saturday,January 1,2021 </li>

                    <li>Sat, Jan 1, 2021</li>

                    <li>Sat,Jan 1,2021</li>

                    <li>Jan 1, 2021 </li>

                    <li>Jan 1,2021 </li>

                    <li>2021-01-31</li>

                    <li>01-31-2021</li>

                    <li>2021/01/31</li>

                    <li>01/31/2021 </li>

                    <li>2021/01/31</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">EndDateStr</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The expiry date for the goal.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">Same as StartDateStr</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e520 ">GoalName</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e523 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e526 ">The name of the goal. A descriptive name can be empty.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e529 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d124692e532 ">US-WEST-2019-GOALS</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Fxample feed: [store\_area\_goals\_update.tsv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/store_area_goals_update.tsv)

## Known Limitations & Restrictions

When using these feeds, consider:

- Both of these file uploads do not support field mappings.
- As field mapping is not supported, the file should have a header with the column names as same as the field names mentioned in the attribute specification for both files.