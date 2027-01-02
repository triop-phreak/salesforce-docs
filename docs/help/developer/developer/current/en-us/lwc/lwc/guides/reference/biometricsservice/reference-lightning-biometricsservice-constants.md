---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 628c9f1e6644886e7a29a9c0caaf5c9fc65260a06085d593fad44cafe61bb125
title: BiometricsService Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/biometricsservice/reference-lightning-biometricsservice-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fef95f39f03137a3d5014d43b2273e16d50259092a1edbafb0c1653d65c242ac
products:
  - Salesforce Platform
---
# BiometricsService Constants

BiometricsService defines and uses several constants. Each of the following constants enumerate the accepted string values for the associated properties.

## Constant Values

All of the following constants are available as properties on an instance of `BiometricsService`.

| Constant Name             | Accepted Value | Description                                                                                                       |
| ------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------- |
| `BiometricsServicePolicy` | "PIN_CODE”     | PIN_CODE instructs BiometricsService to fallback using pin code if biometrics is not available or not configured. |

## `BiometricsServiceFailureCode`

Correlates with the `code` property on the `BiometricsServiceFailure` object.

| Accepted Value           | Description                                                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "HARDWARE_NOT_AVAILABLE" | There is no fingerprint scanner or face recognition hardware found.                                                                                                |
| "NOT_CONFIGURED"         | Biometrics hardware was found but has not been set up yet.                                                                                                         |
| "SERVICE_NOT_ENABLED"    | BiometricsService is not enabled and cannot be used.                                                                                                               |
| "UNKNOWN_REASON"         | An error occurred in the native code that isn’t related to permissions or hardware issues. More information is provided in the `BiometricsServiceFailure` message. |
