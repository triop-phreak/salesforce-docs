---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 896249740ead199fa6c0afc80e2d3ac1a80efb9eff98d0cea7b8d86033e19839
title: DigitalSignature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-digitalsignature.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-digitalsignature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 723cef34ae27a22854452ed9a2b06a5bd5cbe5702c7d227de7a098b5a89ce24f
products:
  - Life Sciences
---

# DigitalSignature

Life Sciences Cloud fields extend the standard DigitalSignature object to represent a signature. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Fields

### DeviceOs

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The operating system of the device used to capture the digital signature.

### DeviceType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The type of device used to capture the digital signature.

### DigitalSignatureRequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The request for which the signature was captured.

  This field is a relationship field.

- **Relationship Name**: DigitalSignatureRequest
- **Refers To**: DigitalSignatureRequest

### Geolocation

- **Type**: location
- **Properties**: Nillable
- **Description**: Captures the GPS location at the time the signature was captured, providing a record of where the signing occurred.

### GeolocationMissingReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Identifies the reason why GPS data was not collected when the signature was captured.
- **Possible values**:

  - `BadData`
  - `DeviceRestricted`
  - `Offline`
  - `UserRestricted`

### GeolocationTimestamp

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort
- **Description**: Captures the exact time when GPS data was collected, especially in mobile offline cases where the GPS collection time differs from the signature capture time.

### IsSignatureCopyRequested

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the user has requested a copy of the signed document.

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Reference to a related record, such as a visit or inquiry.

  This field is a polymorphic relationship field.

- **Relationship Name**: Parent
- **Relationship Type**: Master-detail
- **Refers To**: CommSubConsentCmplSnpsht, Inquiry, Visit

### WebBrowser

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The web browser used to capture the digital signature.

**See Also**

- [_Object Reference for the Salesforce Platform_: DigitalSignature](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_digitalsignature.htm)
