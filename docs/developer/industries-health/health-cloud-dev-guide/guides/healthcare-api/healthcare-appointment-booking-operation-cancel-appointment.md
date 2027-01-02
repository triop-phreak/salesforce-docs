---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e36987ef8dcd1a5bfb758fe09a1d7597726a8a591d94d523ce958a57ba38d88
title: Cancel Appointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/healthcare-appointment-booking-operation-cancel-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operation-cancel-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c554bdded690ea0424b27e698946b220b129a858ed4498da051c0119c2fe49b5
products:
  - Health
---

# Cancel Appointment

- **Type**: Controller
- **Verb**: POST
- **Default URL Path** for Single-Source System: `<base-url>/Appointment/{sourceAppointmentId}`
- **Default URL Path** for Multi-Source System:\* `<base-url>/Appointment/{sourceSystem}/{sourceAppointmentId}`

Where:

- `sourceSystem` identifies the source system.
- `sourceAppointmentId` is the ID of an appointment in the source system.

Your Base URL is configured in Setup > Appointment Scheduling.

All communications with the external system use the FHIR R4 standard.

## Request Body



```javascript
{
         "resourceType": "Appointment",
         "id": "1839594",
         "status": "cancelled",
         "cancelationReason" : {
         "coding" : [
         {
         "system" : "http://terminology.hl7.org/CodeSystem/appointment-cancellation-reason",
         "code" : "pat-mv"
         }
         ]
         }
         }
```

## Response Codes

- 200: Success
- 401: Unauthorized
- 404: Appointment not found
- 5xx: Server error

To map slots, `resourceType`, `id`, `identifier`, `serviceType`, `appointmentType`, `slot`, `participant`, `actor`, and `status` are required in the FHIR response.



```javascript
{
    "resourceType" : "Appointment",
    "id" : "<string>"
    "identifier" : [{ Identifier }], //Source system identifier mandatory in the response if there are multiple source systems
    "cancelationReason" : { CodeableConcept },
    "serviceCategory" : [{ CodeableConcept }],
    "serviceType" : [{ CodeableConcept }],
    "specialty" : [{ CodeableConcept }],
    "appointmentType" : { CodeableConcept },
    "reasonCode" : [{ CodeableConcept }],
    "reasonReference" : [{ Reference(Condition|Procedure|Observation|ImmunizationRecommendation) }],
    "priority" : "<unsignedInt>",
    "description" : "<string>",
    "supportingInformation" : [{ Reference(Any) }],
    "start" : "<instant>",// start of the appointment - ISO 8601 format
    "end" : "<instant>",// end of the appointment - ISO 8601 format
    "minutesDuration" : "<positiveInt>",
    "slot" : [{ Reference(Slot) }],
    "created" : "<dateTime>",
    "comment" : "<string>",
    "patientInstruction" : "<string>",
    "basedOn" : [{ Reference(ServiceRequest) }],
    "participant" : [{"type" : [{ CodeableConcept }],//Patient EHR id
    "actor" : { Reference(Patient|Practitioner|PractitionerRole|RelatedPerson | Device|HealthcareService|Location) }, //Practitioner EHR id
    "required" : "<code>",
    "status" : "<code>", // Mandatory in the response
    "period" : { Period }}],
    "requestedPeriod" : [{ Period }
    ]
}

```

**note:** "Cancelation" is spelled with one L, per the FHIR R4 specification.

The valid values for `status` are:

- `proposed`
- `pending`
- `booked`
- `arrived`
- `fulfilled`
- `cancelled`
- `noshow`
- `entered-in-error`
- `checked-in`
- `waitlist`

If the request cannot be processed for any reason (e.g. it’s unsupported, there’s a timeout, etc.) `status` is returned as `proposed`.

**See Also**

- [FHIR Resource: Appointment](https://www.hl7.org/fhir/Appointment.html)
