---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfb2dfd0f16637aeaed49d9a8d2cabefebebcad9746afda3186685664a4f65c3
title: InsClaimItemService:getInsuranceCodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__getinsurancecodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getinsurancecodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1669bf5e200bf42036a7ee1edcea4caa1b1292d8018331f6877b412e763f8e7
description: Use this service to get a list of insurance codes that correspond to the coverages associated with claims.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:getInsuranceCodes

Use this service to get a list of insurance codes that correspond to the coverages associated with claims.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service is designed to be used before the [InsClaimItemService:add](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__add.htm&release=264.0.0&type=5 "Use this service to add a claim line item to a specified claim item object.") or [InsClaimItemService:update](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__update.htm&release=264.0.0&type=5 "Use this service to update a claim line item to a specified claim item object.") services to get the insurance codes these services need.

Class: `InsClaimItemService`

Method: `getInsuranceCodes`

## How It Works

1. Takes the `codeSystemType` option and any of the other filter options.
2. Returns a filtered list of insurance codes that can be passed to other services.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248836e104">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248836e110">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e104 ">
              <p style="margin-bottom:0;">
                <code>codeSystemType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e110 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Filters the list of insurance codes this
                service returns as results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e104 ">
              <p style="margin-bottom:0;">
                <code>category</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e110 ">
              <p style="margin-bottom:0;">Filters the list of insurance codes this service returns as
                results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e104 ">
              <p style="margin-bottom:0;">
                <code>codeSubType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e110 ">
              <p style="margin-bottom:0;">Filters the list of insurance codes this service returns as
                results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e104 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate&nbsp;</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248836e110 ">
              <p style="margin-bottom:0;">Filters the list of insurance codes by effective start date and
                effective end date, inclusive.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns a JSON that includes all the claim coverages that fit the options entered and their codes.

```
[
    {
        "CodeSubType__c": "CMS+PCS",
        "Category__c": "Auto",
        "CodeSystemType__c": null,
        "LongDescription__c": "Auto Code Test",
        "ShortDescription__c": "ACode",
        "DisplayName__c": "Auto Code",
        "Name": "AutoCode",
        "Id": "a551U00000021XsQAI"
    },
    {
        "CodeSubType__c": "PCS",
        "Category__c": "Life",
        "CodeSystemType__c": null,
        "LongDescription__c": "Life Code Test",
        "ShortDescription__c": "LCode",
        "DisplayName__c": "Life Code",
        "Name": "LifeCode",
        "Id": "a551U00000021XnQAI"
    },
    { ... }
]
```