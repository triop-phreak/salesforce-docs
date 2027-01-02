---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbb3fc3e4c86d7ef68d0fc4a756721e837fe70ea1a2416106100aa40d758eb54
title: Care Authorization Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-care-authorization-request-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-authorization-request-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9ee9957804278f48372b69994558b008455f3ca4c261a0fc88dd51e47683e66
products:
  - Life Sciences
---

# Care Authorization Request

Output of create or update request for care services review.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`careDiagnoses`|[Care Diagnoses](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-diagnosis-output.md)[]|A list of associated diagnoses including code type, name, and description. One or more care diagnoses can be associated with a care request.|Big, 46.0|46.0|
|`careRequest`|[Care Request](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-request-output.md)|The general details of a care-related request including member information, admission date, decision reason, and so on. A single request can contain multiple diagnoses, services, or drugs. Care requests include prior authorizations for drugs and services, admission notifications, concurrent review of admissions, appeals, complaints, and grievances.|Big, 46.0|46.0|
|`careRequestCase`|[Care Request Case](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-authorization-case-output.md)|Case related to the care request.|Big, 46.0|46.0|
|`careRequestDrugs`|[Care Request Drug](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-request-drug-output.md)[]|A list of requested drugs including name, strength, frequency, and instructions for administration. One or more drug requests can be associated with a care request.|Big, 46.0|46.0|
|`careRequestItems`|[Care Request Item](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-request-item-output.md)[]|A list of care request items containing name, modifiers, and the effective date. One or more care service requests can be associated with a care request.|Big, 46.0|46.0|
|`patient`|[Patient](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-authorization-patient-output.md)|The patient for whom the request is raised.|Big, 46.0|46.0|
|`subscriber`|[Subscriber](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-subscriber-output.md)|The primary member on the plan.|Big, 46.0|46.0|
|`tracked​Communications`|[Tracked Communication​ Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-tracked-communication-output.md)[]|A list of tracked communications for a care request.|Big, 57.0|57.0|
|`transportLocations`|[Transport Locations](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-transport-location-output.md)[]|Transport location output.|Big, 46.0|46.0|

