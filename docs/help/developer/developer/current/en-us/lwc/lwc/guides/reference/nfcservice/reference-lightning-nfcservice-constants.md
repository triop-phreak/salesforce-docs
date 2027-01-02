---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69914535ae7e1f01ce8ed4ecd5cc899364a499fa30e39056566fac811cf3a254
title: DocumentScanner Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33b1b5086f1bd913c8f39a965e8fc726e77c7e1cd52043e79263f5ad6f15c186
products:
  - Salesforce Platform
---
# DocumentScanner Constants

NFCService defines and uses several constants. Each of the following constants enumerate the accepted string values for the associated properties.

## Constant Values

The following constants are available as properties on an instance of `NFCService`.
The constants enumerate the accepted values for the associated properties.

| Constant Name    | Accepted Value                                                                    | Description                                                              |
| ---------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `TypeNameFormat` | "ABSOLUTE_URI", "EMPTY", "EXTERNAL", "MEDIA", "WELLKNOWN", "UNCHANGED", "UNKNOWN" | Correlates with the `typeNameFormat` property on the `NFCRecord` object. |

## `NFCServiceFailureCode`

Correlates with the `code` property on the `NFCServiceFailure` object.

| Accepted Value        | Description                                                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "USER_DISMISSED"      | The user dismissed the scanner.                                                                                                                             |
| "NFC_NOT_SUPPORTED"   | The device doesn’t support NFC capabilities.                                                                                                                |
| "NFC_NOT_ENABLED"     | The device NFC feature is turned off.                                                                                                                       |
| "TAG_EMPTY"           | The NFC tag contains no data to be read.                                                                                                                    |
| "SERVICE_NOT_ENABLED" | NFCService is not enabled and cannot be used.                                                                                                               |
| "UNKNOWN_REASON"      | An error occurred in the native code that isn’t related to permissions or hardware issues. More information is provided in the `NFCServiceFailure` message. |

**See Also**

- [NFCService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md)
