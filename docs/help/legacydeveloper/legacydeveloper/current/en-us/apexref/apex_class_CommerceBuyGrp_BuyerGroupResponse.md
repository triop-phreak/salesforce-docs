---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8722829d7703649533407889711015087e4308fa8338d45feebc6a3d2a090340
title: BuyerGroupResponse Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f31ff1d91882d91959912cd8eba0b52474f320bf208762444ade63a0b8d4c5af
description: Contains constructors and methods to retrieve the buyer groups associated with a user.Creates a new instance of the CommerceBuyGrp.BuyerGroupResponse class using the specified buyerGroupIds payload parameter.Creates a new instance of the CommerceBuyGrp.BuyerGroupResponse class.Retrieves a list of evaluated buyer group IDs assigned to a user.Sets a list of evaluated buyer group IDs assigned to a user.Sets the error message to be returned when the evaluation of buyer group IDs fails.
---
# BuyerGroupResponse Class

Contains constructors and methods to retrieve the buyer groups associated with a user.

## Namespace

[CommerceBuyGrp](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_CommerceBuyGrp.htm "The CommerceBuyGrp namespace provides classes and methods for retrieving information about the buyer groups associated with a user.")

- **[BuyerGroupResponse Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_constructors)**
- **[BuyerGroupResponse Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_methods)**

## BuyerGroupResponse Constructors

The following are constructors for BuyerGroupResponse.

- **[BuyerGroupResponse(buyerGroupIds)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_ctor)**  
    Creates a new instance of the CommerceBuyGrp.BuyerGroupResponse class using the specified buyerGroupIds payload parameter.
- **[BuyerGroupResponse()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_ctor_2)**  
    Creates a new instance of the CommerceBuyGrp.BuyerGroupResponse class.

### BuyerGroupResponse(buyerGroupIds)

Creates a new instance of the CommerceBuyGrp.BuyerGroupResponse class using the specified buyerGroupIds payload parameter.

#### Signature

public BuyerGroupResponse(Set<String> buyerGroupIds)

#### Parameters

- **buyerGroupIds**:
    
    Type: Set<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")\>
    
    List of buyer group IDs for a user.

### BuyerGroupResponse()

Creates a new instance of the CommerceBuyGrp.BuyerGroupResponse class.

#### Signature

public BuyerGroupResponse()

## BuyerGroupResponse Methods

The following are methods for BuyerGroupResponse.

- **[getBuyerGroupIds()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_getBuyerGroupIds)**  
    Retrieves a list of evaluated buyer group IDs assigned to a user.
- **[setBuyerGroupIds(buyerGroupIds)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_setBuyerGroupIds)**  
    Sets a list of evaluated buyer group IDs assigned to a user.
- **[setError(errorMessage, localizedErrorMessage)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_CommerceBuyGrp_BuyerGroupResponse.htm#apex_CommerceBuyGrp_BuyerGroupResponse_setError)**  
    Sets the error message to be returned when the evaluation of buyer group IDs fails.

### getBuyerGroupIds()

Retrieves a list of evaluated buyer group IDs assigned to a user.

#### Signature

public Set<String> getBuyerGroupIds()

#### Return Value

Type: Set<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")\>

### setBuyerGroupIds(buyerGroupIds)

Sets a list of evaluated buyer group IDs assigned to a user.

#### Signature

public void setBuyerGroupIds(Set<String> buyerGroupIds)

#### Parameters

- **buyerGroupIds**:
    
    Type: Set<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")\>

#### Return Value

Type: void

### setError(errorMessage, localizedErrorMessage)

Sets the error message to be returned when the evaluation of buyer group IDs fails.

#### Signature

public void setError(String errorMessage, String localizedErrorMessage)

#### Parameters

- **errorMessage**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The message stating the reason for the error.
- **localizedErrorMessage**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The translated error message.

#### Return Value

Type: void