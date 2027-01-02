---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9db79e830023bcde9bd42d20f54c105856bcbc646e025ffafba4a2138e819581
title: Eligible Plan Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-eligible-plan-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-eligible-plan-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92dc1d54e14d10c918a79bbdb2dcb3cc6367c297b39016d6bbf388042b3f47da
products:
  - Insurance
---

# Eligible Plan Details

Output representation for the details of the eligible plans.

## JSON Example


```nolang
{
  "messages": [
    {
      "message": "Plan eligibility evaluated successfully.",
      "messageType": "INFO"
    }
  ],
  "plans": [
    {
      "planId": "8ckxx000000000001",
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
          "planId": "8ckxx000000000002",
          "planName": "Dental Coverage",
          "productCategory": "Dental",
          "isOptional": true,
          "attributes": [],
          "uiTreatments": [
            {
              "uiTreatmentType": "disable",
              "uiTreatmentTarget": "attribute_picklist_value",
              "details": {
                "planId": "8ckxx000000000002",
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
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`messages`|[Insurance Message](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-message-output.md)[]|List of informational or error messages related to the eligibility check.|Small, 66.0|66.0|
|`plans`|[Insurance Group Plans](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-plan-output.md)[]|List of contract group plans that the member is eligible for.|Small, 66.0|66.0|

