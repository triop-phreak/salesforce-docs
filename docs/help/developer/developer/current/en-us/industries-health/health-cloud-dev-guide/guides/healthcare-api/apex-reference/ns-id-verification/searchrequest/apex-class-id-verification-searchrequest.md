---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b0f41f6b4ab2cda44aa7642b25829292c4f3640b053b5ff5abee06aeee26518
title: SearchRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/searchrequest/apex-class-id-verification-searchrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-searchrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccdb0c7ac56ae557e8b99df4d8fa227471a90a95516b71d338b3652ff5bb3ae9
products:
  - Health
---

# SearchRequest Class

Contains information about the search request data. The search request represents search filters for object-based search, search terms for text-based search, and the verification context that includes the process definition, process details, and process fields.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SearchRequest Constructors](#searchrequest-constructors)**

- **[SearchRequest Properties](#searchrequest-properties)**

## SearchRequest Constructors

The following are constructors for `SearchRequest`.

- **[SearchRequest(searchTerm, searchFilters, verificationContext)](#searchrequestsearchterm-searchfilters-verificationcontext)**


    Creates an instance of the [`SearchRequest`](#searchrequest-class) class with the specified parameter values.

- **[SearchRequest()](#searchrequest)**


    Creates an instance of the [`SearchRequest`](#searchrequest-class) class.

### `SearchRequest(searchTerm, searchFilters, verificationContext)`

Creates an instance of the [`SearchRequest`](#searchrequest-class) class with the specified parameter values.

#### Signature

`public SearchRequest(String searchTerm, List<id_verification.FieldValue> searchFilters, id_verification.VerificationContext verificationContext)`


#### Parameters

- _searchTerm_

  - : Type: String

    Required. Specifies the search term for the account to use when performing a search.

- _searchFilters_

  - : Type: List\<id_verification.FieldValue>

    Specifies the search criteria used for the object-based search.

- _verificationContext_

  - : Type: id_verification.VerificationContext

    Required. Specifies the object that contains the setup data and context required to perform the search.

### `SearchRequest()`

Creates an instance of the [`SearchRequest`](#searchrequest-class) class.

#### Signature

`public SearchRequest()`


## SearchRequest Properties

The following are properties for `SearchRequest`.

- **[searchFilters](#searchfilters)**


    Specifies the search criteria used for the object-based search.

- **[searchTerm](#searchterm)**


    Specifies the search term for the account to use when performing a search.

- **[verificationContext](#verificationcontext)**


    Specifies the object that contains the setup data and context required to perform the search.

### `searchFilters`

Specifies the search criteria used for the object-based search.

#### Signature

`public List<id_verification.FieldValue> searchFilters {get; set;}`


#### Property Value

Type: List\<[id_verification.FieldValue](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/fieldvalue/apex-class-id-verification-fieldvalue.md#fieldvalue-class)>

### `searchTerm`

Specifies the search term for the account to use when performing a search.

#### Signature

`public String searchTerm {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `verificationContext`

Specifies the object that contains the setup data and context required to perform the search.

#### Signature

`public id_verification.VerificationContext verificationContext {get; set;}`


#### Property Value

Type: [id_verification.VerificationContext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verificationcontext/apex-class-id-verification-verificationcontext.md#verificationcontext-class)
