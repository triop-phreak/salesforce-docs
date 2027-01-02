---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7b5c2aa3180e7a59fb1d9165dc5db51c501d6fcf41a4e99448137fe52b382fc
title: Address Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-address-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-address-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e295a890abb158ecfcf47b2f8a3d2d13ff6cdce800be464618f3ff4b99728a9d
products:
  - Industry Solutions
---

# Address Result

Output representation of the address result.

| Property Name | Type   | Description                                                                       | Filter Group and Version | Available Version |
| ------------- | ------ | --------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `city`        | String | City detail for the address.                                                      | Small, 61.0              | 61.0              |
| `country`     | String | Country detail for the address.                                                   | Small, 61.0              | 61.0              |
| `countryCode` | String | Country code for the address.                                                     | Small, 61.0              | 61.0              |
| `latitude`    | Double | Used with `longitude` property to specify the precise geolocation of the address. | Small, 61.0              | 61.0              |
| `longitude`   | Double | Used with `latitude` property to specify the precise geolocation of the address.  | Small, 61.0              | 61.0              |
| `postalCode`  | String | Postal code for the address.                                                      | Small, 61.0              | 61.0              |
| `state`       | String | State detail for the address.                                                     | Small, 61.0              | 61.0              |
| `stateCode`   | String | State code for the address.                                                       | Small, 61.0              | 61.0              |
| `street`      | String | Street detail for the address.                                                    | Small, 61.0              | 61.0              |
