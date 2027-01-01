---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 584c18b805c39c18679eb8141c897d481759711fe9789c41afae11a555b83638
title: InsCensusService:setCensusRatingFacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__setcensusratingfacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__setcensusratingfacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368ee39b109caa655454d45b9ec961b557a9538e57a3fae3ac1971fa51ca6bb5
description: Use this service to associate a Rating Fact spec to a census, and automatically extract information from the census fields to populate the Attribute Selected Values for the census, based on the Rating Fact.
products:
  - Insurance
release: "264"
---
# InsCensusService:setCensusRatingFacts

Use this service to associate a Rating Fact spec to a census, and automatically extract information from the census fields to populate the Attribute Selected Values for the census, based on the Rating Fact.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:setCensusRatingFacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setcensusratingfacts.htm&release=264.0.0&type=5 "Use this service to set AttributeSelectedValues on the GroupCensus record based on the rating fact passed to the service.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

The service passes the census header fields (including custom fields) to an Omnistudio Data Mapper in the same way that the InsCensusService:setMemberRatingFacts service does to map Rating Fact attributes and census members.

This census level service allows you to reference a different Rating Fact, with different attributes, than the one associated at the census member level.

Class: `InsCensusService`

Method: `setCensusRatingFacts`

## How It Works

- The service takes the `censusId`, `ratingFactSpecId`, and `drBundleName` as either inputs or remote options.
- The `drBundleName` Data Mapper is used to populate the `AttributeSelectedValues_c` fields of the Census object with the Attribute Selected Values, and uses the `SpecProduct2Id__c` as a lookup field to link the census to a Rating Fact.
- Both the `SpecProduct2Id_c` and `AttributeSelectedValues_c` are used in the rating.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127021e134">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127021e140">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d127021e134 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d127021e140 ">
              <p style="margin-bottom:0;">Census Id to be associated with the Rating Fact spec.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d127021e134 ">
              <p style="margin-bottom:0;">
                <code>ratingFactSpecId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d127021e140 ">
              <p style="margin-bottom:0;">Rating Fact spec Id to be associated with the census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d127021e134 ">
              <p style="margin-bottom:0;">
                <code>drBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d127021e140 ">
              <p style="margin-bottom:0;">Name of transform Data Mapper to map Rating Fact attributes and census.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

There is no output JSON associated with this service.