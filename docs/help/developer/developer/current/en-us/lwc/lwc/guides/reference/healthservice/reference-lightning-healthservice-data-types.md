---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d123ea3433fe94fdcb242f5b667bdf18edbec410135060d92b6ae3abf0edd373
title: HealthService Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/healthservice/reference-lightning-healthservice-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc14f7ce7f4e0b884e025d1deca644d3921ddd583063c3261bd29b8b97226e9e
products:
  - Salesforce Platform
---
# HealthService Data Types

HealthService defines and uses several data types.

## `WeightRecord`

An object representing a single body-weight measurement.

| Property Name | Type         | Description                                                                                                                                                | Example         |
| ------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `value`       | Number       | The weight measurement, expressed in `unit`. On a write, the value must be greater than 0.                                                                 | `80.5`          |
| `unit`        | `WeightUnit` | The unit that `value` is expressed in.                                                                                                                     | `"kg"`          |
| `startTime`   | Number       | The time that the measurement was taken, in epoch milliseconds (UTC). On a write, defaults to the current time when omitted.                               | `1721990400000` |
| `endTime`     | Number       | The end time for the measurement, in epoch milliseconds (UTC). `null` for an instantaneous measurement.                                                    | `null`          |

## `GetWeightOptions`

An object representing the options for a `getWeight()` request. All properties are optional. Pass `null` for the entire object to use the defaults.

| Property Name   | Type         | Description                                                                                                                                                                                                        | Example |
| --------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `startTime`     | Number       | The earliest time to read records from, in epoch milliseconds (UTC). `null` means no lower bound.                                                                                                                | `null`  |
| `endTime`       | Number       | The latest time to read records to, in epoch milliseconds (UTC). `null` means the current time.                                                                                                                 | `null`  |
| `limit`         | Number       | The maximum number of records to return. `null` means no limit, subject to a soft cap.                                                                                                                           | `10`    |
| `preferredUnit` | `WeightUnit` | The unit that the returned `value` of each record is expressed in. The device’s health store records weight without a unit, so HealthService converts to this unit. `null` defaults to `"kg"`.                    | `"kg"`  |

## `WeightUnit`

A string value that represents the unit for a weight measurement.

| Value   | Description |
| ------- | ----------- |
| `"kg"`  | Kilograms.  |
| `"lbs"` | Pounds.     |

## `HealthServiceFailure`

An object representing an error that occurred when accessing HealthService features.

| Property Name | Type                       | Description                                                                                                                                                                                                                                                                                                                                                                    |
| ------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`        | `HealthServiceFailureCode` | A value representing the reason for a health data error. Possible failure codes include the following:<ul><li>`SERVICE_NOT_ENABLED`</li><li>`USER_DENIED_PERMISSION`</li><li>`PROVIDER_NOT_INSTALLED` (Android only)</li><li>`PROVIDER_UPDATE_REQUIRED` (Android only)</li><li>`UNKNOWN_REASON`</li></ul> |
| `message`     | String                     | A string value describing the reason for the failure. This value is suitable for use in user interface messages. The message is provided in English, and isn’t localized.                                                                                                                                                                                                       |