---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 13fd2e46b06150bfbebd1a20a3ec5c996cc23b52d1c8fc0ff845ec0b4bd63404
title: JurisdictionResponse Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_commercetax_JurisdictionResponse.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d2af096e47aeafe763f4aed11403d452a4e3533b2faaa8b2a5304ac32f4037d
description: Stores details from the external tax engine about the tax jurisdiction used in the tax calculation process. A tax jurisdiction represents a government entity that collects tax.Learn more about the available methods with the JurisdictionResponse class.Sets the Country field of the JurisdictionResponse class.Sets the ID field of the JurisdictionResponse class.Sets the Level field of the JurisdictionResponse class.Sets the Name field of the JurisdictionResponse class.Sets the Region value of the JurisdictionResponse class.Sets the StateAssignedNumber field of the JurisdictionResponse class.
---
# JurisdictionResponse Class

Stores details from the external tax engine about the tax jurisdiction used in the tax calculation process. A tax jurisdiction represents a government entity that collects tax.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_commercetax.htm "Manage the communication between Salesforce and an external tax engine.")

## Example

In this mock adapter example, the adapter sets the TaxDetailsResponse.setJurisdiction() method parameter to null if the request's document code indicates that the tax calculation didn't require any exceptions. Otherwise, it creates an instance of JurisdictionResponse and sets its address values. Because this code represents a mock adapter, the example defines the address parameters directly. In a standard implementation, the jurisdiction's setters receive values passed from the eternal tax engine.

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

- **[JurisdictionResponse Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_methods)**  
    Learn more about the available methods with the JurisdictionResponse class.

## JurisdictionResponse Methods

Learn more about the available methods with the JurisdictionResponse class.

The JurisdictionResponse class includes these methods.

- **[setCountry(country)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_setCountry)**  
    Sets the Country field of the JurisdictionResponse class.
- **[setId(id)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_setId)**  
    Sets the ID field of the JurisdictionResponse class.
- **[setLevel(level)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_setLevel)**  
    Sets the Level field of the JurisdictionResponse class.
- **[setName(name)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_setName)**  
    Sets the Name field of the JurisdictionResponse class.
- **[setRegion(region)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_setRegion)**  
    Sets the Region value of the JurisdictionResponse class.
- **[setStateAssignedNumber(stateAssignedNo)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_JurisdictionResponse.htm#apex_commercetax_JurisdictionResponse_setStateAssignedNumber)**  
    Sets the StateAssignedNumber field of the JurisdictionResponse class.

### setCountry(country)

Sets the Country field of the JurisdictionResponse class.

#### Signature

global void setCountry(String country)

#### Parameters

- **country**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The country of the tax jurisdiction entity's address.

#### Return Value

Type: void

### setId(id)

Sets the ID field of the JurisdictionResponse class.

#### Signature

global void setId(String id)

#### Parameters

- **id**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    User-defined Id value used to reference
    
    the jurisdiction response.

#### Return Value

Type: void

### setLevel(level)

Sets the Level field of the JurisdictionResponse class.

#### Signature

global void setLevel(String level)

#### Parameters

- **level**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    Level value used in the jurisdiction entity's address.

#### Return Value

Type: void

### setName(name)

Sets the Name field of the JurisdictionResponse class.

#### Signature

global void setName(String name)

#### Parameters

- **name**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    Optional user-defined name field for referencing the jurisdiction response.

#### Return Value

Type: void

### setRegion(region)

Sets the Region value of the JurisdictionResponse class.

#### Signature

global void setRegion(String region)

#### Parameters

- **region**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    Region value used in the tax jurisdiction entity's address.

#### Return Value

Type: void

### setStateAssignedNumber(stateAssignedNo)

Sets the StateAssignedNumber field of the JurisdictionResponse class.

#### Signature

global void setStateAssignedNumber(String stateAssignedNo)

#### Parameters

- **stateAssignedNo**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    State assigned number
    
    value of the tax jurisdiction entity's address.

#### Return Value

Type: void