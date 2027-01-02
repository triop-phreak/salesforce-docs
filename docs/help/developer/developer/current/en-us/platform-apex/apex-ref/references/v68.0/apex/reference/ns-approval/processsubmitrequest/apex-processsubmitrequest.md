---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9dd88e4baef891c11783a43f1ba27e2497f59efeeb5e3d06dc53e45a5baf4fc
title: ProcessSubmitRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-approval/processsubmitrequest/apex-processsubmitrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-processsubmitrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6b1c91713dafee469a5911d1732ac5074cbf3ab1dc773415adfda4c353f1a6c
products:
  - Salesforce Platform
---

# ProcessSubmitRequest Class

Use the `ProcessSubmitRequest` class to submit a record for approval.

## Namespace

[Approval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-approval.md)

## Usage

You must specify the Approval namespace when creating an instance of this class. The constructor for this class takes no arguments. For example:


```apex
Approval.ProcessSubmitRequest psr = new Approval.ProcessSubmitRequest();

```

## Inherited Methods

In addition to the methods listed, the `ProcessSubmitRequest` class has access to all the methods in its parent class, [ProcessRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#processrequest-class).

-   [getComments()](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#getcomments)
-   [getNextApproverIds()](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#getnextapproverids)
-   [setComments(comments)](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#setcommentscomments)
-   [setNextApproverIds(nextApproverIds)](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#setnextapproveridsnextapproverids)

## Example

To view sample code, refer to [Approval Processing Example](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process-example.html).

## ProcessSubmitRequest Methods

The following are methods for `ProcessSubmitRequest`. All are instance methods.

-   **[getObjectId()](#getobjectid)**  


    Returns the ID of the record that has been submitted for approval. For example, it can return an account, contact, or custom object record.

-   **[getProcessDefinitionNameOrId()](#getprocessdefinitionnameorid)**  


    Returns the developer name or ID of the process definition.

-   **[getSkipEntryCriteria()](#getskipentrycriteria)**  


    If `getProcessDefinitionNameOrId()` returns a value other than `null`, `getSkipEntryCriteria()` determines whether to evaluate the entry criteria for the process (`true`) or not (`false`).

-   **[getSubmitterId()](#getsubmitterid)**  


    Returns the user ID of the submitter requesting the approval record. The user must be one of the allowed submitters in the process definition setup.

-   **[setObjectId(recordId)](#setobjectidrecordid)**  


    Sets the ID of the record to be submitted for approval. For example, it can specify an account, contact, or custom object record.

-   **[setProcessDefinitionNameOrId(nameOrId)](#setprocessdefinitionnameoridnameorid)**  


    Sets the developer name or ID of the process definition to be evaluated.

-   **[setSkipEntryCriteria(skipEntryCriteria)](#setskipentrycriteriaskipentrycriteria)**  


    If the process definition name or ID is not null, `setSkipEntryCriteria()` determines whether to evaluate the entry criteria for the process (`true`) or not (`false`).

-   **[setSubmitterId(userID)](#setsubmitteriduserid)**  


    Sets the user ID of the submitter requesting the approval record. The user must be one of the allowed submitters in the process definition setup. If you don’t set a submitter ID, the process uses the current user as the submitter.


### getObjectId()

Returns the ID of the record that has been submitted for approval. For example, it can return an account, contact, or custom object record.

#### Signature

`public String getObjectId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getProcessDefinitionNameOrId()

Returns the developer name or ID of the process definition.

#### Signature

`public String getProcessDefinitionNameOrId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

The default is null. If the return value is `null`, when a user submits a record for approval Salesforce evaluates the entry criteria for all processes applicable to the user.

### getSkipEntryCriteria()

If `getProcessDefinitionNameOrId()` returns a value other than `null`, `getSkipEntryCriteria()` determines whether to evaluate the entry criteria for the process (`true`) or not (`false`).

#### Signature

`public Boolean getSkipEntryCriteria()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getSubmitterId()

Returns the user ID of the submitter requesting the approval record. The user must be one of the allowed submitters in the process definition setup.

#### Signature

`public String getSubmitterId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setObjectId(recordId)

Sets the ID of the record to be submitted for approval. For example, it can specify an account, contact, or custom object record.

#### Signature

`public Void setObjectId(String recordId)`



#### Parameters

-   **_recordId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setProcessDefinitionNameOrId(nameOrId)

Sets the developer name or ID of the process definition to be evaluated.

#### Signature

`public Void setProcessDefinitionNameOrId(String nameOrId)`



#### Parameters

-   **_nameOrId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The process definition developer name or process definition ID. The record is submitted to this specific process. If set to `null`, submission of a record approval follows standard evaluation; that is, every entry criteria of the process definition in the process order is evaluated and the one that satisfies is picked and submitted.

#### Return Value

Type: Void

#### Usage

If the process definition name or ID is not set via this method, then by default it is null. If it is null, the submission of a record for approval evaluates entry criteria for all processes applicable to the submitter. The order of evaluation is based on the process order of the setup.

### setSkipEntryCriteria(skipEntryCriteria)

If the process definition name or ID is not null, `setSkipEntryCriteria()` determines whether to evaluate the entry criteria for the process (`true`) or not (`false`).

#### Signature

`public Void setSkipEntryCriteria(Boolean skipEntryCriteria)`



#### Parameters

-   **_skipEntryCriteria_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) If set to `true`, request submission skips the evaluation of entry criteria for the process set in [setProcessDefinitionNameOrId(nameOrId)](#setprocessdefinitionnameoridnameorid). If the process definition name or ID is not specified, this parameter is ignored and standard evaluation is followed based on process order. If set to `false`, or if this method isn’t called, the entry criteria is not skipped.

#### Return Value

Type: Void

### setSubmitterId(userID)

Sets the user ID of the submitter requesting the approval record. The user must be one of the allowed submitters in the process definition setup. If you don’t set a submitter ID, the process uses the current user as the submitter.

#### Signature

`public Void setSubmitterId(String userID)`



#### Parameters

-   **_userID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The user ID on behalf of which the record is submitted. If set to `null`, the current user is the submitter. If the submitter is not set with this method, the default submitter is null (the current user).

#### Return Value

Type: Void

