---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e05564f2b741138bb4173a5be249e9118e5f947a7de90af2c0689d12bc5d3991
title: Product Surcharge Bulk Post Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-product-surcharge-bulk-post-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-product-surcharge-bulk-post-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2c263fc3016a6704f2b2e0a2ac56f04da99e6bc38ad1396465314d76d3e4df3
products:
  - Insurance
---

# Product Surcharge Bulk Post Input

Input representation of the details of the product surcharge records.

## JSON Example


```nolang
{
    "records": [
        {
            "name": "AutoVehicleTax",
            "surchargeId": "01cLO000000EMslOKL",
            "rootProductId": "01tDR000000EMslYAG",
            "productPath": "01tDR000000EMslYAG/11BDR00000000T72AI",
            "effectiveFromDate": "2024-05-30T10:30:00",
            "effectiveToDate": "2024-11-01T10:30:00",
            "isProrationEligible": true,
            "isRefundEligible": true,
            "isActive": true,
            "ruleApiName": "autoVehicleTaxRule",
            "ruleCriteria": [
                {
                    "conditions": [
                        {
                            "contextTagName": "SalesTransactionItemAttribute",
                            "operator": "LessThan",
                            "conditionIndex": 1,
                            "attributeName": "Annual Milage",
                            "attributePicklistValueId": null,
                            "type": "Attribute",
                            "attributeId": "0tjDR00000000VGYAY",
                            "dataType": "Number",
                            "values": [
                                "50000"
                            ]
                        }
                    ],
                    "rootObjectId": "01tDR000000EMslYAG",
                    "productRelatedComponent": "",
                    "criteriaIndex": 1,
                    "sourceContextTagName": "ProductBasedOn",
                    "sourceOperator": "Equals",
                    "sourceDataType": "String",
                    "sourceValues": [
                        "11BDR00000000T72AI"
                    ]
                },
                {
                    "conditions": [
                        {
                            "contextTagName": "SalesTransactionItemAttribute",
                            "operator": "LessThan",
                            "conditionIndex": 1,
                            "attributeName": "Comprehensive Deductible",
                            "type": "Attribute",
                            "attributePicklistValueId": null,
                            "attributeId": "0tjDR00000000UaYAI",
                            "dataType": "Number",
                            "values": [
                                "$5000"
                            ]
                        }
                    ],
                    "rootObjectId": "01tDR000000EMslYAG",
                    "productRelatedComponent": "",
                    "criteriaIndex": 2,
                    "sourceContextTagName": "Product",
                    "sourceOperator": "Equals",
                    "sourceDataType": "String",
                    "sourceValues": [
                        "01tDR000000EMsoYAG"
                    ]
                }
            ]
        }
    ]
} 
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`records`|[Product Surcharge Post Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-product-surcharge-post-input.md)[]|List of the product surcharges.|Required|63.0|

