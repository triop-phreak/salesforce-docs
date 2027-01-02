---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aa0d8c523bd53c78c943406a6112d44676613044d7aec9a2198d2de6536b147
title: QuickActionDefaults Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-quickaction/quickactiondefaults/apex-class-quickaction-quickactiondefaults.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-quickactiondefaults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff98533d3122d2bb738f949da1b499167711acd37a7df48e8afe85837ddf468a
products:
  - Salesforce Platform
---

# QuickActionDefaults Class

Represents an abstract Apex class that provides the context for running the standard Email Action on Case Feed and the container of the Email Message fields for the action payload. You can override the target fields before the standard Email Action is rendered.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

**note:** You cannot extend this abstract class. You can use the getter methods when using it in the context of QuickAction.QuickActionDefaultsHandler. Salesforce provides a class that extends this class (See QuickAction.SendEmailQuickActionDefaults.)

-   **[QuickActionDefaults Methods](#quickactiondefaults-methods)**  


## QuickActionDefaults Methods

The following are methods for `QuickActionDefaults`.

-   **[getActionName()](#getactionname)**  


    Returns the name of the standard Email Action on Case Feed (Case.Email).

-   **[getActionType()](#getactiontype)**  


    Returns the type of the standard Email Action on Case Feed (Email).

-   **[getContextId()](#getcontextid)**  


    The ID of the context related to the standard Email Action on Case Feed (Case ID).

-   **[getTargetSObject()](#gettargetsobject)**  


    The target object of the standard Email Action on Case Feed (EmailMessage).


### getActionName()

Returns the name of the standard Email Action on Case Feed (Case.Email).

#### Signature

`public String getActionName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getActionType()

Returns the type of the standard Email Action on Case Feed (Email).

#### Signature

`public String getActionType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getContextId()

The ID of the context related to the standard Email Action on Case Feed (Case ID).

#### Signature

`public Id getContextId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getTargetSObject()

The target object of the standard Email Action on Case Feed (EmailMessage).

#### Signature

`public SObject getTargetSObject()`



#### Return Value

Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)

