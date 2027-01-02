---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f5f6f87213a44c98a264624941ce9b43bfbc42701bba7f541dcef895ee2fce2
title: CommunicationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-communicationrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-communicationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ca6f67bfc953c3e5275fe801398b85abac9b58ed45b37d28cb3b50969efd14
products:
  - Life Sciences
---

# CommunicationRequest

The CommunicationRequest FHIR resource maps to the TrackedCommunication and TrackedCommunicationDetail objects in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [CommunicationRequest](https://build.fhir.org/communicationrequest-definitions.html) map to the fields in Salesforce.

|communicationrequest Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-----------------------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0.M|The identifier information for a communication request is represented as `Identifier` records that reference the TrackedCommunication record using their `Identifier​.Parent​RecordId` field.|
|`basedOn`|N/A|N/A|N/A|Not supported|
|`status`|`TrackedCommunication.Status`|Picklist|1.1|While FHIR defines `CommunicationRequest.status` as a code set, the Salesforce implementation of `TrackedCommunication.Status` is a picklist.|
|`statusReason`|`TrackedCommunication.StatusReason`|Picklist|0.1|While FHIR defines `CommunicationRequest​.statusReason` as a code set bundle, the Salesforce implementation of `TrackedCommunication.StatusReason` is a picklist.|
|`groupIdentifier`|N/A|N/A|N/A|Not supported|
|`intent`|N/A|N/A|N/A|Not supported|
|`priority`|`TrackedCommunication.Priority`|Picklist|0.1|While FHIR defines `CommunicationRequest​.priority` as a code set, the Salesforce implementation of `TrackedCommunication.Priority` is a picklist.|
|`subject`|`TrackedCommunication​.Subject`|Look​up: Account, Contact, User|0.1|N/A|
|`occurrence`|`TrackedCommunication.​OccurrenceStartDateTime`|Date/Time|0.1|Since Salesforce doesn’t natively support the period data type, `CommunicationRequest.​occurrence` is flattened into a set of occurrence start date time and occurrence end date time fields.|
|`occurrence`|`TrackedCommunication.​OccurrenceEndDateTime`|Date​/Time|0.1|Since Salesforce doesn’t natively support the period data type, `CommunicationRequest.​occurrence` is flattened into a set of occurrence start date time and occurrence end date time fields.|
|`authoredOn`|`TrackedCommunication​.CreatedDate`|Date/Time|0.1|N/A|
|`doNotPerform`|N/A|N/A|N/A|Not supported|
|`encounter`|N/A|N/A|N/A|Not supported|
|`requester`|`TrackedCommunication​.RequesterReferenceId`|Lookup: Account, Contact, User|0.1|N/A|
|`informationProvider`|`TrackedCommunication​.CommunicatorReferenceId`|Lookup: Account, Contact, User|0.M|N/A|
|`replaces`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select Replaced Item as the picklist value in DetailType.|
|`category`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select Category as the picklist value in DetailType.|
|`medium`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select Medium as the picklist value in DetailType.|
|`about`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select About as the picklist value in DetailType.|
|`recipient`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select Recipient as the picklist value in DetailType.|
|`reason`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select Reason Code as the picklist value in DetailType.|
|`note`|`TrackedCommunication​Detail.DetailType`|Picklist|0.M|Select Note as the picklist value in DetailType.|
|`payload.content`|`TrackedCommunication​Detail.DetailType`|Picklist|1.1|Select Payload as the picklist value in DetailType.|

