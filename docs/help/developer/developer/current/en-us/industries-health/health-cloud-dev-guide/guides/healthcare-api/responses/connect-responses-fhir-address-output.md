---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb4bd29f29e52e53a0597a21bd2095d0dc5b40621c9e49aac54f313134506a6
title: FHIR Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-address-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-address-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 489ed44a4da6c53f0e6252fd9b486645002d052b361ea96c7f1f834c66d31de3
products:
  - Life Sciences
---

# FHIR Address

The output representation of the FHIR address values.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`city`|String|The city of the address.|Small, 53.0|53.0|
|`country`|String|The country of the address.|Small, 53.0|53.0|
|`line`|String|The street of the address.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`periodEnd`|String|The date until when the address is active.|Small, 53.0|53.0|
|`periodStart`|String|The date from when the address is active.|Small, 53.0|53.0|
|`postalCode`|String|The postal code for the address.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the address record that’s created in Salesforce.|Small, 53.0|53.0|
|`state`|String|The state or province of the address.|Small, 53.0|53.0|
|`type`|String|The type of the address. For example, physical and postal.|Small, 53.0|53.0|
|`use`|String|The usage type of the address.|Small, 53.0|53.0|

