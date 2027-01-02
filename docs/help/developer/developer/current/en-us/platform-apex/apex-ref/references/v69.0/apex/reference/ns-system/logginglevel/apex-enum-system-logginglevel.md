---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fda4b6c2b233d4dc8312dd89b1857c27a2ecc509593fef2b588a18bc24d73329
title: LoggingLevel Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/logginglevel/apex-enum-system-logginglevel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-system-logginglevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5edbc6602c6271a946798931d8a51696a90ec1a2f09ce57cdc688eff8a04bcd
products:
  - Salesforce Platform
---

# LoggingLevel Enum

Specifies the logging level for the `System.debug` method.

## Enum Values

The following are the values of the `System.LoggingLevel` enum, listed from the lowest to the highest levels. The level is cumulative, that is, if you select FINE, the log also includes all events logged at the DEBUG, INFO, WARN, and ERROR levels.

|Value|Description|
|-----|-----------|
|`NONE`|No logging.|
|`ERROR`|Error and exception logging.|
|`WARN`|Warning logging.|
|`INFO`|Informational logging.|
|`DEBUG`|User-specified debug logging.|
|`FINE`|High level of logging.|
|`FINER`|Higher level of logging than FINE.|
|`FINEST`|Highest level of logging.|

## Usage

Log levels are cumulative. For example, if the lowest level, `ERROR`, is specified for Apex code, only `System.debug` methods with the log level of `ERROR` are logged. If the next log level, `WARN`, is specified, `System.debug` methods specified with either `ERROR` or `WARN` levels are logged.

In this example, if the log level is set to `ERROR`, the string `MsgTxt` isn’t written to the debug log because the `debug` method has a level of `INFO`.


```apex
System.debug(logginglevel.INFO, 'MsgTxt');
```

For more information on log levels, see [Debug Log Levels](https://help.salesforce.com/s/articleView?id=sf.code_setting_debug_log_levels.htm) in Salesforce Help.

