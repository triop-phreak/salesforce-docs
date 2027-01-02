---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78caed361ec006821e8f47a4bfd3da2b3bc3b689f3d8ed0816e59eefcd01a23d
title: Create Collection Plan Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-create-collection-plan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-collection-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd15cd3dc62a692d31e7fc3409cae7bfb8a6a9c382c1528474fed08d645eb9c6
products:
  - Revenue Cloud
---

# Create Collection Plan Action

Create one or more collection plans, each with its optional nested collection plan items.

Create multiple collection plans in a single request, each with optional nested collection plan items. If an item fails to create, its parent collection plan is rolled back.

This action is available in API version 68.0 and later.

## Special Access Rules

The Create Collection Plan action is available in Enterprise, Developer, and Unlimited Editions where Billing is enabled.

## Supported REST HTTP Methods

- URI

    - : `/services/data/v68.0/actions/standard/createCollectionPlan`

- Formats

    - : JSON, XML

- HTTP Methods

    - : POST

- Authentication

    - : `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`compositeCollection​PlanInput`|`CompositeCollectionPlanInput`|Required. Composite input that contains a `collectionPlans` list of collection plans to create. Each collection plan can include a nested list of collection plan items.<br><br>**collectionPlans** — list of Collection Plan objects:<br><br>**collectionPlanItems** — Collection Plan Item objects:|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`compositeCollection​PlanResult`|`CompositeCollectionPlanResult`|Composite result that contains a `results` list, with one result for each collection plan in the request.<br><br>**results** — Collection Plan Result objects:|

## Example

- POST

    - : This example shows a sample request for the Create Collection Plan action.

      
      ```nolang
      {
        "inputs": [
          {
            "compositeCollectionPlanInput": {
              "collectionPlans": [
                {
                  "accountId": "001xx000003DGXYA2",
                  "contactId": "003xx000004TXYZA1",
                  "initialDueAmount": 7500.00,
                  "collectionPlanSegment": "High Risk",
                  "dueDate": "2026-06-15",
                  "collectionPlanReasonId": "0cR000000000001",
                  "usageType": "Billing",
                  "overdueRiskIndicator": "High",
                  "collectionPlanItems": [
                    { "invoiceId": "inv000000000001" },
                    { "invoiceId": "inv000000000002" }
                  ]
                }
              ]
            }
          }
        ]
      }
      ```

      This example shows a sample response for the Create Collection Plan action.

      
      ```nolang
      [
        {
          "actionName": "createCollectionPlan",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "compositeCollectionPlanResult": {
              "results": [
                {
                  "collectionPlanId": "1Eu000000000001AAA",
                  "collectionPlanItemIds": [
                    "1Ev000000000001AAA",
                    "1Ev000000000002AAA"
                  ],
                  "isSuccess": true,
                  "errors": null
                }
              ]
            }
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

