---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b937c04a49432f062545b7effa882fced4db9fabec8ac651750cc0a11745c855
title: Logger | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/classes/app.Logger.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.Logger.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9bf85464f0dba52197764817dba814fade20a983805f6fc2b110735c40f62a6e
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [Logger](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.Logger.html)

# Class Logger

A logger class for logging connector app messages.

- Connector code can utilize the static methods directly without requiring explicit initialization.
- All logged messages will be displayed in the browser console and written to the connector's log file.

#### Hierarchy

- Logger

##### Index

### Methods

[debug](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.Logger.html#debug) [error](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.Logger.html#error) [info](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.Logger.html#info) [warn](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.Logger.html#warn)

## Methods

### `Static` debug[](#debug)

- debug(message): void[](#debug.debug-1)
- Logs a debug message.
    
    #### Parameters
    
    - ##### message: unknown
    
    #### Returns void
    
    #### Example
    
    ```ts
    Logger.debug('This is a debug message.');
    ```

### `Static` error[](#error)

- error(message): void[](#error.error-1)
- Logs an error message.
    
    #### Parameters
    
    - ##### message: unknown
    
    #### Returns void
    
    #### Example
    
    ```ts
    Logger.error('This is an error message.');
    ```

### `Static` info[](#info)

- info(message): void[](#info.info-1)
- Logs an information message.
    
    #### Parameters
    
    - ##### message: unknown
    
    #### Returns void
    
    #### Example
    
    ```ts
    Logger.info('This is an information message.');
    ```

### `Static` warn[](#warn)

- warn(message): void[](#warn.warn-1)
- Logs a warning message.
    
    #### Parameters
    
    - ##### message: unknown
    
    #### Returns void
    
    #### Example
    
    ```ts
    Logger.warn('This is a warning message.');
    ```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [debug](#debug)
- [error](#error)
- [info](#info)
- [warn](#warn)

Generated using [TypeDoc](https://typedoc.org/)