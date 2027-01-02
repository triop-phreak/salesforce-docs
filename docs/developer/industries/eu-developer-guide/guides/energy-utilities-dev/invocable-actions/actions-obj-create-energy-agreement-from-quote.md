---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4efa7d2b8fe0ec6d6cbcf9fd325344e69d53dac0b3f4f72d466823122032fe5
title: Create Energy Agreement from Quote Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-create-energy-agreement-from-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-energy-agreement-from-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 133880f81c87e720380f546a1329a9635363357ff122d91f0d263cf47c616291
products:
  - Energy and Utilities
---

# Create Energy Agreement from Quote Action

Validate an accepted quote and queue a job to create an energy service agreement and related items for the quote's recipients and service points.

This action is available in API version 68.0 and later.

## Special Access Rules

The Create Energy Agreement from Quote action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createEnergyAgreementFromQuote`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`quoteId`|string|Required.<br/> The ID of the quote to provision into an energy agreement.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`jobTrackerId`|string|The ID of the async job tracker record for the queued provisioning job.|

## Example

- POST

    - : This sample request is for the Create Energy Agreement from Quote action.

      
      ```nolang
      {
        "inputs": [
          {
            "quoteId": "0Q0000000000001AAA"
          }
        ]
      }
      ```

      This sample response is for the Create Energy Agreement from Quote action.

      
      ```nolang
      [
        {
          "actionName": "createEnergyAgreementFromQuote",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "jobTrackerId": "0tTxx0000004CjrAAE"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

