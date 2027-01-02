---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a2c4719fefc176e1d257de0e4901ebd9ec71cd44b8a8ce44afa9269bf137304
title: ConnectApi.CreateServiceAppointmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-create-service-appointment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-service-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcf727670e488f6fe2a8c1c18e12ec28049b26134bb9def457b1e69b7131de6f
products:
  - Salesforce Platform
---

# ConnectApi.CreateServiceAppointmentInput

Contains information to create a service appointment.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`assignedResources`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.AssignedResourcesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-assigned-resource.md)>|Represents the service resources to be assigned to a service appointment. When creating an appointment, use `extendedFields` to add values to any of the fields, including custom fields, in `assignedResources` as long as you have edit access to those fields.|Optional|53.0|
|`lead`|[`ConnectApi.LeadInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-lead.md)|Represents a prospect or lead. Required to create a service appointment for unauthenticated guest users.|Required if `serviceAppointment` isn’t provided.|53.0|
|`schedulingPolicyId`|String|The ID of the `AppointmentSchedulingPolicy` object. If no scheduling policy is passed in the request body, the default configurations are used. The only scheduling policy configuration that is used in determining time slots is the enforcement of account visiting hours.|Optional|53.0|
|`serviceAppointment`|[`ConnectApi.ServiceAppointmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-service-appointment.md)|Represents the service appointment details to book an appointment. When creating an appointment, use `extendedFields` to add values to any of the fields, including custom fields, in `assignedResources` as long as you have edit access to those fields.|Required if `lead` isn’t provided.|53.0|

