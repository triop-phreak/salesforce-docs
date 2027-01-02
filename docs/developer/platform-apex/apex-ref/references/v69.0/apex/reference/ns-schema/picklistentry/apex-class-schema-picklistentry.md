---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb4ed6d0e62f25925afb2e97d0321291ca8c7c2814a55d4cc92dcc8ec2c651b
title: PicklistEntry Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-schema/picklistentry/apex-class-schema-picklistentry.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-picklistentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac0f6dfe15a1b38d9b1d2814291dc9b1c7f97b38b1bd082488bd1c662ded5dc2
products:
  - Salesforce Platform
---

# PicklistEntry Class

Represents a picklist entry.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

Picklist fields contain a list of one or more items from which a user chooses a single item. They display as drop-down lists in the Salesforce user interface. One of the items can be configured as the default item.

A `Schema.PicklistEntry` object is returned from the field describe result using the `getPicklistValues` method. For example:


```apex
Schema.DescribeFieldResult F = Account.Industry.getDescribe();
List<Schema.PicklistEntry> P = F.getPicklistValues();
```

## PicklistEntry Methods

The following are methods for `PicklistEntry`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the display name of this item in the picklist.

-   **[getValue()](#getvalue)**  


    Returns the value of this item in the picklist.

-   **[isActive()](#isactive)**  


    Returns `true` if this item must be displayed in the drop-down list for the picklist field in the user interface, `false` otherwise.

-   **[isDefaultValue()](#isdefaultvalue)**  


    Returns `true` if this item is the default value for the picklist, `false` otherwise. Only one item in a picklist can be designated as the default.


### getLabel()

Returns the display name of this item in the picklist.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the value of this item in the picklist.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### isActive()

Returns `true` if this item must be displayed in the drop-down list for the picklist field in the user interface, `false` otherwise.

#### Signature

`public Boolean isActive()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isDefaultValue()

Returns `true` if this item is the default value for the picklist, `false` otherwise. Only one item in a picklist can be designated as the default.

#### Signature

`public Boolean isDefaultValue()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

