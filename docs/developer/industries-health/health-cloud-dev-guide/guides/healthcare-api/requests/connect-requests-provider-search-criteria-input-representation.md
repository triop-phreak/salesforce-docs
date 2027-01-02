---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0c3ff35e48df43f1ee02eec39314ef08ca13eca50175d50d00bc367968bca90
title: Provider Search Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-provider-search-criteria-input-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-provider-search-criteria-input-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8583ede9c02992a71dd2e19dae52bc30b7a91c6445b04d27cc325857a7f457df
products:
  - Health
---

# Provider Search Criteria Input

Criteria used to search for healthcare providers.

## JSON Example


```nolang
{
  "providerSearchCriteria": {
    "providerName": "Jane Doe",
    "specialties": [
      "Pediatrics"
    ],
    "subSpecialties": [
      "Neonatology"
    ],
    "planTypes": [
      "HMO",
      "PPO"
    ],
    "acceptingNewPatients": true,
    "languagesSpoken": [
      "Spanish"
    ],
    "providerGender": "Female",
    "licenseJurisdictionState": "CA",
    "nationalProviderIdentifier": "1234567890",
    "providerType": "MD"
  }
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`providerName`|String|The name of the healthcare provider.|Optional|
|`specialties`|Array of Strings|A list of the provider's medical specialties.|Optional|
|`subSpecialties`|Array of Strings|A list of the provider's medical sub-specialties.|Optional|
|`planTypes`|Array of Strings|The type of insurance plan accepted by the provider.|Optional|
|`acceptingNewPatients`|Boolean|Indicates whether the provider is currently accepting new patients.|Optional|
|`languagesSpoken`|Array of Strings|A list of languages the provider can speak.|Optional|
|`providerGender`|String|The gender of the healthcare provider.|Optional|
|`licenseJurisdictionState`|String|The state where the provider's license is registered.|Optional|
|`licenseJurisdictionCountry`|String|The country where the provider's license is registered.|Optional|
|`licenseJurisdictionRegion`|String|The region where the provider's license is registered.|Optional|
|`nationalProviderIdentifier`|String|The provider's National Provider Identifier (NPI).|Optional|
|`providerType`|String|The type of healthcare provider (e.g., MD, DO, NP).|Optional|
|`additionalSearchCriteria`|Object|Any additional key-value pairs for specific search fields.|Optional|

