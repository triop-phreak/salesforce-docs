---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79b41a6704ca7e179163833343b7b847661d99d585cea084a71dac530076a05b
title: ApexMap Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/apex/reference/ns-embeddedai/apexmap/apex-class-embeddedai-apexmap.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-class-embeddedai-apexmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e620dfcda699cd04bd3e38f0b3e8f968eae1d5b954d2d9556d9696b452cbd4f
products:
  - Life Sciences
---

# ApexMap Class

Create, clone, and convert string based key-value pairs to a JSON string format.

## Namespace

[embeddedai](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/apex-namespace-embeddedai.md)

- **[ApexMap Constructors](#apexmap-constructors)**


    Learn more about the constructors available with the ApexMap class.

- **[ApexMap Properties](#apexmap-properties)**

- **[ApexMap Methods](#apexmap-methods)**


    Create a copy of the ApexMap object and convert key-value pairs to string format.

## ApexMap Constructors

Learn more about the constructors available with the ApexMap class.

The `ApexMap` class includes these constructors.

- **[ApexMap(key, value)](#apexmapkey-value)**


    Initializes a new instance of the ApexMap class by assigning the specified key and value. This constructor creates a single key–value entry that can be included in an embedded AI Apex map for passing contextual data to embedded AI logic.

- **[ApexMap()](#apexmap)**


    Initializes the ApexMap class.

### `ApexMap(key, value)`

Initializes a new instance of the ApexMap class by assigning the specified key and value. This constructor creates a single key–value entry that can be included in an embedded AI Apex map for passing contextual data to embedded AI logic.

#### Signature

`public ApexMap(String key, String value)`


#### Parameters

- **_key_**:

  Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

  The unique identifier for an entry in the embedded AI Apex map. This key references and retrieves the associated value during embedded AI processing.

- **_value_**:

  Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

  The data associated with the specified key in the embedded AI Apex map. This value stores the contextual information consumed by embedded AI logic.

### `ApexMap()`

Initializes the ApexMap class.

#### Signature

`public ApexMap()`


## ApexMap Properties

These are the properties for `ApexMap`.

- **[key](#key)**


    Represents key of the key-value pair. This property is used to store the unique ID or name of the data.

- **[value](#value)**


    Represents value of the key-value pair. This property is used to store the data associated with the key.

### `key`

Represents key of the key-value pair. This property is used to store the unique ID or name of the data.

#### Signature

`public String key {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `value`

Represents value of the key-value pair. This property is used to store the data associated with the key.

#### Signature

`public String value {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## ApexMap Methods

Create a copy of the ApexMap object and convert key-value pairs to string format.

These are the methods for `ApexMap`.

- **[toString()](#tostring)**


    Returns a string representation of the `ApexMap` object.

### `toString()`

Returns a string representation of the `ApexMap` object.

#### Signature

`public String toString()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
