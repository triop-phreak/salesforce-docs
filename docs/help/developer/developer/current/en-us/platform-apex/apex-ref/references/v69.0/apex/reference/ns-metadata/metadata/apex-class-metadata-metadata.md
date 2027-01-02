---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92b1b9f832e5f9dc3954dd3b0f0fd1dc4dc93a0f86060b517a5421b39d174502
title: Metadata Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/metadata/apex-class-metadata-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7d808a99f209a79e3e76fb1b2d0b129e5d7e1c7c85cbc4bd7e5376e3de7df7f
products:
  - Salesforce Platform
---

# Metadata Class

An abstract base class that represents a custom metadata component.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

You can’t create instances of this abstract class. Instead, create an instance of a specific custom metadata component class that derives from `Metadata.Metadata`, such as [`Metadata.CustomMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/custommetadata/apex-class-metadata-custommetadata.md#custommetadata-class). For more information, see [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) in the *Metadata API Developer Guide*.

-   **[Metadata Properties](#metadata-properties)**  

-   **[Metadata Methods](#metadata-methods)**  


## Metadata Properties

The following are properties for `Metadata`.

-   **[fullName](#fullname)**  


    The full name of the custom metadata, which can include the namespace, type, and component name.


### fullName

The full name of the custom metadata, which can include the namespace, type, and component name.

#### Signature

`public String fullName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The format of the full name can include the namespace, metadata type, and metadata component name. If you’re updating components in a namespace, you also need to qualify the namespace for the component in the full name. For example, the full name for a custom metadata "MDType1__mdt" component named "Component1" that is contained in the "myPackage" namespace is "myPackage__MDType1__mdt.myPackage__Component1". For more information on full name formats for different metadata types, see reference documentation on the metadata types in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

## Metadata Methods

The following are methods for `Metadata`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.Metadata`.


### clone()

Makes a duplicate copy of the `Metadata.Metadata`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

