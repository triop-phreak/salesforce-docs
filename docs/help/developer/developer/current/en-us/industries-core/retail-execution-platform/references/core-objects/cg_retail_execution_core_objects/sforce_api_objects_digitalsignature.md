---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c1aea7f1bf299d6cce329b4e0f4d41b7c025b3003bdadefc7834ef2695e5310
title: DigitalSignature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_digitalsignature.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_digitalsignature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d8fbe17e8eb24c112d74bda57e0bda36d96460eb75aa7bbd3f1dda1c942b810
products:
  - Consumer Goods
---
# DigitalSignature

Represents a signature captured on a service report in field service.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `upsert()`

## Fields

### DeviceOs

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The operating system of the device used to capture the digital signature

### DeviceType

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The type of device used to capture the digital signature

### DigitalSignatureNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** An auto-generated number identifying the signature.

### DocumentBody

**Type:** base64

**Properties:** Create

**Description:** The captured signature image.

### DocumentContentType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** The data type of the captured signature. Possible values are: `audio/acc`, `audio/amr`, `audio/ogg`, `video/3gpp2`, `video/3gpp`, `image/avif`, `text/calendar`, `audio/x-caf`, `image/webp`

Possible values are:

-   `application/html`
-   `application/java-archive`
-   `application/javascript`
-   `application/json`
-   `application/msword`
-   `application/octet-stream`
-   `application/octet-stream;type=unknown`
-   `application/opx`
-   `application/pdf`
-   `application/postscript`
-   `application/rtf`
-   `application/vnd.box.notes`
-   `application/vnd.google-apps.document`
-   `application/vnd.google-apps.drawing`
-   `application/vnd.google-apps.form`
-   `application/vnd.google-apps.presentation`
-   `application/vnd.google-apps.script`
-   `application/vnd.google-apps.spreadsheet`
-   `application/vnd.ms-excel`
-   `application/vnd.ms-excel.sheet.macroEnabled.12`
-   `application/vnd.ms-infopath`
-   `application/vnd.ms-powerpoint`
-   `application/vnd.ms-powerpoint.presentation.macroEnabled.12`
-   `application/vnd.ms-word.document.macroEnabled.12`
-   `application/vnd.oasis.opendocument.presentation`
-   `application/vnd.oasis.opendocument.spreadsheet`
-   `application/vnd.oasis.opendocument.text`
-   `application/vnd.openxmlformats-officedocument.presentationml.presentation`
-   `application/vnd.openxmlformats-officedocument.presentationml.slideshow`
-   `application/vnd.openxmlformats-officedocument.presentationml.template`
-   `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`
-   `application/vnd.openxmlformats-officedocument.spreadsheetml.template`
-   `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
-   `application/vnd.openxmlformats-officedocument.wordprocessingml.template`
-   `application/vnd.visio`
-   `application/x-gzip`
-   `application/x-java-source`
-   `application/x-javascript`
-   `application/x-shockwave-flash`
-   `application/x-sql`
-   `application/x-zip-compressed`
-   `application/xhtml+xml`
-   `application/xml`
-   `application/yaml`
-   `application/zip`
-   `audio/aac`
-   `audio/amr`
-   `audio/mp4`
-   `audio/mpeg`
-   `audio/ogg`
-   `audio/x-caf`
-   `audio/x-ms-wma`
-   `audio/x-ms-wmv`
-   `audio/x-wav`
-   `font/ttf`
-   `font/woff`
-   `font/woff2`
-   `image/avif`
-   `image/bmp`
-   `image/gif`
-   `image/jpeg`
-   `image/jpeg;type=mobile`
-   `image/png`
-   `image/svg+xml`
-   `image/tiff`
-   `image/vnd.adobe.photoshop`
-   `image/vnd.dwg`
-   `image/webp`
-   `image/x-photoshop`
-   `message/rfc822`
-   `model/vnd.usdz+zip`
-   `text/calendar`
-   `text/css`
-   `text/csv`
-   `text/html`
-   `text/markdown`
-   `text/plain`
-   `text/rtf`
-   `text/snote`
-   `text/stypi`
-   `text/vcard`
-   `text/vnd.salesforce.quip-chat`
-   `text/vnd.salesforce.quip-doc`
-   `text/vnd.salesforce.quip-sheet`
-   `text/vnd.salesforce.quip-slides`
-   `text/vnd.salesforce.quip-template`
-   `text/vtt`
-   `text/webviewhtml`
-   `text/x-c`
-   `text/x-c++`
-   `text/xml`
-   `video/3gpp`
-   `video/3gpp2`
-   `video/mp4`
-   `video/mpeg`
-   `video/ogg`
-   `video/quicktime`
-   `video/x-m4v`
-   `video/x-ms-asf`
-   `video/x-msvideo`

### DocumentLength

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The length of the captured signature.

### DocumentName

**Type:** string

**Properties:** Create, Filter, Group, Sort

**Description:** The name of the captured signature image.

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the service appointment, work order, or work order line item that the service report is generated for. This is a polymorphic relationship field.

**Relationship Name:** Parent

**Relationship Type:** Master-Detail

**Refers To:** AuthorizationFormConsent, Order, SignatureTaskLineItem, Tour, Visit, WorkOrder, WorkOrderLineItem

### Place

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The place where the report was signed.

### SignatureType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The role of the person signing the service report. Your org comes with one signature type, Default . A service report template can only contain one signature per type. If you plan to collect multiple signatures on service reports, create additional values for the Signature Type field. Create at least one value for every role that might need to sign a service report. For example, Technician , Customer , Supervisor , or Supplier . If some service reports will be signed by multiple people in one role—for example, all technicians present at an appointment—create numbered types: Technician 1 , Technician 2 , and so forth. You can create up to 1,000 signature types. You can’t delete signature types, but you can deactivate them so they can’t be used in service report templates. When you deactivate a type, it still appears on service report templates that used it, but you can’t use it on new service report templates.

### SignedBy

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The name of the person signing.

### SignedDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort

**Description:** The date and time of the signing.

### TradeDgtSignatureSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The trade digital signature specification for which the digital signature was created.

This is a relationship field.

**Relationship Name:** TradeDgtSignatureSpec

**Relationship Type:** Lookup

**Refers To:** TradeDgtSignatureSpec

### WebBrowser

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The web browser used to capture the digital signature
