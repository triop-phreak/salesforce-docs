---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d2b9b1e8fcfb150546aa29c2d2c76a62e4abc5036a7d7528e78a007d5ccc3a
title: InsCensusServiceStd:setCensusRatingFacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__setcensusratingfacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setcensusratingfacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a28d1371a64bf2c9bc587c57cb7225cc2d36033b084eb0e96e19d35a9df4398
description: Use this service to set AttributeSelectedValues on the GroupCensus record based on the rating fact passed to the service.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:setCensusRatingFacts

Use this service to set `AttributeSelectedValues` on the `GroupCensus` record based on the rating fact passed to the service.

Class: ​`InsCensusServiceStd`​​

Method: `setCensusRatingFacts`

## How It Works

1. The service takes the `censusId`, `ratingFactSpecId`, and `drBundleName` as either inputs or remote options.
2. The service uses `drBundleName` Omnistudio Data Mapper to populate the `AttributeSelectedValues_c` fields of the GroupCensus object. It uses the `SpecProduct2Id__c` as a lookup field to link the GroupCensus to a Rating Fact.
3. Both the `SpecProduct2Id_c` and `AttributeSelectedValues_c` are used in the rating.

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80312e113">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80312e116">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e113 ">No <code>censusId</code> or invalid <code>censusId</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e116 "><code>AttributeSelectedValues</code> are not populated.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e113 ">No <code>ratingFactSpecId</code> and invalid <code>ratingFactSpecId</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e116 "><code>AttributeSelectedValues</code> are not populated.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e113 ">Invalid <code>drBundleName</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e116 ">Empty <code>AttributeSelectedValues</code> are populated.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d80312e113 ">Valid <code>censusId</code> and <code>ratingFactSpecId</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d80312e116 "><code>AttributeSelectedValues</code> are populated for the passed census.</td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80312e210">​Option​</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80312e213">​Description​</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="​Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e210 ">​​​<code>censusId​​​</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e213 ">
              <p>​Required​.</p>
              <p style="margin-bottom:0;">ID of the group census to be associated with the Rating Fact spec.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="​Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e210 ">​​​<code>ratingFactSpecId​​​</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e213 ">
              <p>​Required​</p>
              <p style="margin-bottom:0;">Rating Fact spec Id to be associated with the census.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="​Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e210 ">
              <code>​​​drBundleName​​​</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d80312e213 ">​Name of transform Data Mapper to map Rating Fact attributes and census.</td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON format:

```json
{ 
   "censusId":"ID",
   "ratingFactSpecId":"ID",
   "drBundleName":"Name"
}
```

Here's the sample input JSON:

```json
{ 
   "censusId":"a4D4P000000hbjSUAQ",
   "ratingFactSpecId":"01tRO000000VpnYYAS"
   "drBundleName":"TransformGroupCensus"
}
```

## Output JSON

The service populates attribute selected values on group census.