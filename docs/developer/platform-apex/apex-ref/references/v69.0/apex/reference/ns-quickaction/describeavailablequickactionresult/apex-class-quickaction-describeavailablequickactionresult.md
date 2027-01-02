---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a09374d2462f453176fa5772f925549d1f0034b3a508d4339e16381b46004212
title: DescribeAvailableQuickActionResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/describeavailablequickactionresult/apex-class-quickaction-describeavailablequickactionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describeavailablequickactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 617d3a79e11551bb9e60593c53242e787cb21e41a6fbcbca2543ac06567481fe
products:
  - Salesforce Platform
---

# DescribeAvailableQuickActionResult Class

Contains describe metadata information for a quick action that is available for a specified parent.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

The QuickAction `describeAvailableQuickActions` method returns an array of available quick action describe result objects (`QuickAction.DescribeAvailableQuickActionResult`).

## DescribeAvailableQuickActionResult Methods

The following are methods for `DescribeAvailableQuickActionResult`. All are instance methods.

-   **[getActionEnumOrId()](#getactionenumorid)**  


    Returns the unique ID for the action. If the action doesn’t have an ID, its API name is used.

-   **[getLabel()](#getlabel)**  


    The quick action label.

-   **[getName()](#getname)**  


    The quick action name.

-   **[getType()](#gettype)**  


    The quick action type.


### getActionEnumOrId()

Returns the unique ID for the action. If the action doesn’t have an ID, its API name is used.

#### Signature

`public String getActionEnumOrId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

The quick action label.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

The quick action name.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getType()

The quick action type.

#### Signature

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

