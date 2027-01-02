---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 046e491b045fe4d1b0f29e671e6836ba48f4afaecd5d1489384aeef4bbe7c50c
title: CustomMetadataValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/custommetadatavalue/apex-class-metadata-custommetadatavalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-custommetadatavalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f33e5843cb4d3282f40c8767777f7f002cb9aaa892240f9656a1ca8caf29a4bf
products:
  - Salesforce Platform
---

# CustomMetadataValue Class

Represents custom metadata values for a custom metadata component.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use `Metadata.CustomMetadataValue` to access values for custom fields of custom metadata records.

Supported Apex primitive types are:

-   Boolean
-   Date
-   DateTime
-   Decimal
-   Double
-   Integer
-   Long
-   String

## Example


```apex
// Set a custom field value for a custom metadata record
Metadata.CustomMetadataValue customField = new Metadata.CustomMetadataValue();
customField.field = 'CustomField1__c';
customField.value = 'New Value';
customMetadata.values.add(customField);
```

-   **[CustomMetadataValue Properties](#custommetadatavalue-properties)**  

-   **[CustomMetadataValue Methods](#custommetadatavalue-methods)**  


## CustomMetadataValue Properties

The following are properties for `CustomMetadataValue`.

-   **[field](#field)**  


    The field name for the custom metadata value.

-   **[value](#value)**  


    The field value for the custom metadata value.


### field

The field name for the custom metadata value.

#### Signature

`public String field {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### value

The field value for the custom metadata value.

#### Signature

`public Object value {get; set;}`



#### Property Value

Type: Object

Supported Apex primitive types are:

-   Boolean
-   Date
-   DateTime
-   Decimal
-   Double
-   Integer
-   Long
-   String

When setting the value for relationship fields, use the qualified API name of the related metadata, not the ID.

For more information, see [Primitive Data Types](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## CustomMetadataValue Methods

The following are methods for `CustomMetadataValue`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.CustomMetadataValue`.


### clone()

Makes a duplicate copy of the `Metadata.CustomMetadataValue`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

