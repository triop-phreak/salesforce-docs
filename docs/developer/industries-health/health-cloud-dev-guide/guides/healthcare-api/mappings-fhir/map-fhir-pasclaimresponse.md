---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ce93de47f7de99af58f19a73c12eaca1d5586b7b4594ee65f348f132edadeae
title: PASClaimResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-pasclaimresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-pasclaimresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9392173808dc44469b4d8c3090848f30aa25a2fec35cc21c71f1c0f9e306754
products:
  - Health
---

# PASClaimResponse

The PASClaimResponse FHIR resource maps to the CareProcessingError, AuthorNote, TrackedCommunication, andTrackedCommunicationDetailobjects.

## FHIR V4.0 - Utilization Management Data Model Mapping

Here’s how the fields defined by FHIR for [PASClaimResponse](https://build.fhir.org/ig/HL7/davinci-pas/StructureDefinition-profile-claimresponse.html) map to the fields in Salesforce.

|PASCLAIMRESPONSE element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|------------------------|----------------|----|:--------------------:|-----|
|`ProcessNote`|`AuthorNote`|Object|0.M|N/A|
|`processNote.text`|`AuthorNote.NoteText`|Text Area|0.1|N/A|
|`error`|`CareProcessingError`|Object|0.M|N/A|
|`error.code`|`CareProcessingError.ErrorCodeId`|Lookup: Code Set, Code Set Bundle|0.1|N/A|
|`error.followUpAction`|`CareProcessingError.ActionCodeId`|Lookup: Code Set, Code Set Bundle|0.1|N/A|
|`CommunicationRequest`|`TrackedCommunication`|Object|0.M|N/A|
|`CommunicationRequest`|`TrackedCommunicationDetail`|Object|0.M|N/A|

