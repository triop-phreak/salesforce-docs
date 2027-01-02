---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4910b5b607ee29e42f62f0ebd5db405c2fcc170afaa3cfc3b1878ec84d56442b
title: Check Eligibility for Ad Space Capacity Allocation Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/invocable-actions/actions-obj-check-elig-for-ad-space-cpty-alloc.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/actions-obj-check-elig-for-ad-space-cpty-alloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c62e443e1134caf0d24018485cd0e2ca48f7839888004c846637b4d5f7cd683
products:
  - Media
---

# Check Eligibility for Ad Space Capacity Allocation Action

Validate line item quantities and industry eligibility against the selected ad space before adding it to a media plan.

This action is available in API version 68.0 and later.

## Special Access Rules

To access this action, ensure that you have the Media Cloud Base user permission set enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/checkEligForAdSpaceCptyAlloc`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`opportunityId`|string|Required.<br/> The ID of the opportunity associated with the media plan where slots are added.|
|`adSpaceDetails`|Apex|Required.<br/> The details of the ad space for creating line items in bulk.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the validation was executed.|
|`errorMessage`|string|The error message that’s displayed if the validation fails.|

## Example

- POST

    - : This sample request is for the Check Eligibility for Ad Space Capacity Allocation action.

      
      ```nolang
      {
        "inputs": [
          {
            "opportunityId": "006xx0000004CjrAAE",
            "adSpaceDetails": {
              "adSpaceId": "a0xxx0000004CjrAAE",
              "quantity": 10
            }
          }
        ]
      }
      ```

      This sample response is for the Check Eligibility for Ad Space Capacity Allocation action.

      
      ```nolang
      [
        {
          "actionName": "checkEligForAdSpaceCptyAlloc",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isSuccess": true,
            "errorMessage": null
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

