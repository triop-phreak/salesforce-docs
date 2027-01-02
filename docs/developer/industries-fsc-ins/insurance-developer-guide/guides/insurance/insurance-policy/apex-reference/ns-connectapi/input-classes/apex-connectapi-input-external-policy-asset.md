---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b53d7594b11559562ebaa6c906aedbb4d5acc962479adcead8a3f47a61b87f1
title: ConnectApi.ExternalPolicyAssetInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-external-policy-asset.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3fa6073636823e2f7f7185ae6f40f34039f6f49657509f8e57248e9bd37267c
products:
  - Insurance
---

# ConnectApi.ExternalPolicyAssetInputRepresentation

Input representation of an asset node for an external insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​AdditionalField​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-additional-field.md)>|Additional standard or custom field values for the `InsurancePolicyAsset` record.|Optional|68.0|
|`assetName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the insured customer property.|Optional|68.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Attribute​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-attribute.md)>|List of attributes of the asset.|Optional|68.0|
|`instanceKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique key that identifies this asset within the request. Use this value as the `parentInstanceKey` for child participants and coverages.|Required|68.0|
|`parentInstanceKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Instance key of the parent node. The asset is associated with the insurance policy when this field is empty or omitted.|Optional|68.0|
|`productCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique product code of this asset's child `Product2` record.|Optional|68.0|

