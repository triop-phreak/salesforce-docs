---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75443e07b796f271a6f6b6f48119b27b95b98c79a76530f2e9791df26ddb40df
title: ServiceReport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-servicereport.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicereport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 181194178e5efc8e80f9aac5c41fa7b214209a0f274897d6da5083fc4d8e3260
products:
  - Salesforce Platform
---
# ServiceReport

Represents a report that summarizes a work order, work order line item, or service appointment.

The fields that appear on a service report are determined by its service report template. Service reports can be signed by the customer and shared as a PDF.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ContentVersionDocumentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the service report version, used for storage.
- **Relationship name:** ContentVersionDocument
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### Date

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort

### Document

- **Type:** base64
- **Properties:** Filter, Nillable, Sort

### DocumentBody

- **Type:** base64
- **Properties:** Create, Update
- **Description:** The report output. `DocumentBody` can’t be retrieved via REST API.

### DocumentContentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data used for the report output..
- **Possible values:**
  - **audio/ogg** — audio/ogg
  - **text/calendar** — text/calendar
  - **video/3gpp2** — video/3gpp2
  - **video/3gpp** — video/3gpp
  - **image/avif** — image/avif
  - **audio/x-caf** — audio/x-caf
  - **image/webp** — image/webp

### DocumentFileFieldData

- **Type:** id
- **Properties:** Nillable

### DocumentLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The length of the report output.

### DocumentName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the report output, always set to Service Report.

### DocumentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The template used to generate service documents for the Document Builder feature.

  **important:** `DocumentTemplate` is different from `Template`. The document template needs to reference a flexipage that is of type `serviceDocument` and must target the object used to generate the service document. For example, you can't use an Account flexipage for a service report tied to a work order.

### IsSigned

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates whether the service report contains one or more signatures. This field isn’t supported for Document Builder.
- **Default value:** false

  **tip:** Add this field to the Service Reports related list on work orders, work order line items, and service appointments.

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the service appointment, work order, or work order line item that the service report summarizes. For example, if you click **Create Service Report** on a service appointment, this field lists the service appointment’s record ID.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [DynamicDataCapture](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dynamicdatacapture.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### ServiceReportLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 44.0
- **Description:** The language used for the service report. The language is selected in the `ServiceReportLanguage` field on the associated work order. If the work order doesn’t specify a service report language, the report is translated in the default language in Salesforce of the person generating the report.

### ServiceReportNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the service report.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The status of the service report.

The default value is `None`.
- **Possible values:**
  - **Completed** — Completed
  - **Failed** — Failed
  - **Generating** — Generating
  - **In Progress** — In Progress
  - **None** — None (default)
  - **Queued** — Queued
- **Default value:** None

### Template

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** The service report template used to generate the service report.

  **note:** If the person creating the service report doesn’t have access to certain objects or fields that are included in the service report template, those fields aren’t visible in the report they create.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceReportChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ServiceReportHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

