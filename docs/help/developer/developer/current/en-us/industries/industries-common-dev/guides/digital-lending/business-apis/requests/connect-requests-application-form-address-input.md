---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09d65f22388c3fb38ff04203fbb756f7b2d02a3e3324868301ed5775e7ab1fd9
title: Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-application-form-address-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-address-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87a3de79c80033cdb1c0805f530e293235f86785861d591077214a4e66d0ba6d
products:
  - Industry Solutions
---

# Address Input

Input representation of an account address.

## Properties

| Name          | Type   | Description                    | Required or Optional | Available Version |
| ------------- | ------ | ------------------------------ | -------------------- | ----------------- |
| `city`        | String | City of the account.           | Optional             | 61.0              |
| `country`     | String | Country of the account.        | Optional             | 61.0              |
| `countryCode` | String | Country code of the account.   | Optional             | 61.0              |
| `latitude`    | Double | Latitude of the account.       | Optional             | 61.0              |
| `longitude`   | Double | Longitude of the account.      | Optional             | 61.0              |
| `postalCode`  | String | Postal code of the account.    | Optional             | 61.0              |
| `state`       | String | State of the account.          | Optional             | 61.0              |
| `stateCode`   | String | State code of the account.     | Optional             | 61.0              |
| `street`      | String | Street address of the account. | Optional             | 61.0              |
