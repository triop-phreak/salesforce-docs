---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dee99d21ad553682f18075aa523e898400ddf9b88b021ee6c9a56369ca13eba
title: FieldSetMember Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/fieldsetmember/apex-class-schema-fieldsetmember.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-fieldsetmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eeb1602ec647a4c92fdfe8899a3d56fec3f167af6821999db25d4d85d6cb3e9
products:
  - Salesforce Platform
---

# FieldSetMember Class

Contains methods for accessing the metadata for field set member fields.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

Use the methods in the `Schema.FieldSetMember` class to get details about fields contained within a field set, such as the field label, type, a dynamic SOQL-ready field path, and so on. The following example shows how to get a collection of field set member describe result objects for a specific field set on an sObject:


```apex
List<Schema.FieldSetMember> fields = 
    Schema.SObjectType.Account.fieldSets.getMap().get('field_set_name').getFields();
```

If you know the name of the field set in advance, you can access its fields more directly using an explicit reference to the field set:


```apex
List<Schema.FieldSetMember> fields = 
    Schema.SObjectType.Account.fieldSets.field_set_name.getFields();
```

**See Also**  


-   [FieldSet Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/fieldset/apex-methods-system-fieldsets-describe.md)

## FieldSetMember Methods

The following are methods for `FieldSetMember`. All are instance methods.

-   **[getDBRequired()](#getdbrequired)**  


    Returns `true` if the field is required by the field’s definition in its sObject, otherwise, `false`.

-   **[getFieldPath()](#getfieldpath)**  


    Returns a field path string in a format ready to be used in a dynamic SOQL query.

-   **[getLabel()](#getlabel)**  


    Returns the text label that’s displayed next to the field in the Salesforce user interface.

-   **[getRequired()](#getrequired)**  


    Returns `true` if the field is required by the field set, otherwise, `false`.

-   **[getType()](#gettype)**  


    Returns the field’s Apex data type.

-   **[getSObjectField()](#getsobjectfield)**  


    Returns the token for this field.


### getDBRequired()

Returns `true` if the field is required by the field’s definition in its sObject, otherwise, `false`.

#### Signature

`public Boolean getDBRequired()`



#### Return Value

Type: `Boolean`

### getFieldPath()

Returns a field path string in a format ready to be used in a dynamic SOQL query.

#### Signature

`public String getFieldPath()`



#### Return Value

Type: `String`

#### Example

See [Displaying a Field Set on a Visualforce Page](https://developer.salesforce.com/docs/platform/apex-ref/references/fieldset/apex-methods-system-fieldsets-describe.md#example-displaying-a-field-set-on-a-visualforce-page) for an example of how to use this method.

### getLabel()

Returns the text label that’s displayed next to the field in the Salesforce user interface.

#### Signature

`public String getLabel()`



#### Return Value

Type: `String`

### getRequired()

Returns `true` if the field is required by the field set, otherwise, `false`.

#### Signature

`public Boolean getRequired()`



#### Return Value

Type: `Boolean`

### getType()

Returns the field’s Apex data type.

#### Signature

`public Schema.DisplayType getType()`



#### Return Value

Type: `Schema.DisplayType`

### getSObjectField()

Returns the token for this field.

#### Signature

`public Schema.sObjectField getSObjectField()`



#### Return Value

Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

