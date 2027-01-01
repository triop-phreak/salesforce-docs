---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f660046aadd0e682ef9f2e43df3952613ae715978ac096d80d9f47c7a85c3e8
title: Targeting Data Import Field Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_migrate_targ_data_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08fd95e7090678e21910629fc6192c32bffa96b366323dfa2072c69def413e89
description: When the Data Processing Engine processes your CSV file, each column header maps to a specific field on a Salesforce object — either to create records with the specified values or to locate existing records by using lookup keys for establishing associations between targeting data, products, and classifications.
products:
  - Media
release: "264"
---
# Targeting Data Import Field Mapping

When the Data Processing Engine processes your CSV file, each column header maps to a specific field on a Salesforce object — either to create records with the specified values or to locate existing records by using lookup keys for establishing associations between targeting data, products, and classifications.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

This table shows how each CSV column maps to a specific field and object in Salesforce when the Data Processing Engine processes the import.

| CSV Header | Maps to Object | Maps to Field |
| --- | --- | --- |
| `RowNumber` | — | Row identifier (not mapped to a Salesforce field) |
| `Category_Name` | Ad Target Category | Name |
| `Category_Code` | Ad Target Category | Code |
| `Category_IsActive` | Ad Target Category | IsActive |
| `Category_DisplaySequence` | Ad Target Category | DisplaySequence |
| `Category_Description` | Ad Target Category | Description |
| `Segment_Name` | Ad Target Category Segment | Name |
| `Segment_Code` | Ad Target Category Segment | Code |
| `Segment_IsActive` | Ad Target Category Segment | IsActive |
| `Segment_DataType` | Ad Target Category Segment | DataType |
| `Segment_DisplayType` | Ad Target Category Segment | DisplayType |
| `Segment_DisplaySequence` | Ad Target Category Segment | DisplaySequence |
| `Segment_Description` | Ad Target Category Segment | Description |
| `SegmentValue_Name` | Ad Target Segment Value | Name |
| `SegmentValue_ServerIdentifier` | Ad Target Segment Value | ServerIdentifier |
| `SegmentValue_PriceAdjustmentType` | Ad Target Segment Value | PriceAdjustmentType |
| `SegmentValue_PriceAdjustmentValue` | Ad Target Segment Value | PriceAdjustmentValue |
| `SegmentValue_Rank` | Ad Target Segment Value | Rank |

The following table shows how each CSV column is used during import — either as a lookup key to locate existing records or as a field value written to newly created association records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d79929e309">CSV Header</th>
        <th class="slds-cell-wrap" scope="col" id="d79929e312">Maps to oBJECT</th>
        <th class="slds-cell-wrap" scope="col" id="d79929e315">Maps to Field</th>
        <th class="slds-cell-wrap" scope="col" id="d79929e318">Purpose</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>RowNumber</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">—</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">—</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Row identifier (not mapped to a Salesforce field)</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdTargetCategory_Code</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Target Category</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">Code</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Lookup key to find an existing record.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdTargetCategorySegment_Code</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Target Category Segment</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">Code</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Lookup key to find an existing record.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdTargetSegmentValue_ServerIdentifier</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Target Segment Value</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">ServerIdentifier</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Lookup key to find an existing record.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>Product2_ProductCode</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">-</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">-</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Lookup key to find an existing record.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>ProductClassification_Code</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Product Classification</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">Code</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Lookup key to find an existing record.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>MediaType</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">
          <ul>
            <li>Ad Available Target Segment</li>

            <li>Ad Product Default Target Value</li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">Media Type</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Filter criteria for matching records</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>ShouldAssociateDefaultTargeting</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">—</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">—</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Controls whether the Ad Product Default Target Value record is created.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdProductDefaultTargetValue_IsIncluded</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Product Default Target Value</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">IsIncluded</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Field value on created record</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdProductDefaultTargetValue_IsEditable</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Product Default Target Value</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">IsEditable</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Field value on created record</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>ShouldAssociateAvailableTargeting</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">—</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">—</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Controls whether Ad Available Target Segment and Ad Available Target Segment Value
          records are created.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdAvailableTargetSegment_ExternalId</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Available Target Segment</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">External_Identifier</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Unique key for upsert</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="CSV Header" headers="d79929e309"><code>AdAvailableTargetSegmentValue_IsIncluded</code></td>
        <td class="slds-cell-wrap" data-label="Maps to oBJECT" headers="d79929e312">Ad Available Target Segment Value</td>
        <td class="slds-cell-wrap" data-label="Maps to Field" headers="d79929e315">IsIncluded</td>
        <td class="slds-cell-wrap" data-label="Purpose" headers="d79929e318">Field value on created record</td>
      </tr>
    </tbody></table>