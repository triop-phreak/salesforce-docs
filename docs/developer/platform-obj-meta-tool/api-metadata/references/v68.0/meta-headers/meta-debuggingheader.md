---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db9a5706dfa4e964d43f289981a074154238f183013455b1d488787f7cefa722
title: DebuggingHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-headers/meta-debuggingheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-debuggingheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3909c75890cd71d31166a2a547008a4e4af4a8c99343a475264218127384afc
products:
  - Salesforce Platform
---

# `DebuggingHeader`

Specifies that the deployment result contains the debug log output, and specifies the level of detail included in the log. The debug log contains the output of Apex tests that are executed as part of a deployment.

## Version

This header is available in all API versions.

## Supported Calls

[`deploy()`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm)

## Fields

### categories

- **Type**: [LogInfo](#loginfo)[]
- **Description**: A list of log categories with their associated log levels.

### debugLevel

- **Type**: LogType ([enumeration](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm#enumeration_title) of type string)
- **Description**: Deprecated. This field is provided only for backward compatibility. If you provide values for both `debugLevel` and `categories`, the `categories` value is used.

  The `debugLevel` field specifies the type of information returned in the debug log. The values are listed from the least amount of information returned to the most information returned. Valid values include:

  - `None`
  - `Debugonly`
  - `Db`
  - `Profiling`
  - `Callout`
  - `Detail`

## LogInfo

Specifies the type and amount of information to be returned in the debug log. The `categories` field takes a list of these objects. LogInfo is a mapping of `category` to `level`.

### category

- **Type**: LogCategory
- **Description**: Specify the type of information returned in the debug log. Valid values are:

  - `Db`
  - `Workflow`
  - `Validation`
  - `Callout`
  - `Apex_code`
  - `Apex_profiling`
  - `Visualforce`
  - `System`
  - `All`

### level

- **Type**: LogCategoryLevel
- **Description**: Specifies the level of detail returned in the debug log.

  Valid log levels are (listed from lowest to highest):

  - `NONE` (`system.logginglevel, none`)
  - `ERROR` (`system.logginglevel, error`)
  - `WARN` (`system.logginglevel, warn`)
  - `INFO` (`system.logginglevel, info`)
  - `DEBUG` (`system.logginglevel, debug`)
  - `FINE` (`system.logginglevel, fine`)
  - `FINER` (`system.logginglevel, finer`)
  - `FINEST` (`system.logginglevel, finest`)

## Sample Code—Java

Add the `DebuggingHeader` to the metadata connection before you perform the `deploy()` call as follows.



```nolang
LogInfo[] logs = new LogInfo[1];
logs[0] = new LogInfo();
logs[0].setCategory(LogCategory.Apex_code);
logs[0].setLevel(LogCategoryLevel.Fine);
metadataConnection.setDebuggingHeader(logs);
```

The result of the [`deploy()`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm) call is obtained by calling [`checkDeployStatus()`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_checkdeploystatus.htm). After the deployment finishes, and if tests were run, the response of `checkDeployStatus()` contains the debug log output in the `debugLog` field of a `DebuggingInfo` output header.
