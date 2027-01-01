---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c1836793e493f47c6dfa40cbc27f270bf880e0f2c12ae7ba6a5c557b58fe489
title: InsCensusServiceStd:setMemberRatingFacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__setmemberratingfacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1ef06e62c8e79ce595c5973d635b12e41a5892b5be5b1120a41136751b9900e
description: Use this service to set AttributeSelectedValues on the GroupCensusMember records based on the rating fact passed to the service.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:setMemberRatingFacts

Use this service to set `AttributeSelectedValues` on the `GroupCensusMember` records based on the rating fact passed to the service.

Class: ​`InsCensusServiceSt`d

Method: `setMemberRatingFacts`

## How It Works

1. The service takes the `censusId`, `ratingFactSpecId`, and `drBundleName` as either inputs or remote options.
2. Fetches the GroupCensus, GroupCensusMember, and related GroupClass records from the passed census Id. ​
3. The service uses the fieldset RatingFactSourceFields for fetching GroupCensusMember record data.
4. (optional) The service uses `drBundleName` Omnistudio Data Mapper to populate the `AttributeSelectedValues_c` fields of the GroupCensusMember object. It passes the `SpecProduct2Id__c` as a lookup field to link the GroupCensusMember to a Rating Fact.
5. Both the `SpecProduct2Id_c` and `AttributeSelectedValues_c` are used in the rating.

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45158e125">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45158e128">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e125 ">No <code>censusId</code> or invalid <code>censusId</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e128 "><code>AttributeSelectedValues</code> aren't populated.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e125 ">No <code>ratingFactSpecId</code> and invalid <code>ratingFactSpecId</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e128 "><code>AttributeSelectedValues</code> aren't populated.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e125 ">Invalid <code>drBundleName</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e128 ">Empty <code>AttributeSelectedValues</code> are populated.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d45158e125 ">Valid <code>censusId</code> and <code>ratingFactSpecId</code>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d45158e128 "><code>AttributeSelectedValues</code> are populated for each member.</td>

          </tr>
        </tbody>
      </table>

## Input or Remote Options

Provide the following as either an input or remote option:​

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45158e225">​Option​</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45158e228">​Description​</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="​Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e225 ">
              <p style="margin-bottom:0;">
                <code>censusId​​​</code>
              </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e228 ">
              <p style="margin-bottom:0;">​Group Census Id to be associated with the Rating Fact spec.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="​Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e225 ">
              <p>​​​</p>
              <p style="margin-bottom:0;"><code>ratingFactSpecId​​​</code></p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e228 ">
              <p style="margin-bottom:0;">Rating Fact spec Id to be associated with the census.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="​Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e225 ">
              <p>​​​</p>
              <p style="margin-bottom:0;"><code>drBundleName</code></p>
              <p style="margin-bottom:0;">​​​</p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d45158e228 ">
              <p style="margin-bottom:0;">​Name of transform Data Mapper to map Rating Fact attributes and group census member.​</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON format: ​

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
   "drBundleName":"TransformGroupCensusMember"
}
```

## Output JSON

There is no output JSON associated with this service.