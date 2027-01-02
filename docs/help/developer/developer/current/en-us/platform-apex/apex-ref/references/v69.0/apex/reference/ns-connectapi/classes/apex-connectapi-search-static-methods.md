---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05d75450893eb2670ddb766f9ee54aa95ce3c5cfd1d02de957be8f233ebf8480
title: Search Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-search-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-search-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47999429e4f3ec365171843a2dd0e3de7b23380e56640f2fa3346c88f57cece7
products:
  - Salesforce Platform
---

# Search Class

Search objects using keywords or a natural language query.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Search Methods

These methods are for `Search`. All methods are static.

-   **[answer(q)](#answerq)**  


    Search objects using a natural language query and return an answer.

-   **[answer(q, objectApiName)](#answerq-objectapiname)**  


    Search an object using a natural language query and return an answer.

-   **[answer(q, objectApiName, displayFields)](#answerq-objectapiname-displayfields)**  


    Search an object using a natural language query and display fields.

-   **[findAndGroup(q)](#findandgroupq)**  


    Search objects using keyword search and return result groups.

-   **[findAndGroup(q, configurationName)](#findandgroupq-configurationname)**  


    Search objects using keyword search and a configuration. The search returns result groups.

-   **[findAndGroup(q, configurationName, highlights)](#findandgroupq-configurationname-highlights)**  


    Search objects using keyword search, a configuration, and highlights. The search returns result groups.

-   **[find(objectApiName, request)](#findobjectapiname-request)**  


    Search an object using keywords and return results.


### `answer(q)`

Search objects using a natural language query and return an answer.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SearchAnswer answer(String q)`



#### Parameters

- _q_

    - : Type: String

      Natural language query to search for in the org.

#### Return Value

Type: [`ConnectApi.SearchAnswer`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-answe.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `answer(q, objectApiName)`

Search an object using a natural language query and return an answer.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SearchAnswer answer(String q, String objectApiName)`



#### Parameters

- _q_

    - : Type: String

      Natural language query to search for in the org.

- _objectApiName_

    - : Type: String

      API name of the object.

#### Return Value

Type: [`ConnectApi.SearchAnswer`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-answe.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `answer(q, objectApiName, displayFields)`

Search an object using a natural language query and display fields.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SearchAnswer answer(String q, String objectApiName, List<String> displayFields)`



#### Parameters

- _q_

    - : Type: String

      Natural language query to search for in the org.

- _objectApiName_

    - : Type: String

      API name of the object.

- _displayFields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of fields to display and return in the search answer. The default is the citation field.

#### Return Value

Type: [`ConnectApi.SearchAnswer`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-answe.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `findAndGroup(q)`

Search objects using keyword search and return result groups.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SearchResultGroups findAndGroup(String q)`



#### Parameters

- _q_

    - : Type: String

      One or more keywords to search for in the org.

#### Return Value

Type: [`ConnectApi.SearchResultGroups`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-result.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `findAndGroup(q, configurationName)`

Search objects using keyword search and a configuration. The search returns result groups.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SearchResultGroups findAndGroup(String q, String configurationName)`



#### Parameters

- _q_

    - : Type: String

      One or more keywords to search for in the org.

- _configurationName_

    - : Type: String

      Search configuration to apply.

#### Return Value

Type: [`ConnectApi.SearchResultGroups`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-result.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `findAndGroup(q, configurationName, highlights)`

Search objects using keyword search, a configuration, and highlights. The search returns result groups.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SearchResultGroups findAndGroup(String q, String configurationName, Boolean highlights)`



#### Parameters

- _q_

    - : Type: String

      One or more keywords to search for in the org.

- _configurationName_

    - : Type: String

      Search configuration to apply.

- _highlights_

    - : Type: Boolean

      Specifies whether search generates a text highlight (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.SearchResultGroups`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-result.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `find(objectApiName, request)`

Search an object using keywords and return results.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ScopedSearchResults find(String objectApiName, ConnectApi.SearchRequest request)`



#### Parameters

- _objectApiName_

    - : Type: String

      API name of the object to search.

- _request_

    - : Type: [`ConnectApi.SearchRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-search-reques.md)

      `ConnectApi.SearchRequest` input class with more information about what and how to search.

#### Return Value

Type: [`ConnectApi.ScopedSearchResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scoped-search-result.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

## Search Test Methods

These test methods are for `Search`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestAnswer(q, result)`

Registers a `ConnectApi.SearchAnswer` object to be returned when the matching `answer(q)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

63.0

#### Signature

`public static Void setTestAnswer(String q, ConnectApi.SearchAnswer result)`



#### Parameters

- _q_

    - : Type: String

      Natural language query to search for in the org.

- _result_

    - : Type: [`ConnectApi.SearchAnswer`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-answe.md)

      Object containing test data.

#### Return Value

Type: Void

### `setTestAnswer(q, objectApiName, result)`

Registers a `ConnectApi.SearchAnswer` object to be returned when the matching `answer(q, objectApiName)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

63.0

#### Signature

`public static Void setTestAnswer(String q, String objectApiName, ConnectApi.SearchAnswer result)`



#### Parameters

- _q_

    - : Type: String

      Natural language query to search for in the org.

- _objectApiName_

    - : Type: String

      API name of the object.

- _result_

    - : Type: [`ConnectApi.SearchAnswer`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-answe.md)

      Object containing test data.

#### Return Value

Type: Void

### `setTestAnswer(q, objectApiName, displayFields, result)`

Registers a `ConnectApi.SearchAnswer` object to be returned when the matching `answer(q, objectApiName, displayFields)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

62.0

#### Signature

`public static Void setTestAnswer(String q, String objectApiName, List<String> displayFields, ConnectApi.SearchAnswer result)`



#### Parameters

- _q_

    - : Type: String

      Natural language query to search for in the org.

- _objectApiName_

    - : Type: String

      API name of the object.

- _displayFields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of fields to display and return in the search results. By default, the fields displayed are defined by the search layout.

- _result_

    - : Type: [`ConnectApi.SearchAnswer`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-answe.md)

      Object containing test data.

#### Return Value

Type: Void

### `setTestFindAndGroup(q, result)`

Registers a `ConnectApi.SearchResultGroups` object to be returned when the matching `findAndGroup(q)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

63.0

#### Signature

`public static Void setTestFindAndGroup(String q, ConnectApi.SearchResultGroups result)`



#### Parameters

- _q_

    - : Type: String

      One or more keywords to search for in the org.

- _result_

    - : Type: [`ConnectApi.SearchResultGroups`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-result.md)

      Object containing test data.

#### Return Value

Type: Void

### `setTestFindAndGroup(q, configurationName, result)`

Registers a `ConnectApi.SearchResultGroups` object to be returned when the matching `findAndGroup(q, configurationName)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

63.0

#### Signature

`public static Void setTestFindAndGroup(String q, String configurationName, ConnectApi.SearchResultGroups result)`



#### Parameters

- _q_

    - : Type: String

      One or more keywords to search for in the org.

- _configurationName_

    - : Type: String

      Search configuration to apply.

- _result_

    - : Type: [`ConnectApi.SearchResultGroups`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-result.md)

      Object containing test data.

#### Return Value

Type: Void

### `setTestFindAndGroup(q, configurationName, highlights, result)`

Registers a `ConnectApi.SearchResultGroups` object to be returned when the matching `findAndGroup(q, configurationName, highlights)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

63.0

#### Signature

`public static Void setTestFindAndGroup(String q, String configurationName, Boolean highlights, ConnectApi.SearchResultGroups result)`



#### Parameters

- _q_

    - : Type: String

      One or more keywords to search for in the org.

- _configurationName_

    - : Type: String

      Search configuration to apply.

- _highlights_

    - : Type: Boolean

      Specifies whether search generates a text highlight (`true`) or not (`false`).

- _result_

    - : Type: [`ConnectApi.SearchResultGroups`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-search-result.md)

      Object containing test data.

#### Return Value

Type: Void

### `setTestFind(objectApiName, request, result)`

Registers a `ConnectApi.ScopedSearchResults` object to be returned when the matching `find(objectApiName, request)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

63.0

#### Signature

`public static Void setTestFind(String objectApiName, ConnectApi.SearchRequest request, ConnectApi.ScopedSearchResults result)`



#### Parameters

- _objectApiName_

    - : Type: String

      API name of the object to search.

- _request_

    - : Type: [`ConnectApi.SearchRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-search-reques.md)

      `ConnectApi.SearchRequest` input class with more information about what and how to search.

- _result_

    - : Type: [`ConnectApi.ScopedSearchResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scoped-search-result.md)

      Object containing test data.

#### Return Value

Type: Void

