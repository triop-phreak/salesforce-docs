---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc31d4a1e8e098cef4f5b04379a2f7c14869fa60c0fad4321996ba3d3cccc4b9
title: Custom Metadata Type Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/custommetadatatype/apex-methods-system-custom-metadata-types.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-custom-metadata-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36ead346653db4ec59fcdd7e866ee707797efaa093a227052834f0a0fa03ee33
products:
  - Salesforce Platform
---

# Custom Metadata Type Methods

Custom metadata types are customizable, deployable, packageable, and upgradeable application metadata. All custom metadata is exposed in the application cache, which allows access without repeated queries to the database. The metadata is then available for formula fields, validation rules, flows, Apex, and SOAP API. All methods are static.

## Usage

Custom metadata types methods are instance type methods and are called by and operate on a specific instance of a custom metadata type.

## Custom Metadata Types Example

The following example uses the `getAll()` method. The custom metadata type named Games has a field called _GameType__c_. This example determines if the field value of the first record is equal to the string _PC_.


```apex
List<Games__mdt> mcs = Games__mdt.getAll().values();
Boolean isPcGameType = false;
if (mcs[0].GameType__c == 'PC') {
    isPcGameType = true;
}
Assert.isTrue(isPcGameType);

```

-   **[getAll()](#getall)**  


    Returns a map containing custom metadata records for the specific custom metadata type. The map keys are the record DeveloperNames and the map values are the record sObjects.

-   **[getInstance(recordId)](#getinstancerecordid)**  


    Returns a single custom metadata type record sObject for a specified record ID. Returns null if no record matches the parameter.

-   **[getInstance(developerName)](#getinstancedevelopername)**  


    Returns a single custom metadata type record sObject for a specified developerName field of the custom metadata type object. Returns null if no record matches the parameter.

-   **[getInstance(qualifiedApiName)](#getinstancequalifiedapiname)**  


    Returns a single custom metadata type record sObject for a qualified API name. Returns null if no record matches the parameter.


## getAll()

Returns a map containing custom metadata records for the specific custom metadata type. The map keys are the record DeveloperNames and the map values are the record sObjects.

### Signature

`public Map<String, CustomMetadataType__mdt> getAll()`

### Return Value

Type: `Map<String, CustomMetadataType__mdt>`

### Usage

If no records are defined for the type, this method returns an empty map. To iterate over the list of custom metadata type record sObjects, use `getAll().values()`. Only the first 255 characters are returned for any field in a custom metadata type record, so longer text fields get truncated. If you want all the field data from a custom metadata type record, use a SOQL query.

### Example

This sample returns a map of all the records for a custom metadata type named `Games__mdt`.


```apex
Map<String, Games__mdt> mcs = Games__mdt.getAll();
```

## getInstance(recordId)

Returns a single custom metadata type record sObject for a specified record ID. Returns null if no record matches the parameter.

### Signature

`public CustomMetadataType__mdt getInstance(recordId)`

### Parameters

-   **_recordId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### Return Value

Type: `CustomMetadataType__mdt`

### Usage

Use this method to explicitly retrieve custom metadata type information at the user level. Only the first 255 characters of any field in a custom metadata type record are returned. Therefore, fields such as long text fields can be truncated. If you want all the field data from a custom metadata type record, use a SOQL query.

### Example

This sample returns a single record sObject for the custom metadata type named `Games_mdt` with _recordID_ specified as `m00000000000001`.


```apex
Games__mdt mc = Games__mdt.getInstance('m00000000000001');
```

## getInstance(developerName)

Returns a single custom metadata type record sObject for a specified developerName field of the custom metadata type object. Returns null if no record matches the parameter.

### Signature

`public CustomMetadataType__mdt getInstance(String developerName)`

### Parameters

-   **_developerName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### Return Value

Type: `CustomMetadataType__mdt`

### Usage

Use this method to return a single custom metadata type record for the specified _developerName_. The _developerName_ is the unique name of the custom metadata type object in the API. Only the first 255 characters of any field in a custom metadata type record are returned. Therefore, fields such as long text fields can be truncated. If you want all the field data from a custom metadata type record, use a SOQL query.

### Example

Returns a single record sObject for the custom metadata type named `Games_mdt` with _developerName_ specified as `FirstRecord`.


```apex
Games__mdt mc = Games__mdt.getInstance('FirstRecord');
```

## getInstance(qualifiedApiName)

Returns a single custom metadata type record sObject for a qualified API name. Returns null if no record matches the parameter.

### Signature

`public CustomMetadataType__mdt getInstance(String qualifiedApiName)`

### Parameters

-   **_qualifiedApiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### Return Value

Type: `CustomMetadataType__mdt`

### Usage

Use this method to return a single custom metadata type record for the specified _qualifiedApiName_. The _qualifiedApiName_ is a concatenation of the namespace prefix and developerName, and has this format: _namespacePrefix__developerName_. The developerName is the unique name of the custom metadata type object in the API. Only the first 255 characters of any field in a custom metadata type record are returned. Therefore, fields such as long text fields can be truncated. If you want all the field data from a custom metadata type record, use a SOQL query.

### Example

This sample returns a single record sObject for the custom metadata type named `Games_mdt` with _qualifiedApiName_ specified as `MyNamespace__FirstRecord`.


```apex
Games__mdt mc = Games__mdt.getInstance('MyNamespace__FirstRecord');

```

