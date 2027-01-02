---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2c7e98dd4be31938c720752bddf9bf027b05edae57190f8b3f806ca66b5d1e1
title: EVGLogLevel Constants Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/api-reference/EVGLogLevel.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGLogLevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80e2a28ddc6a42a1b60217b91c120a65ee05a4dc3cf1c5dcaf5dc9f0050c72ff
products:
  - Salesforce Personalization
---
# EVGLogLevel Constants Reference

| Declared in      | References                                    |
| ---------------- | --------------------------------------------- |
| `EVGConstants.h` | [`[Evergage logLevel]`](Evergage.md#loglevel) |

Indicates the threshold for logging in [`[Evergage logLevel]`](Evergage.md#loglevel). Log messages at the threshold level and lower will be logged. For instance, if the threshold is `EVGLogLevelWarn`, messages at level `EVGLogLevelWarn` or `EVGLogLevelError` will be logged.

## Definition

```c
typedef NS_ENUM(NSInteger, EVGLogLevel ) {
   EVGLogLevelError = 1000,
   EVGLogLevelWarn = 2000,
   EVGLogLevelInfo = 3000,
   EVGLogLevelDebug = 4000,
   EVGLogLevelOff = 0,
   EVGLogLevelAll = NSIntegerMax,
};
```

## Constants

| Constant           | Description                                                                                    | Declared in                 |
| ------------------ | ---------------------------------------------------------------------------------------------- | --------------------------- |
| `EVGLogLevelError` | Indicates that an operation failed.                                                            | Declared In EVGConstants.h. |
| `EVGLogLevelWarn`  | Indicates that something abnormal happened but the overall operation did not necessarily fail. | Declared In EVGConstants.h. |
| `EVGLogLevelInfo`  | Provides detail about most operations.                                                         | Declared In EVGConstants.h. |
| `EVGLogLevelDebug` | Provides a high level of detail primarily intended for Personalization developers.             | Declared In EVGConstants.h. |
| `EVGLogLevelOff`   | Disables all logging. This is the default for release builds.                                  | Declared In EVGConstants.h. |
| `EVGLogLevelAll`   | Enables all logging.                                                                           | Declared In EVGConstants.h. |

## See Also

- [`[Evergage logLevel]`](Evergage.md#loglevel)
