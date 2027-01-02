---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6d73c8db7ce7a214c160933cd37a6fab433ba957227c3a1c7f1d067acb94c06
title: Create Template of Service Appointment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-create-template-appointment-service.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-template-appointment-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e4092386d91b3269d05118a220ab640d99857533cad5241a0084703c9e955d8
products:
  - Health
---

# Create Template of Service Appointment Action

Create a service appointment record of Cancelled status that's used as a template for creating the actual service appointment record while scheduling home visits manually. 

This action is available in API version 66.0 and later for users with the Home Health enabled.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createTemplateOfServiceAppt`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|String|Required. The person account ID of the patient to schedule the visits for.|
|`clinicalServiceRequestId`|String|Required. The ID of the clinical service request record that's associated with the home visits to be scheduled.|
|`firstVisitEndDateTime`|DateTime|The date and time when the first recurring home visit ends.|
|`firstVisitStartDateTime`|DateTime|Required. The scheduled date and time for the start of the first recurring home visit.|
|`flowInterviewId`|String|Required. The ID of the flow interview to set the service appointment template's Comment field to when manually scheduling home visits.|
|`operatingHoursId`|String|The ID of the operating hours record that specifies the time slots to schedule the home visit for.|
|`recurrenceFrequencyType`|Picklist|Required. Specifies the type of recurring home visits. If Weekly is specified, Recurring Days List is required. Valid values are Daily and Weekly.|
|`recurringDaysList`|String|The comma-delimited list of days to schedule recurring home visits for the patient. For example, Monday, Thursday, and Saturday.|
|`schedulingPolicyId`|String|Required. The ID of the home health scheduling policy to be used to identify care resources available for the home visits.|
|`serviceAppointmentAddress`|SObject|Required. The service appointment record that contains the home visit address specified by the user and is used to create the actual service appointment.|
|`serviceTerritoryId`|String|Required. The ID of the service territory record that contains the care resources to be assigned to the visits.|
|`skillsIdsList`|String|The comma-delimited list of record IDs of all skills required for the home visits.|
|`visitsRequired`|Integer|Required. The number of recurring home visits to be scheduled.|
|`workTypeId`|ID|The ID of the work type record that's associated with the clinical service request of the home visit.|

