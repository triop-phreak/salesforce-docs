---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa26465ee529f66a207206c10236ecc68968653c785556556c3ab9cb1ff4fff6
title: ProcessResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-approval/processresult/apex-processresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-processresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5973def18d4389512bc0305d0816272000af189784f0ef5e68d2c2b62e7965f
products:
  - Salesforce Platform
---

# ProcessResult Class

After you submit a record for approval, use the `ProcessResult` class to process the results of an approval process.

## Namespace

[Approval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-approval.md)

## Usage

A ProcessResult object is returned by the `process` method. You must specify the Approval namespace when creating an instance of this class. For example:


```apex
Approval.ProcessResult result = Approval.process(req1);
```

## ProcessResult Methods

The following are methods for `ProcessResult`. All are instance methods.

-   **[getEntityId()](#getentityid)**  


    The ID of the record being processed.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects including the error code and description.

-   **[getInstanceId()](#getinstanceid)**  


    The ID of the approval process that has been submitted for approval.

-   **[getInstanceStatus()](#getinstancestatus)**  


    The status of the current approval process. Valid values are: Approved, Rejected, Removed or Pending.

-   **[getNewWorkitemIds()](#getnewworkitemids)**  


    The IDs of the new items submitted to the approval process. There can be 0 or 1 approval processes.

-   **[isSuccess()](#issuccess)**  


    A Boolean value that is set to `true` if the approval process completed successfully; otherwise, it is set to `false`.


### getEntityId()

The ID of the record being processed.

#### Signature

`public String getEntityId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getErrors()

If an error occurred, returns an array of one or more database error objects including the error code and description.

#### Signature

`public Database.Error[] getErrors()`



#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-class)[]

### getInstanceId()

The ID of the approval process that has been submitted for approval.

#### Signature

`public String getInstanceId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getInstanceStatus()

The status of the current approval process. Valid values are: Approved, Rejected, Removed or Pending.

#### Signature

`public String getInstanceStatus()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNewWorkitemIds()

The IDs of the new items submitted to the approval process. There can be 0 or 1 approval processes.

#### Signature

`public ID[] getNewWorkitemIds()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)[]

### isSuccess()

A Boolean value that is set to `true` if the approval process completed successfully; otherwise, it is set to `false`.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

