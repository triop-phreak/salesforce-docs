---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c7230ff54f549e9d1a12b73abee61417bc029d3ef7ce2c6000920e647128d1
title: ProcessRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-approval/processrequest/apex-processrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-processrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfccb7a6e71a341621203c498ab881070d55cbac2c57dd7bdc261c4d691f2968
products:
  - Salesforce Platform
---

# ProcessRequest Class

The `ProcessRequest` class is the parent class for the `ProcessSubmitRequest` and `ProcessWorkitemRequest` classes. Use the `ProcessRequest` class to write generic Apex that can process objects from either class.

## Namespace

[Approval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-approval.md)

## Usage

The request must be instantiated via the child classes, `ProcessSubmitRequest` and `ProcessWorkItemRequest`.

## ProcessRequest Methods

The following are methods for `ProcessRequest`. All are instance methods.

-   **[getComments()](#getcomments)**  


    Returns the comments that have been added previously to the approval request.

-   **[getNextApproverIds()](#getnextapproverids)**  


    Returns the list of user IDs of user specified as approvers.

-   **[setComments(comments)](#setcommentscomments)**  


    Sets the comments to be added to the approval request.

-   **[setNextApproverIds(nextApproverIds)](#setnextapproveridsnextapproverids)**  


    If the next step in your approval process is another Apex approval process, you specify exactly one user ID as the next approver. If not, you cannot specify a user ID and this method must be `null`. This method sets the ActorId field of the associated ProcessInstanceWorkItem.


### getComments()

Returns the comments that have been added previously to the approval request.

#### Signature

`public String getComments()`







#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNextApproverIds()

Returns the list of user IDs of user specified as approvers.

#### Signature

`public ID[] getNextApproverIds()`







#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)[]

### setComments(comments)

Sets the comments to be added to the approval request.

#### Signature

`public Void setComments(String comments)`







#### Parameters

-   **_comments_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setNextApproverIds(nextApproverIds)

If the next step in your approval process is another Apex approval process, you specify exactly one user ID as the next approver. If not, you cannot specify a user ID and this method must be `null`. This method sets the ActorId field of the associated ProcessInstanceWorkItem.

#### Signature

`public Void setNextApproverIds(ID[] nextApproverIds)`







#### Parameters

-   **_nextApproverIds_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)[] Must be a single-entry list.

#### Return Value

Type: Void

