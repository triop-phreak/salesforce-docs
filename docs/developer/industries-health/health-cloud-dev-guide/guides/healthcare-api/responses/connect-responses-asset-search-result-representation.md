---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c81101dcad053ce18df199cb1331d32561ebe93cb9a40226e0aeac66d048d71c
title: Asset Search Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-asset-search-result-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-asset-search-result-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cf65975353f533bbe66b4a1d9d962226a53176e4fee1a4329b8b44dd7f26fd9
products:
  - Health
---

# Asset Search Result

Detailed information about a single asset or resource matching the search criteria.

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`assetId`|String|A unique identifier assigned to this specific asset or resource.|Optional|
|`assetName`|String|The common name or description of the asset (e.g., "MRI Scanner", "Consultation Room A").|Optional|
|`facilityId`|String|A unique identifier for the facility where this asset is located.|Optional|
|`facilityName`|String|The name of the facility or clinic where this asset can be found.|Optional|
|`facilityAddress`|[Address Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-address-output-representation.md)|The physical address of the facility where the asset is located.|Optional|
|`facilityPhone`|String|The main contact phone number for the facility where the asset is located.|Optional|
|`assetTypeIds`|Array of Strings|A list of unique identifiers for the categories or types this asset belongs to.|Optional|
|`assetCategories`|Array of Strings|A list of broader classifications or groups this asset falls under (e.g., "Diagnostic Imaging", "Surgical Equipment").|Optional|
|`status`|String|The current operational status of the asset (e.g., "Available", "In Use", "Maintenance").|Optional|
|`statusReason`|String|A brief explanation or reason for the asset's current status.|Optional|
|`productCode`|String|The manufacturer's product code or model identifier for the asset.|Optional|
|`additionalDetails`|Object|A flexible object containing any extra key-value pair details about the asset.|Optional|

