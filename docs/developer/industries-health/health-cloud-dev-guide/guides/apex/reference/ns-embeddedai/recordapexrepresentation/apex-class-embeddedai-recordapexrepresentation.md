---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 575e5652f30ac4f09d4f7d8a210eb3d40154d2333b62cda1f4ae70e4ae4c5fee
title: RecordApexRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/apex/reference/ns-embeddedai/recordapexrepresentation/apex-class-embeddedai-recordapexrepresentation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-class-embeddedai-recordapexrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b424863dca6ced5cfdf4924c81536f8999daad09b938d97b6d79621b9d3e8f4
products:
  - Life Sciences
---

# RecordApexRepresentation Class

Contains properties and a method to create a serializable representation of a record and its associated data for AI service integration and data processing.

## Namespace

[embeddedai](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/apex-namespace-embeddedai.md)

- **[RecordApexRepresentation Constructors](#recordapexrepresentation-constructors)**


    Learn more about the constructors available with the RecordApexRepresentation class.

- **[RecordApexRepresentation Properties](#recordapexrepresentation-properties)**

- **[RecordApexRepresentation Methods](#recordapexrepresentation-methods)**


    Create detailed, hierarchical record objects and convert them to a custom JSON string for structured AI input.

## RecordApexRepresentation Constructors

Learn more about the constructors available with the RecordApexRepresentation class.

The `RecordApexRepresentation` class includes these constructors.

- **[RecordApexRepresentation(objectType, recordData, relatedRecordData)](#recordapexrepresentationobjecttype-recorddata-relatedrecorddata)**


    Initializes a new instance of the RecordApexRepresentation class with the specified object type, primary record data, and related record data. This constructor represents a structured record and its relationships for consumption by embedded AI logic.

- **[RecordApexRepresentation()](#recordapexrepresentation)**


    Initializes the RecordApexRepresentation class.

### `RecordApexRepresentation(objectType, recordData, relatedRecordData)`

Initializes a new instance of the RecordApexRepresentation class with the specified object type, primary record data, and related record data. This constructor represents a structured record and its relationships for consumption by embedded AI logic.

#### Signature

`public RecordApexRepresentation(String objectType, List<embeddedai.ApexMap> recordData, List<embeddedai.RecordApexRepresentation> relatedRecordData)`


#### Parameters

- **_objectType_**:

  Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

  The object type represented by this record (for example, Account, Case, or a custom object). This value defines the context in which the record data is interpreted by embedded AI processing.

- **_recordData_**:

  Type: List\<[embeddedai.ApexMap](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/apexmap/apex-class-embeddedai-apexmap.md#apexmap-class)\>

  The field-level data for the primary record as a collection of key–value pairs. Each ApexMap entry corresponds to a field name and its associated value used to construct the record context.

- **_relatedRecordData_**:

  Type: List\<[embeddedai.RecordApexRepresentation](#recordapexrepresentation-class)\>

  Related records associated with the primary record. Each entry represents a related object and its data, enabling hierarchical or relational record context to be passed to embedded AI logic.

### `RecordApexRepresentation()`

Initializes the RecordApexRepresentation class.

#### Signature

`public RecordApexRepresentation()`


## RecordApexRepresentation Properties

The following are properties for `RecordApexRepresentation`.

- **[objectType](#objecttype)**


    Stores the type of the object.

- **[recordData](#recorddata)**


    Stores a list of objects, where each object holds a key-value pair.

- **[relatedRecordData](#relatedrecorddata)**


    Stores a list that contains a child or related records associated with the record data.

### `objectType`

Stores the type of the object.

#### Signature

`public String objectType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `recordData`

Stores a list of objects, where each object holds a key-value pair.

#### Signature

`public List<embeddedai.ApexMap> recordData {get; set;}`


#### Property Value

Type: [List\<embeddedai.ApexMap>](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/apexmap/apex-class-embeddedai-apexmap.md#apexmap-class)

### `relatedRecordData`

Stores a list that contains a child or related records associated with the record data.

#### Signature

`public List<embeddedai.RecordApexRepresentation> relatedRecordData {get; set;}`


#### Property Value

Type: [List\<embeddedai.RecordApexRepresentation>](#recordapexrepresentation-class)

## RecordApexRepresentation Methods

Create detailed, hierarchical record objects and convert them to a custom JSON string for structured AI input.

The following are methods for `RecordApexRepresentation`.

- **[toRecordApexRep(jsonString)](#torecordapexrepjsonstring)**


    Converts a JSON-formatted string into a RecordApexRepresentation instance. This method parses the provided JSON and constructs a structured record representation that can be used by embedded AI logic.

- **[toString()](#tostring)**


    Returns a structured JSON string representation of the `RecordApexRepresentation` object and its nested related records.

### `toRecordApexRep(jsonString)`

Converts a JSON-formatted string into a RecordApexRepresentation instance. This method parses the provided JSON and constructs a structured record representation that can be used by embedded AI logic.

#### Signature

`public static embeddedai.RecordApexRepresentation toRecordApexRep(String jsonString)`


#### Parameters

- **_jsonString_**:

  Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

  The JSON-formatted string containing record data and related record information to be converted into a RecordApexRepresentation object.

#### Return Value

Type: embeddedai.RecordApexRepresentation

Returns a RecordApexRepresentation instance populated with the data parsed from the provided JSON string.

### `toString()`

Returns a structured JSON string representation of the `RecordApexRepresentation` object and its nested related records.

#### Signature

`public String toString()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
