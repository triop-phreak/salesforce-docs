---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab8c7e59e8b34741b78da6ba642301b25a6f1cbfbe9e2974afae499d43316729
title: ProcessDetail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/processdetail/apex-class-id-verification-processdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-processdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37b8dcdae9af35431f4e6f7c8dac928ff1dd66bc157db015c6217a43fa82edb4
products:
  - Health
---

# ProcessDetail Class

Contains the verification process details.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[ProcessDetail Constructors](#processdetail-constructors)**

- **[ProcessDetail Properties](#processdetail-properties)**

## ProcessDetail Constructors

The following are constructors for `ProcessDetail`.

- **[ProcessDetail(dataSourceType, searchObjectName, searchSequenceNo, searchType, searchResultUniqueIdField, searchResultFilter, searchResultSortOrder, optionalVerifierCount, apexClassName, verificationProcessFieldList, linkedVerificationProcessDetailName, retryLimit, isRetryAllowedAfterLimit, label, developerName, displayRecordFieldName)](#processdetaildatasourcetype-searchobjectname-searchsequenceno-searchtype-searchresultuniqueidfield-searchresultfilter-searchresultsortorder-optionalverifiercount-apexclassname-verificationprocessfieldlist-linkedverificationprocessdetailname-retrylimit-isretryallowedafterlimit-label-developername-displayrecordfieldname)**


    Creates an instance of the [`ProcessDetail`](#processdetail-class) class with the specified parameter values.

- **[ProcessDetail()](#processdetail)**


    Creates an instance of the [`ProcessDetail`](#processdetail-class) class.

### `ProcessDetail(dataSourceType, searchObjectName, searchSequenceNo, searchType, searchResultUniqueIdField, searchResultFilter, searchResultSortOrder, optionalVerifierCount, apexClassName, verificationProcessFieldList, linkedVerificationProcessDetailName, retryLimit, isRetryAllowedAfterLimit, label, developerName, displayRecordFieldName)`

Creates an instance of the [`ProcessDetail`](#processdetail-class) class with the specified parameter values.

#### Signature

`public ProcessDetail(String dataSourceType, String searchObjectName, Integer searchSequenceNo, String searchType, String searchResultUniqueIdField, String searchResultFilter, String searchResultSortOrder, Integer optionalVerifierCount, String apexClassName, id_verification.VerificationProcessFieldList verificationProcessFieldList, String linkedVerificationProcessDetailName, Integer retryLimit, Boolean isRetryAllowedAfterLimit, String label, String developerName, String displayRecordFieldName)`


#### Parameters

- _dataSourceType_

  - : Type: String

    Specifies the source type of the data.

- _searchObjectName_

  - : Type: String

    Specifies the API name of the object on which search is performed.

- _searchSequenceNo_

  - : Type: Integer

    Specifies the sequence in which the search is performed and the search result is displayed.

- _searchType_

  - : Type: String

    Specifies whether the search is text-based or object-based.

- _searchResultUniqueIdField_

  - : Type: String

    Specifies the unique idenfitying field of the selected search result.

- _searchResultFilter_

  - : Type: String

    Specifies the conditions used to filter search results.

- _searchResultSortOrder_

  - : Type: String

    Specifies the values used to sort search results.

- _optionalVerifierCount_

  - : Type: Integer

    Specifies the minimum number of optional verifiers that must be checked.

- _apexClassName_

  - : Type: String

    Specifies the apex class that’s used to search and verify data in an external system.

- _verificationProcessFieldList_

  - : Type: [id_verification.VerificationProcessFieldList](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verificationprocessfieldlist/apex-class-id-verification-verificationprocessfieldlist.md#verificationprocessfieldlist-class)

    Specifies the list of verification process fields.

- _linkedVerificationProcessDetailName_

  - : Type: String

    Specifies the name of the process detail for secondary search.

- _retryLimit_

  - : Type: Integer

    Specifies the retry limit to verify process details.

- _isRetryAllowedAfterLimit_

  - : Type: Boolean

    Indicates whether retry is allowed after the retry limit (`true`) or not (`false`). The default value is `false`.

- _label_

  - : Type: String

    Specifies the label for the process detail.

- _developerName_

  - : Type: String

    Specifies the developer name for the process detail.

- _displayRecordFieldName_

  - : Type: String

    Specifies the name of the field that contains details about the record that's shown to the user after identity verification is successful.

### `ProcessDetail()`

Creates an instance of the [`ProcessDetail`](#processdetail-class) class.

#### Signature

`public ProcessDetail()`


## ProcessDetail Properties

The following are properties for `ProcessDetail`.

- **[apexClassName](#apexclassname)**


    Specifies the apex class that’s used to search and verify data in an external system.

- **[dataSourceType](#datasourcetype)**


    Specifies the source type of the data.

- **[developerName](#developername)**


    Specifies the developer name for the process detail.

- **[displayRecordFieldName](#displayrecordfieldname)**


    Specifies the name of the field that contains details about the record that's shown to the user after identity verification is successful.

- **[isRetryAllowedAfterLimit](#isretryallowedafterlimit)**


    Indicates whether retry is allowed after the retry limit (`true`) or not (`false`). The default value is `false`.

- **[label](#label)**


    Specifies the label for the process detail.

- **[linkedVerificationProcessDetailName](#linkedverificationprocessdetailname)**


    Specifies the name of the process detail for secondary search.

- **[optionalVerifierCount](#optionalverifiercount)**


    Specifies the minimum number of optional verifiers that must be checked.

- **[retryLimit](#retrylimit)**


    Specifies the retry limit to verify process details.

- **[searchObjectName](#searchobjectname)**


    Specifies the API name of the object on which search is performed.

- **[searchResultFilter](#searchresultfilter)**


    Specifies the conditions used to filter search results.

- **[searchResultSortOrder](#searchresultsortorder)**


    Specifies the values used to sort search results.

- **[searchResultUniqueIdField](#searchresultuniqueidfield)**


    Specifies the unique idenfitying field of the selected search result.

- **[searchSequenceNo](#searchsequenceno)**


    Specifies the sequence in which the search is performed and the search result is displayed.

- **[searchType](#searchtype)**


    Specifies whether the search is text-based or object-based.

- **[verificationProcessFieldList](#verificationprocessfieldlist)**


    Specifies the list of verification process fields.

### `apexClassName`

Specifies the apex class that’s used to search and verify data in an external system.

#### Signature

`public String apexClassName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `dataSourceType`

Specifies the source type of the data.

Possible value is:

- `External`
- `Internal`

#### Signature

`public String dataSourceType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `developerName`

Specifies the developer name for the process detail.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `displayRecordFieldName`

Specifies the name of the field that contains details about the record that's shown to the user after identity verification is successful.

#### Signature

`public String displayRecordFieldName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `isRetryAllowedAfterLimit`

Indicates whether retry is allowed after the retry limit (`true`) or not (`false`). The default value is `false`.

#### Signature

`public Boolean isRetryAllowedAfterLimit {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `label`

Specifies the label for the process detail.

#### Signature

`public String label {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `linkedVerificationProcessDetailName`

Specifies the name of the process detail for secondary search.

#### Signature

`public String linkedVerificationProcessDetailName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `optionalVerifierCount`

Specifies the minimum number of optional verifiers that must be checked.

#### Signature

`public Integer optionalVerifierCount {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `retryLimit`

Specifies the retry limit to verify process details.

#### Signature

`public Integer retryLimit {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `searchObjectName`

Specifies the API name of the object on which search is performed.

#### Signature

`public String searchObjectName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `searchResultFilter`

Specifies the conditions used to filter search results.

For example, if the search is to perform only in a person account, use `isPerson = true`.

#### Signature

`public String searchResultFilter {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `searchResultSortOrder`

Specifies the values used to sort search results.

For example, if you want to sort the results by policy date and arrange them in a descending order, use `PolicyDate__c Desc`.

#### Signature

`public String searchResultSortOrder {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `searchResultUniqueIdField`

Specifies the unique idenfitying field of the selected search result.

#### Signature

`public String searchResultUniqueIdField {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `searchSequenceNo`

Specifies the sequence in which the search is performed and the search result is displayed.

#### Signature

`public Integer searchSequenceNo {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `searchType`

Specifies whether the search is text-based or object-based.

#### Signature

`public String searchType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `verificationProcessFieldList`

Specifies the list of verification process fields.

#### Signature

`public id_verification.VerificationProcessFieldList verificationProcessFieldList {get; set;}`


#### Property Value

Type: [id_verification.VerificationProcessFieldList](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verificationprocessfieldlist/apex-class-id-verification-verificationprocessfieldlist.md#verificationprocessfieldlist-class)
