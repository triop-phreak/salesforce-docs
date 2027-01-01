---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de99a41bb49bf778e7524c3c4dd6a6480c1d6a16d0328994bd28a65344ac371b
title: InsCensusService:setMemberRatingFacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__setmemberratingfacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__setmemberratingfacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41525041f72b0d9ef8a81735284e9e16729d8af45c80968c9df219b64b70e6c1
description: Use this service to associate a Rating Facts Spec to a census member, and automatically extract information from the census member fields to populate the Attribute Selected Values for the member, based on the Rating Fact.
products:
  - Insurance
release: "264"
---
# InsCensusService:setMemberRatingFacts

Use this service to associate a Rating Facts Spec to a census member, and automatically extract information from the census member fields to populate the Attribute Selected Values for the member, based on the Rating Fact.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:setMemberRatingFacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&release=264.0.0&type=5 "Use this service to set AttributeSelectedValues on the GroupCensusMember records based on the rating fact passed to the service.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `setMemberRatingFacts`

## How It Works

- The service takes the `censusId`, `ratingFactSpecId`, and `drBundleName` as either inputs or remote options.
- (optional) The `drBundleName` Omnistudio Data Mapper is used to populate the `AttributeSelectedValues_c` fields of the Census Member object with the Attribute Selected Values, and uses the `SpecProduct2Id__c` as a lookup field to link the census member to a Rating Fact. (See Note, above);
- Both the `SpecProduct2Id_c` and `AttributeSelectedValues_c` are used in the rating.

## Input or Remote Options

Provide the following as either an input or remote option:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55103e127">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55103e133">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d55103e127 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55103e133 ">
              <p style="margin-bottom:0;">Census Id to be associated with the Rating Fact spec.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d55103e127 ">
              <p style="margin-bottom:0;">
                <code>ratingFactSpecId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55103e133 ">
              <p style="margin-bottom:0;">Rating Fact spec Id to be associated with the census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d55103e127 ">
              <p style="margin-bottom:0;">
                <code>drBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55103e133 ">
              <p style="margin-bottom:0;">Name of transform Data Mapper to map Rating Fact attributes and census member.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

There is no output JSON associated with this service.