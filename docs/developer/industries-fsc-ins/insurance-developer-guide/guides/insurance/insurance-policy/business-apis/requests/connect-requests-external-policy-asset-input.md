---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: decb1b53b68c9a1b81d55b340defaf861280a5413886de953c4be88bbc1780c8
title: External Policy Asset Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-external-policy-asset-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-asset-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5d26d813bc1f89255102aa75e96c7a2e2450b9d849adf1c56437a2eb7b788b4
products:
  - Insurance
---

# External Policy Asset Input

Input representation of an asset node for an external insurance policy.

## JSON Example


```nolang
{
  "instanceKey": "a-1",
  "assetName": "Insured Vehicle",
  "productCode": "autoSilver",
  "attributes": [
    {
      "apiName": "VIN",
      "value": "1HGCM82633A004352"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[External Policy Additional Field Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-additional-field-input.md)[]|Additional standard or custom field values for the insurance policy asset record.|Optional|68.0|
|`assetName`|String|Name of the insured customer property.|Optional|68.0|
|`attributes`|[External Policy Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-attribute-input.md)[]|List of attributes of the asset.|Optional|68.0|
|`instanceKey`|String|Unique key that identifies this asset within the request. Use this value as the `parentInstanceKey` for child participants and coverages.|Required|68.0|
|`parentInstanceKey`|String|Instance key of the parent node. The asset is associated with the insurance policy when this field is empty or omitted.|Optional|68.0|
|`productCode`|String|Unique product code of this asset's child Product2 record.|Optional|68.0|

