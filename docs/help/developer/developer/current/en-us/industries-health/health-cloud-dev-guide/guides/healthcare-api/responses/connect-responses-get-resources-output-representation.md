---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 468ee242255769e6872694f16a4a702cfecfee9e3cff0bb4936e0c8a674b54fc
title: Get Resources Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-get-resources-output-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-get-resources-output-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f3d39bfc2ec828b165e4a6f46cc7442953458e5bc986da151ae572272e3644b
products:
  - Health
---

# Get Resources Output

The response body containing the results of the resource search.

## JSON Example


```nolang
{
  "matchingProviders": [
    {
      "acceptedInsurancePlans": [
        "Any Plan"
      ],
      "acceptingNewPatients": true,
      "additionalDetails": {},
      "certifications": [],
      "educationLevel": "high",
      "facilityAddress": {
        "addressText": "address",
        "city": "<city acronym>",
        "state": "<state acronym>",
        "postalCode": "123456",
        "country": "<country acronym>",
        "latitude": 22.2222,
        "longitude": -33.3333
      },
      "facilityName": "Any Hospital",
      "facilityPhone": "111-111-1111",
      "gender": "male",
      "languagesSpoken": [],
      "licenseCountries": [],
      "licenseRegions": [],
      "licenseStates": [],
      "licenseStatuses": [],
      "licenses": [],
      "nationalProviderIdentifier": "0123456789",
      "photoUrl": "/services/images/photo/001SB00000sb6aid",
      "providerId": "<provider_Id>",
      "providerName": "Dr. John Dae",
      "providerType": "Medical Doctor",
      "sourceSystem": "cerner",
      "specialties": [],
      "subSpecialties": []
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`providerSearchResults`|[Provider Search Result](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-provider-search-result-representation.md)|A list of healthcare providers or practitioners who match the search criteria.|Required|
|`assetSearchResults`|[Asset Search Result](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-asset-search-result-representation.md)|A list of available assets or resources (e.g., medical equipment, examination rooms) that match the search criteria.|Required|
|`errors`|Array of Objects|An array of errors that were found, if any.|Optional|

