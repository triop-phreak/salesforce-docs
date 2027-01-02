---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b2128d68b9cea85433e2308f7ea1e6b5f7a96e070e9a39d6f99cda9765aa445
title: DeployContainer Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/deploycontainer/apex-class-metadata-deploycontainer.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-deploycontainer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54770488b2851574b086280ec880eb1bf16ac74d17a75510af4bc49f0ccbe9fb
products:
  - Salesforce Platform
---

# DeployContainer Class

Represents a container for custom metadata components to be deployed.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use `Metadata.DeployContainer` to manage custom metadata components for deployment. A container must have one or more components before being deployed.

## Example


```apex
// Use DeployContainer for deployment
Metadata.DeployContainer mdContainer = new Metadata.DeployContainer();
mdContainer.addMetadata(customMetadata);

...

// Enqueue deploy
Metadata.Operations.enqueueDeployment(mdContainer, callback);
```

-   **[DeployContainer Methods](#deploycontainer-methods)**  


## DeployContainer Methods

The following are methods for `DeployContainer`.

-   **[addMetadata(md)](#addmetadatamd)**  


    Add a custom metadata component to the container.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.DeployContainer`.

-   **[getMetadata()](#getmetadata)**  


    Retrieves a list of custom metadata components from the container.

-   **[removeMetadata(md)](#removemetadatamd)**  


    Removes a metadata component from the container.

-   **[removeMetadataByFullName(fullName)](#removemetadatabyfullnamefullname)**  


    Removes a metadata component from the container using the component’s full name.


### addMetadata(md)

Add a custom metadata component to the container.

#### Signature

`public void addMetadata(Metadata.Metadata md)`



#### Parameters

-   **_md_**:

    Type: [Metadata.Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/metadata/apex-class-metadata-metadata.md#metadata-class)

    A custom metadata component class that derives from `Metadata.Metadata`. Avoid adding components to a `Metadata.DeployContainer`that have the same `Metadata.Metadata.fullName` because it causes deployment errors.


#### Return Value

Type: void

### clone()

Makes a duplicate copy of the `Metadata.DeployContainer`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### getMetadata()

Retrieves a list of custom metadata components from the container.

#### Signature

`public List<Metadata.Metadata> getMetadata()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/metadata/apex-class-metadata-metadata.md#metadata-class)>

### removeMetadata(md)

Removes a metadata component from the container.

#### Signature

`public Boolean removeMetadata(Metadata.Metadata md)`



#### Parameters

-   **_md_**:

    Type: [Metadata.Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/metadata/apex-class-metadata-metadata.md#metadata-class)

    Meta

    data component to remove.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the container changed as a result of the call.

### removeMetadataByFullName(fullName)

Removes a metadata component from the container using the component’s full name.

#### Signature

`public Boolean removeMetadataByFullName(String fullName)`



#### Parameters

-   **_fullName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Full

    name of the component to remove.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the container changed as a result of the call.

