---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 243993a19ad66b2244840c4a9dd7289803d279fd40f6827799e29dca80fefe7b
title: VerificationContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/verificationcontext/apex-class-id-verification-verificationcontext.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-verificationcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d807279a4224d5968bcb87edecba0f84f066bae9c17cb7edc880fa629d7957
products:
  - Health
---

# VerificationContext Class

Contains information about the verification context, including the process definition, selected search result, selected verified result, and verified result.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[VerificationContext Constructors](#verificationcontext-constructors)**

- **[VerificationContext Properties](#verificationcontext-properties)**

## VerificationContext Constructors

The following are constructors for `VerificationContext`.

- **[VerificationContext(processDefinition, selectedSearchResult, selectedVerifiedResult, verifiedResult, message, isSuccess)](#verificationcontextprocessdefinition-selectedsearchresult-selectedverifiedresult-verifiedresult-message-issuccess)**


    Creates an instance of the [`VerificationContext`](#verificationcontext-class) class with the specified parameter values.

- **[VerificationContext(processDefinition)](#verificationcontextprocessdefinition)**


    Creates an instance of the [`VerificationContext`](#verificationcontext-class) class with the specified parameter values.

- **[VerificationContext()](#verificationcontext)**


    Creates an instance of the [`VerificationContext`](#verificationcontext-class) class.

### `VerificationContext(processDefinition, selectedSearchResult, selectedVerifiedResult, verifiedResult, message, isSuccess)`

Creates an instance of the [`VerificationContext`](#verificationcontext-class) class with the specified parameter values.

#### Signature

`public VerificationContext(id_verification.ProcessDefinition processDefinition, id_verification.SelectedSearchResult selectedSearchResult, id_verification.SelectedVerifiedResult selectedVerifiedResult, id_verification.VerifiedResult verifiedResult, String message, Boolean isSuccess)`


#### Parameters

- _processDefinition_

  - : Type: [id_verification.ProcessDefinition](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/processdefinition/apex-class-id-verification-processdefinition.md#processdefinition-class)

    Required. Represents the identity verification process definition.

- _selectedSearchResult_

  - : Type: [id_verification.SelectedSearchResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/selectedsearchresult/apex-class-id-verification-selectedsearchresult.md#selectedsearchresult-class)

    Required. Represents the details of the object and fields to appear in the search result.

- _selectedVerifiedResult_

  - : Type: [id_verification.SelectedVerifiedResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/selectedverifiedresult/apex-class-id-verification-selectedverifiedresult.md#selectedverifiedresult-class)

    Represents the data from primary search, which is used for secondary search.

- _verifiedResult_

  - : Type: [id_verification.VerifiedResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifiedresult/apex-class-id-verification-verifiedresult.md#verifiedresult-class)

    Represents the verified result.

- _message_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Indicates the request response message.

- _isSuccess_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

    Indicates whether the verification result is successful or not.

### `VerificationContext(processDefinition)`

Creates an instance of the [`VerificationContext`](#verificationcontext-class) class with the specified parameter values.

#### Signature

`public VerificationContext(id_verification.ProcessDefinition processDefinition)`


#### Parameters

- _processDefinition_

  - : Type: [id_verification.ProcessDefinition](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/processdefinition/apex-class-id-verification-processdefinition.md#processdefinition-class)

    Required. Represents the identity verification process definition.

### `VerificationContext()`

Creates an instance of the [`VerificationContext`](#verificationcontext-class) class.

#### Signature

`public VerificationContext()`


## VerificationContext Properties

The following are properties for `VerificationContext`.

- **[isSuccess](#issuccess)**


    Indicates whether the verification result is successful or not.

- **[message](#message)**


    Indicates the request response message.

- **[processDefinition](#processdefinition)**


    Represents the identity verification process definition.

- **[selectedSearchResult](#selectedsearchresult)**


    Represents the details of the object and fields to appear in the search result.

- **[selectedVerifiedResult](#selectedverifiedresult)**


    Represents the data from primary search, which is used for secondary search.

- **[verifiedResult](#verifiedresult)**


    Represents the verified result.

### `isSuccess`

Indicates whether the verification result is successful or not.

#### Signature

`public Boolean isSuccess {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `message`

Indicates the request response message.

#### Signature

`public String message {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `processDefinition`

Represents the identity verification process definition.

#### Signature

`public id_verification.ProcessDefinition processDefinition {get; set;}`


#### Property Value

Type: [id_verification.ProcessDefinition](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/processdefinition/apex-class-id-verification-processdefinition.md#processdefinition-class)

### `selectedSearchResult`

Represents the details of the object and fields to appear in the search result.

#### Signature

`public id_verification.SelectedSearchResult selectedSearchResult {get; set;}`


#### Property Value

Type: [id_verification.SelectedSearchResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/selectedsearchresult/apex-class-id-verification-selectedsearchresult.md#selectedsearchresult-class)

### `selectedVerifiedResult`

Represents the data from primary search, which is used for secondary search.

#### Signature

`public id_verification.SelectedVerifiedResult selectedVerifiedResult {get; set;}`


#### Property Value

Type: [id_verification.SelectedVerifiedResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/selectedverifiedresult/apex-class-id-verification-selectedverifiedresult.md#selectedverifiedresult-class)

### `verifiedResult`

Represents the verified result.

#### Signature

`public id_verification.VerifiedResult verifiedResult {get; set;}`


#### Property Value

Type: [id_verification.VerifiedResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifiedresult/apex-class-id-verification-verifiedresult.md#verifiedresult-class)
