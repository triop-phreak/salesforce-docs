---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f55d1acc63ec33b57b9214d597b11eca1c372910de34c448cba103b70e155a55
title: Requesting Practitioner Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-requesting-practitioner-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-requesting-practitioner-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d93bac59e4ad008b6a6300301072c9230d82cf14d01b22280cb6a256ed416ae
products:
  - Life Sciences
---

# Requesting Practitioner Input

Ordering or referring practitioner for the request.

## Root XML tag

`<requestingPractitioner>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`healthCareProviderId`|String|The provider associated with request creation for this prior authorization. This field is a lookup to `HealthcareProviderId`.|Yes|55.0|
|`npi`|String|Requesting Practitioner‘s NPI number.|Yes|46.0|

