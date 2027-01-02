---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96eec04741e7faa822e324391ce8ef8f098f639149b6102ece09980e36a49cc0
title: Common Search Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-common-search-criteria-input-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-common-search-criteria-input-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83547bc86e899dd38a3130d3f8a961d46385fe2deffc9990ac6aeddd11a77559
products:
  - Health
---

# Common Search Criteria Input

Search filters that apply to both provider and asset searches.

## JSON Example


```nolang
{
  "commonSearchCriteria": {
    "facilityName": "City General Hospital",
    "facilityAddress": {
      "text": "123 Main St, Anytown, CA 90210, USA",
      "line": [
        "123 Main St",
        "Suite 100"
      ],
      "city": "Anytown",
      "district": "Any County",
      "state": "CA",
      "postalCode": "90210",
      "country": "USA",
      "latitude": 34.0522,
      "longitude": -118.2437
    },
    "radius": 25,
    "distanceUnit": "kilometers"
  }
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`facilityName`|String|The name of the facility.|Optional|
|`facilityAddress`|Object|Detailed address information for the facility. See [Address Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-address-input-representation.md).|Optional|
|`radius`|Integer|The search radius around the specified longitude and latitude. Minimum value is 0, maximum is 100.|Optional|
|`distanceUnit`|String|The unit of measurement for the search radius. Valid values are `miles` or `kilometers`.|Optional|

