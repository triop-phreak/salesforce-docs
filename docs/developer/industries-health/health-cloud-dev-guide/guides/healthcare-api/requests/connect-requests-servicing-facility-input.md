---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 120f137d179625789deec3cf31b0c730f2de55dd459eee97075da781262cc2dd
title: Servicing Facility Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-servicing-facility-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-servicing-facility-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42099a6f26d2c701bc64d8a24052b332cb0cd885df4ac396e0be84e51dc1c127
products:
  - Life Sciences
---

# Servicing Facility Input

Facility where the service is being provided.

## Root XML tag

`<servicingFacility>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`npi`|String|Servicing facility’s NPI number.|Yes|46.0|
|`servicingFacilityId`|String|ID of the facility where the patient is receiving the service for this care request.|Yes|55.0|

