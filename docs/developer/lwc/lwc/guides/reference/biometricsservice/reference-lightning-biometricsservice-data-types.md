---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94e7cee4ad265901faadca97cb5567fbe44f236cd5e67ac399c93607d9708955
title: BiometricsService Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/biometricsservice/reference-lightning-biometricsservice-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8af3ba0d37830ea3e7d9a47dd72a4220032ea57c1f42a099b7627356b0424b0
products:
  - Salesforce Platform
---
# BiometricsService Data Types

BiometricsService defines and uses several data types.

## `BiometricsServiceOptions`

An object for specifying which instances of a recurring event are affected by an update to or deletion of one instance of the event.

| Property Name                 | Type                               | Description                                                                                                |
| ----------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `permissionRequestBody`       | String                             | Reason to use biometrics scanner.                                                                          |
| `permissionRequestTitle`      | String                             | Title used in the dialog when the reason text is displayed. Allowed on iOS, but effective only on Android. |
| `additionalSupportedPolicies` | Array of `BiometricsServicePolicy` | Policies specified in the array allows customization of the biometrics scan behavior.                      |

## `BiometricsServiceFailure`

An object representing an error that occurred when accessing BiometricsService features.

| Property Name | Type                           | Description                                                                                                                                                                             |
| ------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`        | `BiometricsServiceFailureCode` | A value representing the reason for a biometrics service error. See [BiometricsServiceFailureCode](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-constants.md) for the list of possible values. |
| `message`     | String                         | A string value describing the reason for the failure. This value is suitable for use in user interface messages. The message is provided in English and isn’t localized.                |
