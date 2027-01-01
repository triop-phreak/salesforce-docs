---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f156ffb371742f2d7f69aa5ccef8b06371abb43fafc8b8b8257e0ada00c7cde0
title: CSV Header Files for Targeting Data Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_migrate_targ_data_dpe_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_dpe_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce83344f6b6e369daee18e1ea907f84d68266a8666ed74481ab146d0ccece110
description: Migrate your targeting data into Media Cloud by using two Data Processing Engine templates that handle the end-to-end setup of your targeting hierarchy. The first template, Create Media Targeting Categories, Segments And Values, imports your foundational targeting data by creating Ad Target Category, Ad Target Category Segment, and Ad Target Segment Value records from a single CSV file. When your targeting records exist in the org, the second template, Map Targeting With Product, Classification And Media Type, associates those records with your products, product classifications, and media types by creating Ad Available Target Segment, Ad Available Target Segment Value, and Ad Product Default Target Value records. Together, these templates eliminate the need for manual record creation and reduce the time required to set up complex targeting configurations for your media catalog.
products:
  - Media
release: "264"
---
# CSV Header Files for Targeting Data Migration

Migrate your targeting data into Media Cloud by using two Data Processing Engine templates that handle the end-to-end setup of your targeting hierarchy. The first template, Create Media Targeting Categories, Segments And Values, imports your foundational targeting data by creating Ad Target Category, Ad Target Category Segment, and Ad Target Segment Value records from a single CSV file. When your targeting records exist in the org, the second template, Map Targeting With Product, Classification And Media Type, associates those records with your products, product classifications, and media types by creating Ad Available Target Segment, Ad Available Target Segment Value, and Ad Product Default Target Value records. Together, these templates eliminate the need for manual record creation and reduce the time required to set up complex targeting configurations for your media catalog.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important To upload targeting data by using the Data Processing Engine template, match the expected CSV header format exactly. Deviations in spelling, casing, or order cause the upload to fail.

Use the Create Targeting Data template to import targeting categories, segments, and segment values in a single operation. Each row in the CSV file can create up to three records: one Ad Target Category, one Ad Target Category Segment, and one Ad Target Segment Value. The Data Processing Engine determines which records to create based on the presence of data in the name columns — if a name column is empty, no record is created for that entity in that row. Segment values are linked to their parent segments by using the Segment\_Code column, so ensure that the segment is defined in an earlier row within the same CSV file.

| Header | Description | Expected Values | Sample Value |
| --- | --- | --- | --- |
| `RowNumber` | Sequential row identifier | Integer (for example, 1, 2, 3) | 1 |
| `Category_Name` | Name of the target category | Text | Demographics |
| `Category_Code` | Unique code for the category | Text | DEMO |
| `Category_IsActive` | Whether the category is active. | TRUE / FALSE | True |
| `Category_DisplaySequence` | Display order of the category | Integer | 1 |
| `Category_Description` | Description of the category | Text (optional) | Audience demographic targeting |
| `Segment_Name` | Name of the segment within the category | Text | Age Range |
| `Segment_Code` | Unique code for the segment | Text | AGE |
| `Segment_IsActive` | Whether the segment is active | TRUE / FALSE | TRUE |
| `Segment_DataType` | Data type of the segment | Text (for example, String, Number, Boolean) | String |
| `Segment_DisplayType` | How the segment appears in the UI. | Text (for example, Picklist, Checkbox, Text) | Picklist |
| `Segment_DisplaySequence` | Show the order of the segment. | Integer | 1 |
| `Segment_Description` | Description of the segment | Text (optional) | Target audience age group |
| `SegmentValue_Name` | Name of the segment value | Text | 18-24 |
| `SegmentValue_ServerIdentifier` | External identifier used by the ad server | Text | AGE\_18\_24 |
| `SegmentValue_PriceAdjustmentType` | Type of price adjustment applied | Text (for example, Percentage, Flat) | Percentage |
| `SegmentValue_PriceAdjustmentValue` | Numeric value of the price adjustment | Decimal | 10.00 |
| `SegmentValue_Rank` | Priority ranking of the segment value | Integer | 1 |

Use the Assign Targeting Data template to associate existing targeting records with products, product classifications, and media types. This template creates records in Ad Available Target Segment, Ad Available Target Segment Value, and Ad Product Default Target Value. Two columns — ShouldAssociateDefaultTargeting and ShouldAssociateAvailableTargeting — control which association records are created for each row. Both can be set to TRUE in the same row to create all association types in a single pass. The template uses unique identifier fields such as codes and server identifiers to locate existing records in your org.

| Header | Description | Expected Values | Sample Value |
| --- | --- | --- | --- |
| `RowNumber` | Sequential row identifier for ordering and troubleshooting. | Integer (for example, 1, 2, 3) | 1 |
| `AdTargetCategory_Code` | The unique code of the Ad Target Category record to associate. Must match an existing record in the org. | Text | DEMO |
| `AdTargetCategorySegment_Code` | The unique code of the Ad Target Category Segment record to associate. Must match an existing record in the org. | Text | AGE |
| `AdTargetSegmentValue_ServerIdentifier` | The server identifier of the Ad Target Segment Value record to associate. Must match an existing record in the org. | Text | AGE\_18\_24 |
| `Product2_ProductCode` | The product code of the Product2 record to associate. Ensure that only one record matches this code in the org. | Text | PROD-001 |
| `ProductClassification_Code` | The unique code of the Product Classification record to associate. | Text | DIGITAL |
| `MediaType` | The media type to associate with the targeting configuration. | Text | Display |
| `ShouldAssociateDefaultTargeting` | Determines whether an Ad Product Default Target Value record is created for this row. | TRUE / FALSE | TRUE |
| `AdProductDefaultTargetValue_IsIncluded` | Specifies whether the default target value is included in the product's targeting configuration. Required when ShouldAssociateDefaultTargeting is TRUE. | TRUE / FALSE | TRUE |
| `AdProductDefaultTargetValue_IsEditable` | Specifies whether the default target value can be edited by users during order entry. Required when ShouldAssociateDefaultTargeting is TRUE. | TRUE / FALSE | TRUE |
| `ShouldAssociateAvailableTargeting` | Determines whether Ad Available Target Segment and Ad Available Target Segment Value records are created for this row. | TRUE / FALSE | TRUE |
| `AdAvailableTargetSegment_ExternalId` | The external identifier for the Ad Available Target Segment record. Used as the unique key to link segment values to their parent segment. Required when ShouldAssociateAvailableTargeting is TRUE. | Text (unique, max 255 characters) | PROD001-AGE |
| `AdAvailableTargetSegmentValue_IsIncluded` | Specifies whether the available target segment value is included in the product's available targeting options. Required when ShouldAssociateAvailableTargeting is TRUE. | TRUE / FALSE | TRUE |