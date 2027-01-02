---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0abb5c644ce218fa53ce20f6cf882f3d95aad2292039b2febecfeb279e9755
title: DocumentScanner Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/documentscanner/reference-lightning-documentscanner-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd3aeea43d4746941b6bffdec6f88caec782d9419a8c9d05ccaf6bf4ee099262
products:
  - Salesforce Platform
---
# DocumentScanner Constants

DocumentScanner defines and uses several constants. Each of the following constants enumerates the accepted string values for the associated properties.

## Constant Values

The following constants are available as properties on an instance of `DocumentScanner`.
The constants enumerate the accepted values for the associated properties.

| Constant Name           | Accepted Value                                         | Description                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DocumentScannerSource` | "INPUT_IMAGE", "PHOTO_LIBRARY", "DEVICE CAMERA"        | Possible sources for the document image to be scanned. Correlates with the `imageSource` property on the `DocumentScannerOptions` object.                        |
| `Script`                | "CHINESE", "DEVANAGARI", "JAPANESE", "KOREAN", "LATIN" | Possible hint values for the script system used in the document to be scanned. Correlates with the `scriptHint` property on the `DocumentScannerOptions` object. |

## `DocumentScannerFailureCode`

Correlates with the `code` property on the `DocumentScannerFailure` object.

| Accepted Value                         | Description                                                                                                                                                      |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "USER_DISMISSED"                       | The user dismissed the scanner.                                                                                                                                  |
| "USER_DENIED_CAMERA_PERMISSION"        | A user denied permission to access the device camera when prompted.                                                                                              |
| "USER_DENIED_PHOTO_LIBRARY_PERMISSION" | A user denied permission to access the device photo library when prompted.                                                                                       |
| "NO_SUPPORTED_CAMERA"                  | The device doesn’t have a supported camera.                                                                                                                      |
| "INVALID_INPUT_IMAGE"                  | The input image data can’t be read as an image.                                                                                                                  |
| "SERVICE_NOT_ENABLED"                  | DocumentScanner is not enabled and cannot be used.                                                                                                               |
| "UNKNOWN_REASON"                       | An error occurred in the native code that isn’t related to permissions or hardware issues. More information is provided in the `DocumentScannerFailure` message. |

**See Also**

- [DocumentScanner Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-data-types.md)
- [DocumentScanner Constants](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-constants.md)