---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e23c607dbdf5eeee80e57a597217fcfa8c78e4985d357c41f327fcf10996633
title: JurisdictionResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/jurisdictionresponse/apex-class-commercetax-jurisdictionresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-jurisdictionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e3ae2f65d78ede456dad864491b7f42dc202df1d5f78e7fc5aff31ea5dfbab0
products:
  - Salesforce Platform
---

# JurisdictionResponse Class

Stores details from the external tax engine about the tax jurisdiction used in the tax calculation process. A tax jurisdiction represents a government entity that collects tax.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Example

In this mock adapter example, the adapter sets the `TaxDetailsResponse.setJurisdiction()` method parameter to null if the request's document code indicates that the tax calculation didn't require any exceptions. Otherwise, it creates an instance of `JurisdictionResponse` and sets its address values. Because this code represents a mock adapter, the example defines the address parameters directly. In a standard implementation, the jurisdiction's setters receive values passed from the eternal tax engine.


```apex
if(request.DocumentCode == 'SetsNullForResponseWithoutException'){
                         taxDetailsResponse.setJurisdiction(null);
                     }else{
                        commercetax.JurisdictionResponse jurisdiction = new commercetax.JurisdictionResponse();
                        jurisdiction.setCountry('country');
                        jurisdiction.setRegion('region');                         
                        jurisdiction.setName('name');
                        jurisdiction.setStateAssignedNumber('stateAssignedNo');
                        jurisdiction.setId('id');
                        jurisdiction.setLevel('level');
                        taxDetailsResponse.setJurisdiction(jurisdiction);                     
}
```

-   **[JurisdictionResponse Methods](#jurisdictionresponse-methods)**  


    Learn more about the available methods with the `JurisdictionResponse` class.


## JurisdictionResponse Methods

Learn more about the available methods with the `JurisdictionResponse` class.

The `JurisdictionResponse` class includes these methods.

-   **[setCountry(country)](#setcountrycountry)**  


    Sets the Country field of the `JurisdictionResponse` class.

-   **[setId(id)](#setidid)**  


    Sets the ID field of the `JurisdictionResponse` class.

-   **[setLevel(level)](#setlevellevel)**  


    Sets the Level field of the `JurisdictionResponse` class.

-   **[setName(name)](#setnamename)**  


    Sets the Name field of the `JurisdictionResponse` class.

-   **[setRegion(region)](#setregionregion)**  


    Sets the Region value of the `JurisdictionResponse` class.

-   **[setStateAssignedNumber(stateAssignedNo)](#setstateassignednumberstateassignedno)**  


    Sets the StateAssignedNumber field of the `JurisdictionResponse` class.


### `setCountry(country)`

Sets the Country field of the `JurisdictionResponse` class.

#### Signature

`global void setCountry(String country)`



#### Parameters

-   **_country_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The country of the tax jurisdiction entity's address.


#### Return Value

Type: void

### `setId(id)`

Sets the ID field of the `JurisdictionResponse` class.

#### Signature

`global void setId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    User-defined Id value used to reference

    the jurisdiction response.


#### Return Value

Type: void

### `setLevel(level)`

Sets the Level field of the `JurisdictionResponse` class.

#### Signature

`global void setLevel(String level)`



#### Parameters

-   **_level_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Level value used in the jurisdiction entity's address.


#### Return Value

Type: void

### `setName(name)`

Sets the Name field of the `JurisdictionResponse` class.

#### Signature

`global void setName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional user-defined name field for referencing the jurisdiction response.


#### Return Value

Type: void

### `setRegion(region)`

Sets the Region value of the `JurisdictionResponse` class.

#### Signature

`global void setRegion(String region)`



#### Parameters

-   **_region_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Region value used in the tax jurisdiction entity's address.


#### Return Value

Type: void

### `setStateAssignedNumber(stateAssignedNo)`

Sets the StateAssignedNumber field of the `JurisdictionResponse` class.

#### Signature

`global void setStateAssignedNumber(String stateAssignedNo)`



#### Parameters

-   **_stateAssignedNo_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    State assigned number

    value of the tax jurisdiction entity's address.


#### Return Value

Type: void

