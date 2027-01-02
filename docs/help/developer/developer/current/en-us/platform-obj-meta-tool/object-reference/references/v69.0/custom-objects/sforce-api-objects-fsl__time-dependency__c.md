---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1ca948bc5911614b348a85e325506c5c7ec5e536ee59942817c951318328067
title: FSL__Time_Dependency__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/custom-objects/sforce-api-objects-fsl__time-dependency__c.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-objects-fsl__time-dependency__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99d2b2f1c8901fb722d5cb919d04f62aead8cd17067bafb03bcac4c718b6b0fb
products:
  - Salesforce Platform
---

# FSL\_\_Time_Dependency\_\_c

Represents a dependency between two service appointments. This object is used to define scheduling relationships between two appointments. It allows you to determine the order and timing in which dependent appointments should be scheduled.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in orgs that have the Field Service managed package installed. Records of this object are subject to standard sharing and security settings.

## Fields

### FSL\_\_Dependency\_\_c

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of the dependency. Possible values are:

  - `Immediately Follow`
  - `Same Start`
  - `Start After Finish`
  - `Start After Finish And Same Day`

- **Default value**: `Same Start`

### FSL\_\_Root_Service_Appointment\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service appointment that’s the root appointment of the entire dependency chain. The root appointment is the same service appointment for all the dependencies in the chain. This field is automatically populated by the system when creating a dependency. When creating a dependency via API, the API user must have permissions for this field. We recommend leaving this field empty when a dependency is created and avoiding any custom modifications. This field is a relationship field.
- **Relationship Name**: FSL\_\_Root_Service_Appointment\_\_r
- **Relationship Type**: Lookup
- **Refers To**: ServiceAppointment

### FSL\_\_Same_Resource\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: An indication of whether the two service appointments that share a dependency should be assigned to the same service resource.
- **Default value**: `false`

### FSL\_\_Service_Appointment_1\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The first service appointment on which the second service appointment is dependent. This field is a relationship field.
- **Relationship Name**: FSL\_\_Service_Appointment_1\_\_r
- **Relationship Type**: Master-detail
- **Refers To**: ServiceAppointment (the master object)

### FSL\_\_Service_Appointment_2\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The second service appointment that’s dependent on the first service appointment. This field is a relationship field.
- **Relationship Name**: FSL\_\_Service_Appointment_2\_\_r
- **Relationship Type**: Lookup
- **Refers To**: ServiceAppointment

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated unique identifier for the appointment dependency record.
