---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e1d8c766a709a58df3d86c9d2d3c516597a924d67838648e4c2e1b17c487cbe
title: Servicing Practitioner Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-servicing-practitioner-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-servicing-practitioner-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57048811fa241b66c3bb1f92ad52052d1f8bbaee82e4a5becbcb9622c39213cc
products:
  - Life Sciences
---

# Servicing Practitioner Input

Practitioner administering the service.

## Root XML tag

`<servicingPractitioner>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`healthCareProviderId`|String|The provider associated with providing the service for this care request. This field is a lookup to `HealthcareProviderId`.|Yes|55.0|
|`npi`|String|Servicing practitioner’s NPI number.|Yes|46.0|

