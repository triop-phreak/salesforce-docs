---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff235b2042a577d4414c23d9156da6ea91a6602b578d50b5d4224a1081037444
title: ServiceRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-servicerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f30d6ed36e421d2b8a36f0a105808ff00374d927fa6dc2a535bfd738212e5497
products:
  - Salesforce Platform
---
# ServiceRequest

Represents a formal request from a user for something to be provided, such as access, information, hardware, or software. This object manages the lifecycle of these tasks, which are typically low-risk, and can be fulfilled through a defined, repeatable process. For example, a Service Request can be created for an employee requesting a new laptop or a student needing a transcript.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user group assigned to the service request.

This field is a relationship field.
- **Relationship name:** AssignedGroup
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### AssignedUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user assigned to the service request.

This field is a relationship field.
- **Relationship name:** AssignedUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### BusinessHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID for the business hours used to determine the SLA calculation.

This field is a relationship field.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### ClosedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the service request was closed.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A detailed description of the service request.

### EntitlementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the entitlement associated with the service request. This is a relationship field.
- **Relationship name:** Entitlement
- **Relationship type:** relationship
- **Refers to:** [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html)

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if the service request is closed (true) or not (false). The default value is false.

The default value is `false`.
- **Default value:** false

### IsPaused

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the SLA timer is paused (true) or not (false). The default value is false.

The default value is `false`.
- **Default value:** false

### MilestoneStatus

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Description:** Information about the milestone the service request reached.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the service request record.

### ParentServiceRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the parent request that this service request belongs to.

This field is a relationship field.
- **Relationship name:** ParentServiceRequest
- **Relationship type:** relationship
- **Refers to:** [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html)

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Priority of a service request.

The default value is `Low`.
- **Possible values:**
  - **High** — High
  - **Medium** — Medium
  - **Low** — Low (default)
- **Default value:** Low

### ReportedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the person who reported the service request.

This field is a polymorphic relationship field.
- **Relationship name:** ReportedBy
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ResolutionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the service request was resolved.

### ResolutionSummary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Resolution summary for the service request.

### ServiceRequestType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of service request.

### ShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound shipping address for the service request.

### ShippingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the shipping address.

### ShippingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country or territory of the shipping address.

### ShippingCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country or territory code for the shipping address.

### ShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The accuracy of the geocode for the shipping address.

### ShippingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latitude of the shipping address. Use with ShippingLongitude to specify the geolocation.

### ShippingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The longitude of the shipping address. Use with ShippingLatitude to specify the geolocation.

### ShippingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the shipping address.

### ShippingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state or province of the shipping address.

### ShippingStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state or province code for the shipping address.

### ShippingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street portion of the shipping address.

### SlaEndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the SLA timer ended.

### SlaPauseDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the SLA timer was paused.

### SlaStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the SLA timer started.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the status of a service request.

### StatusCode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The code that displays the status of the service request lifecycle.

The default value is `New`.
- **Possible values:**
  - **Closed** — Closed
  - **Canceled** — Canceled
  - **InProgress** — InProgress
  - **New** — New (default)
  - **OnHold** — OnHold
  - **Resolved** — Resolved
- **Default value:** New

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A short description of the service request.

### IssueClassificationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** ID of the issue classification associated with the service request. This is a relationship field.
- **Relationship name:** IssueClassification
- **Relationship type:** relationship
- **Refers to:** IssueClassification

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceRequestFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ServiceRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

