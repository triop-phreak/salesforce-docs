---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f47d0e23ccc51b8ac9d73837c5317f69286ec30674b9e7f592189f8a70b0014
title: Get Slot Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/healthcare-appointment-booking-operation-get-slot-status.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operation-get-slot-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 067942d02937f448f15d88239bbf1451d9c8d4809cbd81f63f1678fd0b69f2d8
products:
  - Health
---

# Get Slot Status

- **Type**: Resource
- **Verb**: GET
- **Default URL Path** for Single-Source System: `<base-url>/Slot/{sourceSlotId}`
- **Default URL Path** for Multi-Source System: `<base-url>/Slot/{sourceSystem}/{sourceSlotId}`

Where:

- `sourceSystem` identifies the source system.
- `sourceSlotId` is the ID of a time slot in the SourceSystem returned from the Find Available Slots operation.

Your Base URL is configured in Setup > Appointment Scheduling.

All communications with the external system use the FHIR R4 standard.

## Response Codes

- 200: Success
- 401: Unauthorized
- 404: Slot not found
- 5xx: Server error

## Response Body

To map slots, `resourceType`, `id`, `status`, `start`, and `end` are required in the FHIR response.



```javascript
{
        "resourceType" : "Slot",
        "id" : "<string>"
        "identifier" : [{ Identifier }],
        "serviceCategory" : [{ CodeableConcept }],
        "serviceType" : [{ CodeableConcept }],
        "specialty" : [{ CodeableConcept }],
        "appointmentType" : { CodeableConcept },
        "schedule" : { Reference(Schedule) },//As we are passing _include=Slot:schedule in query, it should include the "Schedule" resource as one of the item in "entry" field.
        "status" : "<code>",
        "start" : "<instant>",
        "end" : "<instant>",
        "overbooked" : <boolean>,
        "comment" : "<string>"
 }

```

The valid values for `slotStatus` are:

- `busy`
- `free`
- `busy-unavailable`
- `busy-tentative`
- `entered-in-error`

**See Also**

- [FHIR Resource: Slot](https://www.hl7.org/fhir/slot.html)
