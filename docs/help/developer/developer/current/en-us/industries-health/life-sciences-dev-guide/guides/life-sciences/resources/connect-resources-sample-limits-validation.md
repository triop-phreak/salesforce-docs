---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1eae83f8b6ecb414b04b2984e7ca5698b4b4a519707adc07904a3a71f044942
title: Sample Limits Validation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-sample-limits-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-sample-limits-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0c69bf1604b7f1ebb9618e75c10279a32dda99619825a8dc8b0f1a9c2537b2c
products:
  - Life Sciences
---

# Sample Limits Validation (POST)

Validate the samples requested during a visit against the sample limits for that account, product, and sample limit template.

## Resource


```nolang
/connect/life-sciences/commercial/sample-limits-validation
```

## Available Version

65.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "sampleLimitsValidationRequest": {
    "data": {
      "providerVisitsData": {
        "providerVisitData": {
          "territory": "<ProviderVisit.Visit.Territory>",
          "visitPlannedStartTime": "2025-01-01T15:45:00.000+0000",
          "productDisbursements": [
            {
              "productId": "2_childProduct1",
              "productBatchItemId": "",
              "accountId": "001XXXXXXXXXXXXAAG",
              "quantity": 1
            },
            {
              "productBatchItemId": "",
              "productId": "2_childProduct2",
              "quantity": 6,
              "accountId": "001XXXXXXXXXXXXAAG"
            }
          ],
          "providerVisitSampleLimitTransactions": {
            "001XXXXXXXXXXXXAAG": [
              {
                "providerVisitId": "a2TXXXXXXXXXXXXEAI",
                "limitProductId": "2_childProduct1",
                "productId": "2_childProduct1",
                "providerSampleLimitTemplateName": "PerYearTemplate",
                "providerVisitRequestedSampleId": "callSample1",
                "ProviderSampleLimitId": "sampleLimit1",
                "quantity": "1",
                "account": "001XXXXXXXXXXXXAAG",
                "visitPlannedStartTime": "2025-01-01T15:45:00.000+0000"
              },
              {
                "limitProductId": "2_parentProduct1",
                "quantity": "6",
                "productId": "2_childProduct2",
                "ProductDisbursementId": "callSample2",
                "ProviderVisitId": "a2TXXXXXXXXXXXXEAI",
                "providerSampleLimitTemplateName": "parent_template1",
                "ProviderSampleLimitId": "defaultSampleLimit1",
                "account": "001XXXXXXXXXXXXAAG",
                "visitPlannedStartTime": "2025-01-01T15:45:00.000+0000"
              }
            ]
          }
        },
        "childProviderVisitsData": {
          "productDisbursements": [
            {
              "accountId": "001XXXXXXXXXXXXAAG",
              "productId": "2_childProduct1",
              "productBatchItemId": "",
              "quantity": 1
            },
            {
              "accountId": "001XXXXXXXXXXXXAAG",
              "productId": "2_childProduct1",
              "productBatchItemId": "",
              "quantity": 1
            },
            {
              "accountId": "001XXXXXXXXXXXXAAG",
              "productId": "2_childProduct2",
              "productBatchItemId": "",
              "quantity": 1
            }
          ],
          "providerVisitSampleLimitTransactions": {
            "0010p000013CLb1AAG": [
              {
                "providerVisitId": "a2TXXXXXXXXXXXXEAI",
                "limitProductId": "2_childProduct1",
                "productId": "2_childProduct1",
                "ProductDisbursementId": "",
                "providerVisitRequestedSampleId": "callSample3",
                "providerSampleLimitTemplateName": "PerYearTemplate",
                "ProviderSampleLimitId": "sampleLimit1",
                "visitPlannedStartTime": "2025-01-01T15:45:00.000+0000",
                "account": "001XXXXXXXXXXXXAAG",
                "quantity": "1"
              },
              {
                "ProviderVisitId": "a2TXXXXXXXXXXXXEAI",
                "limitProductId": "2_parentProduct1",
                "productId": "2_childProduct2",
                "ProductDisbursementId": "callSample4",
                "providerVisitRequestedSampleId": "",
                "providerSampleLimitTemplateName": "parent_template1",
                "ProviderSampleLimitId": "defaultSampleLimit1",
                "visitPlannedStartTime": "2025-01-01T15:45:00.000+0000",
                "account": "001XXXXXXXXXXXXAAG",
                "quantity": "6"
              }
            ]
          }
        }
      },
      "pendingSyncData": {
        "providerVisitSampleLimitTransactions": {
          "001XXXXXXXXXXXXAAG": [
            {
              "providerVisitId": "lscpr1__call__c-639XXXXX-XXXX-XXXX-XXXX-XXXXXXXXXAEB",
              "providerVisitRequestedSampleId": "lscpr1__callsampleorder__c-988XXXXX-XXXX-XXXX-XXXX-XXXXXXXXX1BF",
              "ProductDisbursementId": "",
              "limitProductId": "a5AXXXXXXXXXXXXEAU",
              "productId": "a5AXXXXXXXXXXXXEAU",
              "quantity": "1",
              "visitPlannedStartTime": "2024-12-11T18:28:31.404+0000",
              "ProviderSampleLimitId": "a5cXXXXXXXXXXXXAAE",
              "account": "001XXXXXXXXXXXXAAG",
              "providerSampleLimitTemplateName": "PerYearTemplate"
            }
          ]
        },
        "productDisbursements": [
          {}
        ]
      }
    },
    "action": "validate"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sampleLimitsValidationRequest`|[SampleLimitsRequestDataInput](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-sample-limits-request-data-input.md)|The payload that contains the sample limit validations to perform in JSON format.|Required|65.0|

## Response Body for POST

[Sample Limits Validation Response Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-sample-limits-validation-response-output.md)

