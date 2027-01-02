---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2526e9947a12111ea81a23017487da8922e8972e8ccd892d41e238cb6eb5cc6a
title: ProcessWorkitemRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-approval/processworkitemrequest/apex-processworkitemrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-processworkitemrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ccddb525388393bcb26c41f89e394259c3d63fd30de8c2af6f484e613588147
products:
  - Salesforce Platform
---

# ProcessWorkitemRequest Class

Use the `ProcessWorkitemRequest` class for processing an approval request after it is submitted.

## Namespace

[Approval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-approval.md)

## Usage

You must specify the Approval namespace when creating an instance of this class. The constructor for this class takes no arguments. For example:


```apex
Approval.ProcessWorkitemRequest pwr = new Approval.ProcessWorkitemRequest();

```

## Inherited Methods

In addition to the methods listed, the `ProcessWorkitemRequest` class has access to all the methods in its parent class, [ProcessRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#processrequest-class):

-   [getComments()](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#getcomments)
-   [getNextApproverIds()](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#getnextapproverids)
-   [setComments(comments)](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#setcommentscomments)
-   [setNextApproverIds(nextApproverIds)](https://developer.salesforce.com/docs/platform/apex-ref/references/processrequest/apex-processrequest.md#setnextapproveridsnextapproverids)

## ProcessWorkitemRequest Methods

The following are methods for `ProcessWorkitemRequest`. All are instance methods.

-   **[getAction()](#getaction)**  


    Returns the type of action already associated with the approval request. Valid values are: Approve, Reject, or Removed.

-   **[getWorkitemId()](#getworkitemid)**  


    Returns the ID of the approval request that is in the process of being approved, rejected, or removed.

-   **[setAction(actionType)](#setactionactiontype)**  


    Sets the type of action to take for processing an approval request.

-   **[setWorkitemId(id)](#setworkitemidid)**  


    Sets the ID of the approval request that is being approved, rejected, or removed.


### getAction()

Returns the type of action already associated with the approval request. Valid values are: Approve, Reject, or Removed.

#### Signature

`public String getAction()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getWorkitemId()

Returns the ID of the approval request that is in the process of being approved, rejected, or removed.

#### Signature

`public String getWorkitemId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setAction(actionType)

Sets the type of action to take for processing an approval request.

#### Signature

`public Void setAction(String actionType)`



#### Parameters

-   **_actionType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Valid values are: Approve, Reject, or Removed. Only system administrators can specify Removed.

#### Return Value

Type: Void

### setWorkitemId(id)

Sets the ID of the approval request that is being approved, rejected, or removed.

#### Signature

`public Void setWorkitemId(String id)`



#### Parameters

-   **_id_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

