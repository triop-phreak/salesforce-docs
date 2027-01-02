---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9bd5767b7d203cc047c040e2881de485d91f3dd8f02886db561fcb47c20f4df
title: QuickActionRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-quickactionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77577d2d8f94fb8a9d3a7eb3ac2d7919818b53250b93acb65da0dc089b1cede3
products:
  - Salesforce Platform
---

# QuickActionRequest Class

Use the `QuickAction.QuickActionRequest` class for providing action information for quick actions to be performed by `QuickAction` class methods. Action information includes the action name, context record ID, and record.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

For Apex saved using Salesforce API version 28.0, a parent ID is associated with the QuickActionRequest instead of the context ID.

The constructor of this class takes no arguments:


```apex
QuickAction.QuickActionRequest qar = new QuickAction.QuickActionRequest();

```

## Example

In this sample, a new quick action is created to create a contact and assign a record to it.


```apex
QuickAction.QuickActionRequest req = new QuickAction.QuickActionRequest();
// Some quick action name
req.quickActionName = Schema.Account.QuickAction.AccountCreateContact; 

// Define a record for the quick action to create
Contact c = new Contact(); 
c.lastname = 'last name';
req.record = c; 

// Provide the context ID (or parent ID). In this case, it is an Account record.
req.contextid = '001xx000003DGcO'; 

QuickAction.QuickActionResult res = QuickAction.performQuickAction(req);

```

-   **[QuickActionRequest Constructors](#quickactionrequest-constructors)**  

-   **[QuickActionRequest Methods](#quickactionrequest-methods)**  


**See Also**  


-   [QuickAction Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/quickaction/apex-class-system-quickaction.md)

## QuickActionRequest Constructors

The following are constructors for `QuickActionRequest`.

-   **[QuickActionRequest()](#quickactionrequest)**  


    Creates a new instance of the `QuickAction.QuickActionRequest` class.


### QuickActionRequest()

Creates a new instance of the `QuickAction.QuickActionRequest` class.

#### Signature

`public QuickActionRequest()`



## QuickActionRequest Methods

The following are methods for `QuickActionRequest`. All are instance methods.

-   **[getContextId()](#getcontextid)**  


    Returns this QuickAction’s context record ID.

-   **[getQuickActionName()](#getquickactionname)**  


    Returns this QuickAction’s name.

-   **[getRecord()](#getrecord)**  


    Returns the QuickAction’s associated record.

-   **[setContextId(contextId)](#setcontextidcontextid)**  


    Sets this QuickAction’s context ID. Returned by `getContextId`.

-   **[setQuickActionName(name)](#setquickactionnamename)**  


    Sets this QuickAction’s name. Returned by `getQuickActionName`.

-   **[setRecord(record)](#setrecordrecord)**  


    Sets a record for this QuickAction. Returned by `getRecord`.


### getContextId()

Returns this QuickAction’s context record ID.

#### Signature

`public Id getContextId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getQuickActionName()

Returns this QuickAction’s name.

#### Signature

`public String getQuickActionName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getRecord()

Returns the QuickAction’s associated record.

#### Signature

`public SObject getRecord()`



#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)

### setContextId(contextId)

Sets this QuickAction’s context ID. Returned by `getContextId`.

#### Signature

`public Void setContextId(Id contextId)`



#### Parameters

-   **_contextId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: Void

#### Usage

For Apex saved using Salesforce API version 28.0, sets this QuickAction’s parent ID and is returned by `getParentId`.

### setQuickActionName(name)

Sets this QuickAction’s name. Returned by `getQuickActionName`.

#### Signature

`public Void setQuickActionName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setRecord(record)

Sets a record for this QuickAction. Returned by `getRecord`.

#### Signature

`public Void setRecord(SObject record)`



#### Parameters

-   **_record_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)


#### Return Value

Type: Void

