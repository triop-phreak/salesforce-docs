---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9add36f491b4f71aa5f5d6a80f3a94eb3e9b88dddddc7bb0202e340835c87a0a
title: Insurance Plans Eligibility Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-plans-eligibility-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-plans-eligibility-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ea1d7624e7e8f39445e0e50f06049a768789c56c6eb56df1f7ef0614db8da1a
products:
  - Insurance
---

# Insurance Plans Eligibility Details

Output representation of the insurance plan eligibility check.

## JSON Example


```nolang
{
  "errors":[],
  "isSuccess": true,
  "planEligibilityDetails": {
    "plans": [
      {
        "planId": "0rgIU0000002WZIYA2",
        "planName": "Group Medical Plan",
        "productCategory": "Medical",
        "isOptional": false,
        "attributes": [
          {
            "entries": [
              {
                "key": "AGE_BAND",
                "value": "18-25"
              }
            ]
          }
        ],
        "coverages": [
          {
            "planId": "0rgIU0000002WZIYA2",
            "planName": "Dental Coverage",
            "productCategory": "Dental",
            "isOptional": true,
            "attributes": [],
            "uiTreatments": [
              {
                "uiTreatmentType": "disable",
                "uiTreatmentTarget": "attribute_picklist_value",
                "details": {
                  "planId": "0rgIU0000002WZIYA2",
                  "attributeCode": "COVERAGE_TIER",
                  "attributeValue": "Family"
                }
              },
              {
                "details": {
                  "attributeId": "0tjxx000000000DAAQ",
                  "attributeCode": "inCoverageCoinsurance",
                  "attributeValue": "0",
                  "stiId": "ref_4316263b_b30e_45fd_ad18_d2830d96f597",
                  "attributePicklistValue": "CoinsuranceZero",
                  "attributePicklistValueId": "0v6xx000000000SAAQ"
                },
                "uiTreatmentTarget": "attribute_picklist_value",
                "uiTreatmentType": "hide"
              },
              {
                "details": {
                  "attributeId": "0tjxx000000000DAAQ",
                  "attributeCode": "inCoverageCoinsurance",
                  "attributeValue": "10",
                  "stiId": "ref_4316263b_b30e_45fd_ad18_d2830d96f597",
                  "attributePicklistValue": "CoinsuranceTen",
                  "attributePicklistValueId": "0v6xx000000000TAAQ"
                },
                "uiTreatmentTarget": "attribute_picklist_value",
                "uiTreatmentType": "hide"
              }
            ]
          }
        ],
        "uiTreatments": [
          {
            "details": {
              "attributeId": "0tjxx000000000cAAA",
              "attributeCode": "onmedFees",
              "stiId": "ref_875915aa_61c4_4916_ae58_9fa7e0dec529",
              "attributeName": "Out-Network ICU Fees"
            },
            "uiTreatmentTarget": "attribute",
            "uiTreatmentType": "hide"
          }
        ]
      }
    ],
    "messages": [
      {
        "message": "Plan eligibility evaluated successfully.",
        "messageType": "INFO"
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contextId`|String|ID of the context that's used for the eligibility check.|Small, 66.0|66.0|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred during the eligibility check.|Small, 66.0|66.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Small, 66.0|66.0|
|`memberId`|String|ID of the group census member.|Small, 66.0|66.0|
|`planEligibility​Details`|[Eligible Plan Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-eligible-plan-details-output.md)|Details of the eligible plans.|Small, 66.0|66.0|

