---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2027667d85136f6c9f58f1e5c6fae9df5b663f1a7d87eedddf342ab44ffabd91
title: ConnectApi.UpdateServiceAppointmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-update-service-appointment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-update-service-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a139ecd0668b42873fb7cb5d5ae0a0e139b3b86acc69477f9f16bf5a07bd831b
products:
  - Salesforce Platform
---

# ConnectApi.UpdateServiceAppointmentInput

Contains information to update a service appointment.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`serviceAppointmentId`|String|The ID of the service appointment to be modified.|Required|53.0|
|`assignedResources`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.AssignedResourcesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-assigned-resource.md)>|Represents the service resources who are assigned to a service appointment. <br/>When updating an appointment, pass the complete list of required resources. If you don’t pass a resource who is already assigned to the appointment, the API deletes that assigned resource. For example, suppose that an existing service appointment has assigned resources: A and B and you pass B and C in assigned resources in the PATCH request. The API checks the resource availability of B and C for existing work type and service territory, and if both are available, the service appointment gets updated with:<br/><ul><li>Resource A—Deleted</li><li>ResourceB—Updated</li><li>ResourceC—Created</li></ul><br/>However, if you don’t pass any of the assigned resources, the API assumes there’s no change.<br/> When creating an appointment, use `extendedFields` to add values to any of the fields, including custom fields, in `assignedResources` as long as you have edit access to those fields.|Optional|53.0|
|`lead`|[`ConnectApi.LeadInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-lead.md)|Represents a prospect or lead. Required to create a service appointment for unauthenticated guest users.|Required if `serviceAppointment` isn’t provided.|53.0|
|`schedulingPolicyId`|String|The ID of the `AppointmentSchedulingPolicy` object. If no scheduling policy is passed in the request body, the default configurations are used. The only scheduling policy configuration that is used in determining time slots is the enforcement of account visiting hours.|Optional|53.0|
|`serviceAppointment`|[`ConnectApi.ServiceAppointmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-service-appointment.md)|Represents the service appointment details to book an appointment. When updating an appointment, pass only the fields that must be updated. When creating an appointment, use `extendedFields` to add values to any of the fields, including custom fields, in `assignedResources` as long as you have edit access to those fields.|Required if `lead` isn’t provided.|53.0|

