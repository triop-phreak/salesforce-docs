---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d944f7478d999f729762afe56cb914df62f8ff40422cc59c1a96f89665024aa9
title: AppReviewService Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/appreviewservice/reference-lightning-appreviewservice-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 743282d961c091af54549d839e565a29e7429d19689d3106aab36417d2bbdf33
products:
  - Salesforce Platform
---
# AppReviewService Data Types

AppReviewService defines and uses several data types.

## `AppReviewServiceOptions`

An object representing configuration details for an AppReviewService session.

| Property Name                                  | Type    | Description                                                                                                                             |
| ---------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `ignoreIfAlreadyRequestedForCurrentAppVersion` | Boolean | Ignore the app review request if already asked for the current version of the app. Use `null` value if you're not passing in an option. |

## `AppReviewServiceFailure`

An object representing an error that occurred when accessing AppReviewService features.

| Property Name | Type                          | Description                                                                                                                                                                                                                                              |
| ------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`        | `AppReviewServiceFailureCode` | A value representing the reason for an app review error. Possible failure codes include the following:<ul><li>`SERVICE_NOT_ENABLED`</li><li>`IN_APP_REVIEW_ERROR`</li><li>`ALREADY_REQUESTED_FOR_CURRENT_APP_VERSION`</li><li>`UNKNOWN_REASON`</li></ul> |
| `message`     | String                        | A string value describing the reason for the failure. This value is suitable for use in user interface messages. The message is provided in English and isn’t localized.                                                                                 |
