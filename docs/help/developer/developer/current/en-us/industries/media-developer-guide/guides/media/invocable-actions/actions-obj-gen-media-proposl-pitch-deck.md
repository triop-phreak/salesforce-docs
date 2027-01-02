---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2d3a4563f6a08e9db90ed9de2cd6ef2336c43126c867d8372224cc0573630c9
title: Generate Pitch Deck for Media Proposal Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/invocable-actions/actions-obj-gen-media-proposl-pitch-deck.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/actions-obj-gen-media-proposl-pitch-deck.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f9c57a64c1b8b48c773a73816c6c3b46f43e6581d6c86c7fab206d7f70256aa
products:
  - Media
---

# Generate Pitch Deck for Media Proposal Action

Generate a pitch deck for an advertisement campaign immediately after the media proposal is finalized and ready for review.

This action is available in API version 68.0 and later.

## Special Access Rules

To access this action, ensure that you have the Media Cloud Base user permission set enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/genMediaProposlPitchDeck`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`docTemplateId`|string|Required.<br/> The ID of the document template to be used to create the pitch deck.|
|`opportunityId`|string|Required.<br/> The ID of the opportunity for which the media proposal deck is generated.|
|`quoteId`|string|Required.<br/> The ID of the media proposal for which the media proposal deck is generated.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the process of generating the pitch deck was executed.|
|`errorCode`|string|The error code that is returned when the process of generating the pitch deck fails.|
|`errorMessage`|string|The error message that is displayed when the process of generating the pitch deck fails.|

## Example

- POST

    - : This sample request is for the Generate Pitch Deck for Media Proposal action.

      
      ```nolang
      {
        "inputs": [
          {
            "docTemplateId": "0DTxx0000004CjrGAE",
            "opportunityId": "006xx0000004CjrAAE",
            "quoteId": "0Q0xx0000004CjrAAE"
          }
        ]
      }
      ```

      This sample response is for the Generate Pitch Deck for Media Proposal action.

      
      ```nolang
      [
        {
          "actionName": "genMediaProposlPitchDeck",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isSuccess": true,
            "errorCode": null,
            "errorMessage": null
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

