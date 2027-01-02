---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4e2a0c4aa1c1f5ec5b55b36e797bc4c71f7fe3c5611df7a1e364ae9af389aff
title: Insurance Quote Patch Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-quote-patch-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-patch-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67539b432a5479d88dd22b717ead05eba3519450f2f22949990dde0c3b99b80b
products:
  - Insurance
---

# Insurance Quote Patch Input

Input representation for insurance quote patch operation.

## JSON Example



This is an example to update a quote that's created to endorse an existing policy.

```nolang
{
  "configOptions": {
    "executePricing": false,
    "validateProductCatalog": false,
    "executeConfigurationRules": false,
    "executeQualificationRules": false
  },
  "additionalFields": {
    "InsuranceQuoteType": "Endorsement",
    "SourceInsurancePolicy": "0YTxx000000006TGAQ"
  },
  "addedNodes": [
    {
      "productCode": "autoCollision",
      "instanceKeys": [
        "autoBundle",
        "autoCollision"
      ],
      "additionalFields": {
        "StartDate": "2025-09-29T00:00:00.000Z",
        "EndDate": "2025-10-29T00:00:00.000Z",
        "Discount": 40
      }
    }
  ],
  "updatedNodes": [
    {
      "instanceKeys": [
        "autoBundle"
      ],
      "productCode": "autoBundle",
      "attributes": {
        "avMake": "AudiQ14"
      },
      "additionalFields": {
        "StartDate": "2025-09-29T00:00:00.000Z",
        "EndDate": "2025-10-29T00:00:00.000Z",
        "Discount": 50
      }
    }
  ]
}
```

This is an example to update a fresh quote.

```nolang
{
  "configOptions": {
    "executePricing": false,
    "validateProductCatalog": false,
    "executeConfigurationRules": false,
    "executeQualificationRules": false
  },
  "additionalFields": {
    "Status": "Draft",
    "ValidFromDate": "2025-10-29T00:00:00.000Z"
  },
  "addedNodes": [
    {
      "productCode": "autoCollision",
      "instanceKeys": [
        "autoBundle",
        "autoCollision"
      ],
      "additionalFields": {
        "StartDate": "2025-09-29T00:00:00.000Z",
        "EndDate": "2025-10-29T00:00:00.000Z",
        "Discount": 40
      }
    }
  ],
  "updatedNodes": [
    {
      "instanceKeys": [
        "autoBundle"
      ],
      "productCode": "autoBundle",
      "attributes": {
        "avMake": "AudiQ14"
      },
      "additionalFields": {
        "StartDate": "2025-09-29T00:00:00.000Z",
        "EndDate": "2025-10-29T00:00:00.000Z",
        "Discount": 50
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addedNodes`|[Insurance Quote Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-input-node.md)[]|List of added nodes for insurance quote.|Optional|63.0|
|`additionalFields`|Map\<String, Object>|Insurance quote additional fields. If you're updating a quote that's created to endorse an existing policy, add these specific fields in the `additionalFields` section: `InsuranceQuoteType` as `Endorsement`, and source policy ID from where the quote is created. If you do not specify these fields, the API treats the request as an update to a fresh quote.|Optional|63.0|
|`configOptions`|[Insurance Quote Config Options](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-config-options.md)[]|Configurator options for insurance quote.|Optional|63.0|
|`deletedNodes`|[Insurance Quote Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-input-node.md)[]|List of deleted nodes from insurance quote.|Optional|63.0|
|`pricingProcedure`|String|Pricing procedure for insurance quote.|Optional|63.0|
|`updatedNodes`|[Insurance Quote Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-input-node.md)[]|List of updated nodes on insurance quote.|Optional|63.0|
