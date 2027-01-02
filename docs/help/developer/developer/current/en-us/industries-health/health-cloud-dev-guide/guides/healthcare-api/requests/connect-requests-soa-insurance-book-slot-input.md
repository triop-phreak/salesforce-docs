---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fd1950dc241d5e1c8941e5e2bfd27855742d8058f6f2381d1ef7c3f4fdd0edc
title: Scope of Appointment (SOA) Insurance Book Slot Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-soa-insurance-book-slot-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-soa-insurance-book-slot-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 353101fa5bb3c182e9fe0ee6de63f6c78f4fc71f0425370dbbb71020e3c22900
products:
  - Health
---

# Scope of Appointment (SOA) Insurance Book Slot Input

Scope of Appointment (SOA) insurance book slot input.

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

