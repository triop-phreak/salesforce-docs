---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4fe7cc5e46f226a30cc6b6bb6d6b97d8fbfe712b9d8706786ae64ce0e17358ba
title: OrderItemImporter Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_RichMessaging_OrderItemImporter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56c1504468fbeb6dbe021f0932424320ecbfedbace2b66fc8937602403401947
description: Represents the importer information for an order item.The country of origin for the imported order item.The country of origin variable for the imported order item.The name of the importer.The name variable of the importer.The address of the importer.The address variable of the importer.
---
# OrderItemImporter Class

Represents the importer information for an order item.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_RichMessaging.htm "Provides objects and methods for handling content in enhanced Messaging channels.")

- **[OrderItemImporter Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_properties)**

## OrderItemImporter Properties

The following are properties for OrderItemImporter.

- **[countryOfOrigin](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_countryOfOrigin)**  
    The country of origin for the imported order item.
- **[countryOfOriginValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_countryOfOriginValue)**  
    The country of origin variable for the imported order item.
- **[name](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_name)**  
    The name of the importer.
- **[nameValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_nameValue)**  
    The name variable of the importer.
- **[address](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_address)**  
    The address of the importer.
- **[addressValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_OrderItemImporter.htm#apex_RichMessaging_OrderItemImporter_addressValue)**  
    The address variable of the importer.

### countryOfOrigin

The country of origin for the imported order item.

#### Signature

public String countryOfOrigin {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### countryOfOriginValue

The country of origin variable for the imported order item.

#### Signature

public String countryOfOriginValue {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### name

The name of the importer.

#### Signature

public String name {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### nameValue

The name variable of the importer.

#### Signature

public String nameValue {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### address

The address of the importer.

#### Signature

public RichMessaging.Address address {get; set;}

#### Property Value

Type: [RichMessaging.Address](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_Address.htm#apex_class_RichMessaging_Address "Represents a postal address.")

### addressValue

The address variable of the importer.

#### Signature

public RichMessaging.Address addressValue {get; set;}

#### Property Value

Type: [RichMessaging.Address](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_RichMessaging_Address.htm#apex_class_RichMessaging_Address "Represents a postal address.")