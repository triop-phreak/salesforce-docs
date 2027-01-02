---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1763dcb966e438bfd0e0943e156fd62d606bd233d24d5dbea0d61e8ca9df322
title: Action Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-apexpages/action/apex-pages-action.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f40d20d482119e4f211f2b2c794da67957de756a8f41fcbaf5358c35f1b10ff
products:
  - Salesforce Platform
---

# Action Class

You can use `ApexPages.Action` to create an action method that you can use in a Visualforce custom controller or controller extension.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-apexpages.md)

## Usage

For example, you could create a `saveOver` method on a controller extension that performs a custom save.

## Instantiation

The following code snippet illustrates how to instantiate a new `ApexPages.Action` object that uses the save action:


```apex
ApexPages.Action saveAction = new ApexPages.Action('{!save}');
```



-   **[Action Constructors](#action-constructors)**  

-   **[Action Methods](#action-methods)**  


## Action Constructors

The following are constructors for `Action`.

-   **[Action(action)](#actionaction)**  


    Creates a new instance of the `ApexPages.Action` class using the specified action.


### Action(action)

Creates a new instance of the `ApexPages.Action` class using the specified action.

#### Signature

`public Action(String action)`



#### Parameters

-   **_action_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The action.

## Action Methods

The following are methods for `Action`. All are instance methods.

-   **[getExpression()](#getexpression)**  


    Returns the expression that is evaluated when the action is invoked.

-   **[invoke()](#invoke)**  


    Invokes the action.


### getExpression()

Returns the expression that is evaluated when the action is invoked.

#### Signature

`public String getExpression()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### invoke()

Invokes the action.

#### Signature

`public System.PageReference invoke()`



#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)

