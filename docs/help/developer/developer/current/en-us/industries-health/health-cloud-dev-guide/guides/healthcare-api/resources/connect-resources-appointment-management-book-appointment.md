---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f546a05f443fc655a33fbf57e205dadd39b1affe775a7d198a1ce2a6bb7447d
title: Book Appointment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-appointment-management-book-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-appointment-management-book-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71d3138f4e6ad90372a40d65073b2532c18aa7e4c6c4dc2f2ae832c08d6cee5c
products:
  - Health
---

# Book Appointment (POST)

Create or book a health appointment.

## Resource


```nolang
/connect/health/appointment-management/appointment
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/appointment-management/appointment
```

## HTTP Methods

POST

## Request Body for POST LS


```json
{
  "startDate": "2013-12-10T09:00:00Z",
  "endDate": "2013-12-10T11:00:00Z",
  "workTypeId": "<workTypeId>",
  "channelId": "<channelId>",
  "comment": "Further expand on the results of the MRI and determine the next actions that may be appropriate.",
    "participants": [
    {
      "reference": "Patient/<patientId>"
    },
    {
      "reference": "Facility/<facilityId>"
    },
    {
      "reference": "Practitioner/<healthcarePractitionerId>",
      "isReferenceRequired": true
    }
  ]
}                        
```

## Request Body for POST (EHR - External System, Like Cerner, Epic and Others)


```json
{
  "startDate": "2013-12-10T09:00:00Z",
  "endDate": "2013-12-10T11:00:00Z",
  "workTypeId": "<workTypeId>",
  "channelId": "<channelId>",
  "sourceSystem": "cerner",
  "comment": "Further expand on the results of the MRI and determine the next actions that may be appropriate.",
  "appointmentTypes": [
	"FOLLOWUP"
  ],
  "serviceCategories": [
    "serviceCategoryCode1",
    "serviceCategoryCode2"
  ],
  "serviceTypes": [
    "serviceTypeCode1",
    "serviceTypeCode2"
  ],
  "specialties": [
    "specialityCode"
  ],
  "slots": [
    {
      "id": "24477854-21304876-62852027-2",
      "reference": "<healthcarePractitionerId>" - matches with the reference of practitioner within participants
    }
  ],
  "participants": [
    {
      "reference": "Patient/<patientId>"
    },
    {
      "reference": "Facility/<facilityId>"
    },
    {
      "reference": "Practitioner/<healthcarePractitionerId>",
      "isReferenceRequired": true
    }
  ]
}                         
```

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`appointment​Types`|Array|Type of the appointment.|Required, if none of the following are provided: <ul><li>`workTypeId`</li><li>`serviceTypes`</li><li>`serviceCategories`</li></ul>|65.0|
|`channel​Id`|String|Engagement channel associated with the work type.|Required|65.0|
|`comment​`|String|Additional text to aid in facilitating the appointment.|Optional|65.0|
|`endDate`|String|End date and time for the slots range.|Required|65.0|
|`participants`|Array|List of participants involved in the appointment. Patient and Facility are required. For single resource appointment, include either a `Device` (asset) or `Provider` or both for multi-resource appointment.|Required|65.0|
|`service​Categories`|Array|List of broad categorizations of the service. An array of strings.|Required, if none of the following are provided: <ul><li>`workTypeId`</li><li>`serviceTypes`</li><li>`appointmentType`</li></ul>|65.0|
|`service​Types`|Array|List of specific services to be performed. An array of strings.|Required, if none of the following are provided: <ul><li>`workTypeId`</li><li>`appointmentType`</li><li>`serviceCategories`</li></ul>|65.0|
|`slots`|Array|List of references to the slots the appointment is filling.|Required, if the appointment is for an external resource.|65.0|
|`source​System`|String|Source system associated with the appointment type, service type or service category.|Required, if `workTypeId` is not provided but either `appointmentType`, `serviceTypes`, or `serviceCategories` is.|65.0|
|`specialties`|Array|List of the specialties of a practitioner required for the service.|Optional|65.0|
|`start​Date`|String|Start date and time for the slots range.|Required|65.0|
|`timeZone`|String|Timezone in which the appointment is updated.|Optional|65.0|
|`workType​Id`|String|Work type associated with the resource.|Required|65.0|

## Response Body for POST

[Book Appointment Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-appointment-management.md)

