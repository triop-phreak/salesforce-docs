---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42e6ffa147d4747a4caede1ec5ee42582e6fa6a0268dbf1b932f64ef8723c62e
title: Get Personalization Decisions Invocable Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/invocable-actions/get-personalization-decision-invocable-action-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/get-personalization-decision-invocable-action-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19fbaa4c61960d4b6b310a0cc54c66fee433a55fa78753a2190ef295bed1f098
products:
  - Salesforce Personalization
---
# Get Personalization Decisions Invocable Action

Retrieves personalized recommendations from Salesforce Personalization for the specified context and personalization point.

This action is available in API version 63.0 and later.

## Special Access Rules

The Get Personalization Decisions action is available in Salesforce orgs with the Personalization license. For more information on Personalization permissions, see [Set Up Salesforce Personalization User Permissions](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_create.htm).

## Supported REST HTTP Methods

- URI

  - : `/services/data/v63.0/actions/standard/getPersonalizationDecisions`

- Formats

  - : JSON, XML

- HTTP Methods

  - : `POST`

- Authentication

  - : `Authorization: Bearer token`

## Inputs

| Input Parameter                                       | Type             | Required? | Description                                                                                                                                                                                                                                                                                                                                                                   |
| :---------------------------------------------------- | :--------------- | :-------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `persnlDecisionInputRepresentation`                   | Apex-defined     | Yes       | An Apex input representation record that contains context and personalization point details for retrieving a personalization decision.                                                                                                                                                                                                                                        |
| `persnlDecisionContextInputRepresentation`            | Apex-defined     | Yes       | An Apex input representation record record that contains details about an individual’s context and the anchor used by Personalization to exclude specific content from recommendations and recommend similar content.                                                                                                                                                         |
| `persnlPointInputRepresentation`                      | Array of objects | Yes       | A collection of Apex input representation records that contain details about personalization points.                                                                                                                                                                                                                                                                          |
| `individualId`                                        | String           | Yes       | The ID of the individual to retrieve a personalization decision for.                                                                                                                                                                                                                                                                                                          |
| `unifiedIndividualId`                                 | String           | No        | An optional unified ID that associates an individual to a Data Cloud Unified Profile. This ID ensures consistent experimentation cohort assignments for all interactions, even if a user has different individual IDs across channels. Without this ID, a user can end up in different cohorts across channels. Use `unifiedIndividualId` for experimentation-only use cases. |
| `dataSpace`                                           | String           | No        | The data space in Data Cloud that establishes the logical partition within which the personalization context exists.                                                                                                                                                                                                                                                          |
| `anchorId`                                            | String           | No        | A unique ID to be used by Personalization to reference content that the end user is interacting with. This ID helps Personalization stop this content from being recommended. It also lets you suggest more relevant suggestions based on your targeting rules and the filtering rules you set for recommenders.                                                              |
| `anchorType`                                          | String           | No        | The API name of the source Data Model Object that contains content that the end user is interacting with.                                                                                                                                                                                                                                                                     |
| `persnlPointId`                                       | String           | No        | The ID of a personalization point. This value is optional if you specify the name of a personalization point.                                                                                                                                                                                                                                                                 |
| `persnlPointName`                                     | String           | No        | The API name of a personalization point. This value is optional if you specify the ID of a personalization point.                                                                                                                                                                                                                                                             |
| `dynamicContextVariables`                             | Array of objects | No        | A list of field-value pairs used to pass dynamic filters, such as category, price, and brand to filter recommendations. Each object in the list must have a `field` (string) and a `value` (string).                                                                                                                                                                          |
| `persnlRecommenderDynamicVariableInputRepresentation` | Apex-defined     | No        | An Apex input representation record that contains a dynamic filter field and value for personalized recommendations.                                                                                                                                                                                                                                                          |
| `decisionId`                                          | String           | No        | Optional. The ID of a specific decision to return without rule evaluation. You can specify the decisionId to test whether the Salesforce Personalization Decisioning API returns a particular decision.                                                                                                                                                                       |
| `invocationType`                                      | String           | Yes       | The type of invocation used for configuring the output response format. Accepted values for use in Flow are `FLOW` and `FLOW_JSON`.                                                                                                                                                                                                                                           |

## Outputs

| Output Parameter                            | Description                                                                                                                                                                        |
| :------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `persnlData`                                | A JSON string containing personalized recommendations.                                                                                                                             |
| `persnlFieldRepresentation`                 | The DMO field representation.                                                                                                                                                      |
| `field`                                     | The API name of the field.                                                                                                                                                         |
| `value`                                     | The value associated with the field.                                                                                                                                               |
| `additionalFields`                          | A list of field and value pairs from the personalization recommendation matching the expected schema of the personalization point.                                                 |
| `persnlAttributeRepresentation`             | The content attributes to be returned as configured on the personalization decision                                                                                                |
| `attributeName`                             | The name of the attribute.                                                                                                                                                         |
| `attributeValue`                            | The value associated with the attribute.                                                                                                                                           |
| `contentAttributes`                         | Content attributes returned in the personalized decision response as configured in the personalization schema.                                                                     |
| `persnlDecisionOutputRepresentation`        | An Apex output representation record that contains details about personalized recommendations, associated data, and diagnostic information.                                        |
| `persnlRepresentation`                      | An Apex output representation record containing personalized recommendations received from Personalization.                                                                        |
| `persnlRecommendationsOutputRepresentation` | An Apex output representation record that contains details about personalized recommendations data, including structured content objects that align with a personalization schema. |
| `persnlDiagnosticsRepresentation`           | An Apex output representation record that contains diagnostic information related to the personalization request.                                                                  |
| `persnlPointId`                             | The ID of the personalization point used in the request.                                                                                                                           |
| `persnlPointName`                           | The name of the personalization point used in this request.                                                                                                                        |
| `persnlRecommendations`                     | An array of personalized content objects matching the expected schema of the personalization point.                                                                                |
| `persnlContentId`                           | The ID of a Personalization Content Record.                                                                                                                                        |
| `diagnostics`                               | Diagnostic information about the request, aiding in analysis and troubleshooting.                                                                                                  |
| `diagnosticsCode`                           | A diagnostics code tied to the request’s processing or outcome.                                                                                                                    |
| `diagnosticsDescription`                    | A detailed message offering context and insights related to the diagnostics code.                                                                                                  |
| `requestId`                                 | A unique ID for the request and its corresponding response.                                                                                                                        |

## Example Request

```json
{
  "inputs": [
    {
      "persnlDecisionInputRepresentation": {
        "context": {
          "individualId": "e507e3f935a9b6ec9cbba5b77728f44f",
          "dynamicContextVariables": [
            {
              "field": "category",
              "value": "shoes"
            },
            {
              "field": "brand",
              "value": "NTO Retail"
            },
            {
              "field": "price",
              "value": "100"
            }
          ]
        },
        "personalizationPoints": [
          {
            "persnlPointName": "Product Recommendations"
          }
        ]
      }
    }
  ]
}
```

## Example Response

```json
{
  "PersnlDecisionOutputRepresentation": {
    "personalizations": [
      {
        "personalizationId": "3b8a600b-5e29-4d62-b90b-76950a5bc9db",
        "persnlPointId": "9ppSB00000010PNYAY",
        "persnlPointName": "Shoes",
        "persnlRecommendations": [
          {
            "personalizationContentId": "3b8a600b-5e29-4d62-b90b-76950a5bc9db:1",
            "additionalProperties": [
              "PurchaseUrl__c:https://www.northerntrailoutfitters.com/default/men%E2%80%99s-renew-leather-boots-1050073AOZ.html",
              "ssot__PrimaryProductCategory__c:Shoes",
              "ssot__Name__c:Men’s Renew Leather Boots",
              "ssot__BrandId__c:NTO",
              "ssot__ProductSKU__c:1050073AOZ"
            ],
            "additionalFields": [
              {
                "name": "PurchaseUrl__c",
                "value": "https://www.northerntrailoutfitters.com/default/men%E2%80%99s-renew-leather-boots-1050073AOZ.html"
              },
              {
                "name": "ssot__PrimaryProductCategory__c",
                "value": "Shoes"
              },
              {
                "name": "ssot__Name__c",
                "value": "Men’s Renew Leather Boots"
              },
              {
                "name": "ssot__BrandId__c",
                "value": "NTO"
              },
              {
                "name": "ssot__ProductSKU__c",
                "value": "1050073AOZ"
              }
            ]
          }
        ],
        "attributes": null,
        "contentAttributes": [
          {
            "eTag": null,
            "weakEtag": 0,
            "attributeName": "IntroductionText",
            "attributeValue": "Recommended for you"
          }
        ],
        "diagnostics": []
      }
    ],
    "diagnostics": [],
    "requestId": "4d224906-d4a8-409d-b4d4-fc981d1e4024"
  }
}
```
