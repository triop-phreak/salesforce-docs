---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7681ca7f30b6941602f35a1dcae36281df9b44c6c09bbd326e020f3872f59800
title: CustomMetadata Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/custommetadata/apex-class-metadata-custommetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-custommetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15a4e5cde46489b842bde63ace5ed184dcb15fef603911a17a59b84924962941
products:
  - Salesforce Platform
---

# CustomMetadata Class

Represents records of custom metadata types.

## Namespace

**warning:** Protected custom metadata types behave like public custom metadata types when they are outside of a managed package. Public custom metadata types are readable for all profiles, including the guest user. Do not store secrets, personally identifying information, or any private data in these records. Use protected custom metadata types only in managed packages. Outside of a managed package, use named credentials or encrypted custom fields to store secrets like OAuth tokens, passwords, and other confidential material.

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use `Metadata.CustomMetadata` to represent records of custom metadata types in Apex. For more information, see [Custom Metadata Types](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_custommetadatatypes.htm) in the *Metadata API Developer Guide*.

## Example


```apex
// Set up custom metadata to be created in the subscriber org.
    Metadata.CustomMetadata customMetadata =  new Metadata.CustomMetadata();
    customMetadata.fullName = 'ISVNamespace__MetadataTypeName.MetadataRecordName';

    Metadata.CustomMetadataValue customField = new Metadata.CustomMetadataValue();
    customField.field = 'customField__c';
    customField.value = 'New value';

    customMetadata.values.add(customField);
```

**note:** When you assign namespaces to records, provide full, qualified record names to the app. If both the type and the record are in Namespace, use something like: `customMetadata.fullName = 'Namespace__MetadataTypeName.Namespace__MetadataRecordName'`, where *Namespace* is a placeholder value.

-   **[CustomMetadata Properties](#custommetadata-properties)**  

-   **[CustomMetadata Methods](#custommetadata-methods)**  


## CustomMetadata Properties

The following are properties for `CustomMetadata`.

-   **[description](#description)**  


    The description of the custom metadata.

-   **[label](#label)**  


    The label of the custom metadata record.

-   **[protected_x](#protected_x)**  


    Property that describes whether the custom metadata record is a protected component.

-   **[values](#values)**  


    A list of custom metadata values, such as custom fields, for the custom metadata record.


### description

The description of the custom metadata.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### label

The label of the custom metadata record.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### protected_x

Property that describes whether the custom metadata record is a protected component.

#### Signature

`public Boolean protected_x {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### values

A list of custom metadata values, such as custom fields, for the custom metadata record.

#### Signature

`public List<Metadata.CustomMetadataValue> values {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.CustomMetadataValue](https://developer.salesforce.com/docs/platform/apex-ref/references/custommetadatavalue/apex-class-metadata-custommetadatavalue.md#custommetadatavalue-class)>

## CustomMetadata Methods

The following are methods for `CustomMetadata`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.CustomMetadata`.


### clone()

Makes a duplicate copy of the `Metadata.CustomMetadata`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

