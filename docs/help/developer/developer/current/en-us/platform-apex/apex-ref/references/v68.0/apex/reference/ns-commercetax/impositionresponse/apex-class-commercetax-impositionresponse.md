---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd2fd58746d2b79345e1a4262e762959ff0bf8e8f8dc890e5ff56c1b2147c982
title: ImpositionResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/impositionresponse/apex-class-commercetax-impositionresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-impositionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa84099633dac59f4c7c6efc037b6c73dd5be00b4997f952972466b6a359d434
products:
  - Salesforce Platform
---

# ImpositionResponse Class

Stores details of tax impositions from the external tax engine.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Example

In this mock adapter example, the adapter sets the `TaxDetailsResponse.setImposition()` method parameter to null if the request's document code indicates that the tax calculation didn't require any exceptions. Otherwise, it creates an instance of `ImpositionResponse` and sets its SubType and Type values, and then assigns it to `TaxDetailsResponse`.


```apex
if(request.DocumentCode == 'SetsNullForResponseWithoutException'){
  taxDetailsResponse.setImposition(null);
                     }else{
                        commercetax.ImpositionResponse imposition = new commercetax.ImpositionResponse();
                        imposition.setSubType('subtype');
                        imposition.setType('type');
                        taxDetailsResponse.setImposition(imposition);
                   }
```

-   **[ImpositionResponse Methods](#impositionresponse-methods)**  


    Learn more about the available methods with the `ImpositionResponse` class.


## ImpositionResponse Methods

Learn more about the available methods with the `ImpositionResponse` class.

The `ImpositionResponse` class includes these methods.

-   **[setId(id)](#setidid)**  


    Sets the ID field of the `ImpositionResponse` class.

-   **[setName(name)](#setnamename)**  


    Sets the Name field of the `ImpositionResponse` class.

-   **[setSubType(subType)](#setsubtypesubtype)**  


    Sets the SubType field of the `ImpositionResponse` class.

-   **[setType(type)](#settypetype)**  


    Sets the Type field of the `ImpositionResponse` class.


### `setId(id)`

Sets the ID field of the `ImpositionResponse` class.

#### Signature

`global void setId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    User-defined ID value used

    for referencing the tax imposition.


#### Return Value

Type: void

### `setName(name)`

Sets the Name field of the `ImpositionResponse` class.

#### Signature

`global void setName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional user-defined name for the tax imposition response.


#### Return Value

Type: void

### `setSubType(subType)`

Sets the SubType field of the `ImpositionResponse` class.

#### Signature

`global void setSubType(String subType)`



#### Parameters

-   **_subType_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Many tax calculation organizations use types and subtypes to categorize their tax imposition procedures.

    If the tax engine you use follows this process, set the subtype with this parameter.


#### Return Value

Type: void

### `setType(type)`

Sets the Type field of the `ImpositionResponse` class.

#### Signature

`public void setType(String type)`



#### Parameters

-   **_type_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Many tax calculation organizations use types and subtypes to categorize their tax imposition procedures.

    If the tax engine you use follows this process, set the type with this parameter.


#### Return Value

Type: void

