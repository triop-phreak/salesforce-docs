---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47b814f320eadd287c08aea1ceb1b8856bcda8871c29f1a3694db90b3271aaf7
title: ServiceAppointmentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-serviceappointmentstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointmentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbe3ee2c589f848e6e7a8ca157ae44b7f336e5f47c9bc8b37a25af211394d893
products:
  - Salesforce Platform
---
# ServiceAppointmentStatus

Represents a possible status of a service appointment in field service.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The API name of the status value.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the status value is the default status on service appointments. Only one status value can be the default.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the picklist value that appears in the UI.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value’s position in the drop-down list of values in the UI.

### StatusCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status category that the value corresponds to. The Status Category field has seven values which are identical to the default Status values.

## Usage

The Status field on service appointments comes with the following values:

- None—Default value.
- Scheduled—Appointment has been assigned to a service resource.
- Dispatched—Assigned service resource has been notified about their assignment.
- In Progress—Work has begun.
- Completed—Work is complete.
- Cannot Complete—Work could not be completed.
- Canceled—Work is canceled, typically before any work began
- CheckedIn—The customer has arrived for their scheduled appointment.

**important:** While you can set the status to null via the API, setting the status to null returns an error. To prevent errors, use one of the documented picklist values.

The ServiceAppointmentStatus object corresponds to the Status field. Adding a value to the Status field—for example, Waiting—creates a service appointment status record, and vice versa.

**note:** Service appointments also come with a StatusCategory field whose values are identical to the default Status values. If you create custom Status values, you must indicate which category it belongs to. For example, if you create a `Customer Absent` value, you may decide that it belongs in the `Cannot Complete` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

