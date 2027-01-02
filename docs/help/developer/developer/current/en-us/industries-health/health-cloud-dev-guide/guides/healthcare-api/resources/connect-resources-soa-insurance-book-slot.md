---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a76491cb855eaa84b7a7d19fb6229641c955806423365d4b3f2f9594a56fef33
title: Scope of Appointment (SOA) Insurance Book Slot (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-soa-insurance-book-slot.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-soa-insurance-book-slot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7af079550444738518eb90deae2dc515f0c6aaa42a49262ece7eb2409421727d
products:
  - Health
---

# Scope of Appointment (SOA) Insurance Book Slot (POST)

Book a follow-up appointment slot for a Scope of Appointment (SOA) insurance consultation with 48-hour compliance and agent prioritization.

## Resource


```nolang
/connect/health/soa-insurance/book-slot
```

## Available Version

67.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "accountId": "001xx000003DGb2AAG",
  "engagementChannelTypeId": "0Hxxx0000000001",
  "schedulingPolicyId": "0Hlxx0000000001",
  "slotRangeEnd": "2026-09-01T12:00:00.000Z",
  "slotRangeStart": "2026-09-01T10:00:00.000Z",
  "soaId": "a0Xxx0000000001",
  "territoryId": "0Hpxx0000000001",
  "workTypeId": "08qxx0000000001"
}
```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`account​Id`|String|Elderly customer Account identifier.|
|`engagement​Channel​Type​Id`|List\<String>|Appointment channel identifier (Phone, Video, etc.). Required only when AFA and Service Territory Member Shifts are enabled.|
|`scheduling​Policy​Id`|String|Lightning Scheduler Scheduling Policy identifier.|
|`slot​Range​End`|String|Preferred booking window end time in ISO 8601 format. Must be later than slotRangeStart.|
|`slot​Range​Start`|String|Preferred booking window start time in ISO 8601 format. Must be at least 48 hours in the future.|
|`soa​Id`|String|Salesforce Scope of Appointment (SOA) record identifier.|
|`territory​Id`|List\<String>|Service Territory identifier.|
|`work​Type​Id`|String|Salesforce Scheduler WorkType identifier.|

## Response Body for POST

[Scope of Appointment (SOA) Insurance Book Slot Result](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-soa-insurance-book-slot-result.md)

