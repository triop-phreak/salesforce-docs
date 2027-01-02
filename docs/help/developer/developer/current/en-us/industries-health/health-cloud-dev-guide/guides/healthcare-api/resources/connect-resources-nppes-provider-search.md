---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22e93c4af96660671c1c201accc8193dcda177cd15e0e025eb8612bbd1ae4fdd
title: NPPES Provider Search (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-nppes-provider-search.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-nppes-provider-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8508488128699295747c7abbb9868c96795aa6941f29b624b55df8313ed30c77
products:
  - Health
---

# NPPES Provider Search (GET)

Searches the public NPPES NPI Registry by NPI or by provider attributes. Pass `npi` to return one provider, or pass any combination of name, organization, provider type, specialty, or location to return a page of matching providers.

At least one identifying criterion is required: `npi`, `firstName`, `lastName`, `organizationName`, `taxonomyDescription`, `city`, `postalCode`, or a non-US `countryCode`. `enumerationType`, `state`, `addressPurpose`, and `countryCode` set to US cannot be used alone. A search with no match returns an empty `providers` list.

The org must have Health Cloud. No separate user permission is required.

## Resource


```nolang
/connect/health/provider-network-management/nppes-providers
```

## Available Version

69.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required|
|--------------|----|-----------|--------|
|`npi`|String|The 10-digit National Provider Identifier to look up. The value must pass the NPI check digit.|Optional|
|`enumerationType`|String|The provider type. Values are `NPI-1` for an individual and `NPI-2` for an organization. This parameter cannot be the only criterion.|Optional|
|`firstName`|String|The individual provider's first name.|Optional|
|`useFirstNameAlias`|Boolean|Indicates whether to also match similar first names, such as Bob for Robert (`true`) or not (`false`). The default is `true`.|Optional|
|`namePurpose`|String|Whose name the name criteria match. Values are `Provider` and `AO`. The default is `Provider`.|Optional|
|`lastName`|String|The individual provider's last name. Matches names that start with the value.|Optional|
|`organizationName`|String|The organization name for NPI-2 providers. Matches names that start with the value.|Optional|
|`taxonomyDescription`|String|The provider's specialty, matched against the NPPES taxonomy description. For example, Cardiovascular Disease.|Optional|
|`city`|String|The city of the provider's address. Matches names that start with the value.|Optional|
|`state`|String|The two-letter state code of the provider's address. This parameter cannot be the only criterion.|Optional|
|`postalCode`|String|The postal code of the provider's address. Use a 5-digit ZIP or a prefix. NPPES rejects a ZIP+4 value.|Optional|
|`countryCode`|String|The two-letter country code of the provider's address. A country code is a valid criterion on its own only when it is not US.|Optional|
|`addressPurpose`|String|The address the location criteria apply to. Values are `LOCATION`, `MAILING`, `PRIMARY`, and `SECONDARY`. By default, NPPES matches either the location or the mailing address. This parameter cannot be the only criterion.|Optional|
|`limit`|Integer|The maximum number of records to return. Values are 1 to 200. The default is 50.|Optional|
|`skip`|Integer|The number of records to skip, for paging. Values are 0 to 1000. The default is 0.|Optional|

## Response Body for GET

[NPPES Provider Search](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-nppes-provider-search-output.md)
