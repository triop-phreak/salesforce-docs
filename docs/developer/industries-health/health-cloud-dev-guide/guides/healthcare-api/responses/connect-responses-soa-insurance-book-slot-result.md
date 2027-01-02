---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca350a994d3f7da5eeb07b26da088d23705a2ea56f0ecb287c4db11503544cce
title: Scope of Appointment (SOA) Insurance Book Slot Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-soa-insurance-book-slot-result.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-soa-insurance-book-slot-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12bf001045e524b0db0d10418d74fc82c6e209e9647b0a3c5bc829501d30704f
products:
  - Health
---

# Scope of Appointment (SOA) Insurance Book Slot Result

Scope of Appointment (SOA) insurance book slot result.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`assigned​Resource​Id`|String|Assigned ServiceResource identifier|
|`assigned​Resource​Name`|String|Assigned resource display name|
|`booked​End​Time`|String|Confirmed booking end datetime in ISO 8601 format|
|`booked​Start​Time`|String|Confirmed booking start datetime in ISO 8601 format|
|`error​Code`|String|Machine-readable error identifier|
|`error​Message`|String|Human-readable error description|
|`is​Success`|Boolean|Indicates overall booking result|
|`service​Appointment​Id`|String|Created ServiceAppointment identifier|
|`soa​Booking​Id`|String|Persisted Scope of Appointment booking (`SOA_Booking__c`) record identifier|

