---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c479a94ddd358fea35d4bae019bd5c07f50f1f15cecda85179325316d1e2637
title: DigitalSignature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-digitalsignature.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalsignature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 371ec7214bcf087a8950703e47f99d0fc23ce1523b301fb5d6a42bccafb2cff8
products:
  - Salesforce Platform
---

# DigitalSignature

Represents a signature captured on a service report in field service.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### DeviceOs

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### DeviceType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### DigitalSignatureNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the signature.

### DigitalSignatureRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** DigitalSignatureRequest
- **Relationship type:** relationship
- **Refers to:** DigitalSignatureRequest

### Document

- **Type:** base64
- **Properties:** Filter, Sort

### DocumentBody

- **Type:** base64
- **Properties:** Create
- **Description:** The captured signature image.

### DocumentContentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The data type of the captured signature.
- **Possible values:**
  - **audio/acc** — audio/acc
  - **audio/amr** — audio/amr
  - **audio/ogg** — audio/ogg
  - **video/3gpp2** — video/3gpp2
  - **video/3gpp** — video/3gpp
  - **image/avif** — image/avif
  - **text/calendar** — text/calendar
  - **audio/x-caf** — audio/x-caf
  - **image/webp** — image/webp

### DocumentFileFieldData

- **Type:** id
- **Properties:** Nillable

### DocumentLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The length of the captured signature.

### DocumentName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** The name of the captured signature image.

### GeolocationLatitude

- **Type:** double
- **Properties:** Create

### GeolocationLongitude

- **Type:** double
- **Properties:** Create

### GeolocationXyzEncoded

- **Type:** string
- **Properties:** Nillable

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the service appointment, work order, or work order line item that the service report is generated for.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** ApplicationForm, Assessment, [AuthorizationFormConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformconsent.html), CommSubConsentCmplSnpsht, IndividualApplication, Inquiry, MngEventParticipant, [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), SignatureTaskLineItem, Tour, VideoCallPtcpRequest, Visit, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### Place

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The place where the report was signed.

### SignatureType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The role of the person signing the service report. Your org comes with one signature type, `Default`. A service report template can only contain one signature per type. If you plan to collect multiple signatures on service reports, create additional values for the Signature Type field.

Create at least one value for every role that might need to sign a service report. For example, `Technician`, `Customer`, `Supervisor`, or `Supplier`. If some service reports will be signed by multiple people in one role—for example, all technicians present at an appointment—create numbered types: `Technician 1`, `Technician 2`, and so forth.

  **note:** You can create up to 1,000 signature types. You can’t delete signature types, but you can deactivate them so they can’t be used in service report templates. When you deactivate a type, it still appears on service report templates that used it, but you can’t use it on new service report templates.

### SignedBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The name of the person signing.

### SignedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date and time of the signing.

### WebBrowser

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

## Usage

Add signature blocks to service report templates to determine which signatures need to be gathered on reports that use the template. Service report templates can contain up to 20 signatures, and each signature must use a different Signature Type. For example, create a standard service report template that contains a customer signature and a technician signature.

To learn more about digital signatures, see [Guidelines for Using Signatures on Service Reports](https://help.salesforce.com/articleView?id=fs_signature_guidelines.htm).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DigitalSignatureChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 57.0.

