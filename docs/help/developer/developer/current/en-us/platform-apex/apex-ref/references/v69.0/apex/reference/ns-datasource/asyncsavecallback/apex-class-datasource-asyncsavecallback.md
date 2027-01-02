---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c78147dd12951dc724fe977768b0e4e0c548fd6ddfc6a414a99780335b50a026
title: AsyncSaveCallback Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-asyncsavecallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8c3d4c62d9a26dbf9f8a4138a80c239c77c8b209771fcad06b05f076e0076d0
products:
  - Salesforce Platform
---

# AsyncSaveCallback Class

A callback class that the `Database.insertAsync` or `Database.updateAsync` method references. Salesforce calls this class after the remote operation is completed. This class provides the compensating transaction in the completion context of the insert or update operation. Extend this class to define the actions to execute after the remote insert or update operation finishes execution.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

-   **[AsyncSaveCallback Methods](#asyncsavecallback-methods)**  


## AsyncSaveCallback Methods

The following are methods for `AsyncSaveCallback`.

-   **[processSave(saveResult)](#processsavesaveresult)**  


    Override this method to define actions that Salesforce executes after the remote `Database.insertAsync` or `Database.updateAsync` operation is completed. For example, based on the results of the remote operation, you can update custom object data or other data that's stored in the Salesforce org.


### processSave(saveResult)

Override this method to define actions that Salesforce executes after the remote `Database.insertAsync` or `Database.updateAsync` operation is completed. For example, based on the results of the remote operation, you can update custom object data or other data that's stored in the Salesforce org.

#### Signature

`public void processSave(Database.SaveResult saveResult)`



#### Parameters

-   **_saveResult_**:

    Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

    The result of the asynchronous insert or update operation.


#### Return Value

Type: void

