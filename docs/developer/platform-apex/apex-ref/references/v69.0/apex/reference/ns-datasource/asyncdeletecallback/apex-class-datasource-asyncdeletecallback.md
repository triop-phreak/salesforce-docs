---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86f515d898e262199eb3238607a87b738a92e4fbc64c4e4cfe0f784bf1515af8
title: AsyncDeleteCallback Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/asyncdeletecallback/apex-class-datasource-asyncdeletecallback.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-asyncdeletecallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac4592fcc52532bbb9d25ce49c67146d97b2341ba286b8d98179bfdc865fcaff
products:
  - Salesforce Platform
---

# AsyncDeleteCallback Class

A callback class that the `Database.deleteAsync` method references. Salesforce calls this class after the remote `deleteAsync` operation is completed. This class provides the compensating transaction in the completion context of the delete operation. Extend this class to define the actions to execute after the remote delete operation finishes execution.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

-   **[AsyncDeleteCallback Methods](#asyncdeletecallback-methods)**  


## AsyncDeleteCallback Methods

The following are methods for `AsyncDeleteCallback`.

-   **[processDelete(deleteResult)](#processdeletedeleteresult)**  


    Override this method to define actions that Salesforce executes after a remote `Database.deleteAsync` operation is completed. For example, based on the results of the remote operation, you can update custom object data or other data that's stored in the Salesforce org..


### processDelete(deleteResult)

Override this method to define actions that Salesforce executes after a remote `Database.deleteAsync` operation is completed. For example, based on the results of the remote operation, you can update custom object data or other data that's stored in the Salesforce org..

#### Signature

`public void processDelete(Database.DeleteResult deleteResult)`



#### Parameters

-   **_deleteResult_**:

    Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

    The result of the asynchronous delete operation.


#### Return Value

Type: void

