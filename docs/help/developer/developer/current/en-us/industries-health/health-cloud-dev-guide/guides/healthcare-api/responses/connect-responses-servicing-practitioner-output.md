---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50c7423149b38b25285109015115ca67c9d4c337d2d5da59b093a124733fe5a9
title: Servicing Practitioner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-servicing-practitioner-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-servicing-practitioner-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bbae63cde0e705624f2e0a2e4627d30f83a3e19aa61050522cbfbedd9a1bb11
products:
  - Life Sciences
---

# Servicing Practitioner

Practitioner administering the service.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`healthCareProviderId`|String|ID of the provider associated with providing the service for this care request. This field is a lookup to `HealthcareProviderId`.|Big, 55.0|55.0|
|`servicingPractitionerNpi`|String|Servicing Practitioner NPI number.|Big, 46.0|46.0|

