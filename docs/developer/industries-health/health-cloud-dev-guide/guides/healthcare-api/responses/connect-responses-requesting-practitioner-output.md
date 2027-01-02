---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fca6b4f7a63d2d5a4bdc5ef35869ba6aee3ea3d615f65e89e5297b0d4ea3e9d
title: Requesting Practitioner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-requesting-practitioner-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-requesting-practitioner-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5c51a796a09dbd0b4bec9d0eaaec16e1494026a40c8079e43a4ef861c4163fa
products:
  - Life Sciences
---

# Requesting Practitioner

Ordering or referring practitioner for the request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`healthCareProviderId`|String|The provider associated with request creation for this prior authorization. This field is a lookup to `HealthcareProviderId`.|Big, 55.0|55.0|
|`requestingPractitionerNpi`|String|Requesting Practitioner NPI number.|Big, 46.0|46.0|

