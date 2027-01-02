---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83ee4a6babdc1c3359bf48248ef1d3f31df9cc5c1bf559e842fecd64b6f0ea05
title: EVGLogLevel Constant Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.2/api-reference/EVGLogLevel.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGLogLevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e29a0791837cdf2ec47cbfd6ca4ef1d7192730145562c293b99d8b7e385bc4e
products:
  - Salesforce Personalization
---
# EVGLogLevel Constant Reference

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
