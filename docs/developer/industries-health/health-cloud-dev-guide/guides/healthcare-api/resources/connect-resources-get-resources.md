---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c96bd5c35884ee12da9e67e2ce5907c8ee38be8c60540c297de529f7e1d306d
title: Get Resources (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-get-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-get-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e22f9d6ae050082a951cb19a232776fa43954f916536c3615c9f833d5c0a1922
products:
  - Health
---

# Get Resources (POST)

Search for healthcare care providers or assets using the backend search engine and data.

## Resource


```nolang
/connect/health/appointment-management/resources

```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST


```nolang
{
"resourceType": "Provider",
"providerSearchCriteria": {
"providerName": "John Dae",
"specialties": [
“Cardiology”],
“planType”:[“HMO”]
},
"commonSearchCriteria": {
"facilityName": "Any Clinic",
"radius": 5,
"distanceUnit": "miles"
},
"offset": 0,
"searchLimit": 10
}

```

**Properties**

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`resourceType`|String|Type of resource to search for. Possible values are:<ul><li>`Provider`</li><li>`Asset`.</li></ul>|Required|
|`providerSearchCriteria`|[Provider Search Criteria Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/requests/connect-requests-provider-search-criteria-input-representation.md)|Criteria used specifically for searching for healthcare providers.|Optional|
|`assetSearchCriteria`|[Asset Search Criteria Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/requests/connect-requests-asset-search-criteria-input-representation.md)|Criteria used specifically for searching for assets.|Optional|
|`commonSearchCriteria`|[Common Search Criteria Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/requests/connect-requests-common-search-criteria-input-representation.md)|Search filters that apply to both provider and asset searches.|Optional|
|`orderBy`|String|Field by which the search results should be sorted. Possible values are: <ul><li>`name`</li><li>`distance`or a valid CPSF field.</li></ul>|Optional|
|`ascending`|Boolean|Indicates if the sort order is ascending (`true`) or descending (`false`).|Optional|
|`offset`|Integer|Starting point for retrieving a subset of search results. Minimum value is 0.|Optional|
|`searchLimit`|Integer|Maximum number of search results to return. Minimum value is 1, maximum is 1000.|Optional|

## Response Body for POST

[Get Resources Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-get-resources-output-representation.md)

