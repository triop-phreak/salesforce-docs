---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 751a30a1cfb6a880238081403080e127473726f6c4d0b701f0fabc831ea0e9ab
title: JsonValueOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/jsonvalueoutput/apex-class-auth-jsonvalueoutput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-jsonvalueoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0fff78f00369a477df9b3521602ebd5119f7a6b5d0499f56a4f5de66891c12e
products:
  - Salesforce Platform
---

# JsonValueOutput Class

Stores the output of the Get User Data from JSON String invocable action, which you can access in Flow Builder..

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

To implement single sign-on (SSO) with the authentication provider framework, you must set up a registration handler that creates and updates users who log in via the identity provider. To create and update users, the registration handler uses user information from the identity provider. Some identity providers return user information in an ID token or in a user info response. The ID token and user info response are formatted as JSON objects that can be deeply nested, which makes them difficult to parse. If you use Flow Builder for your registration handler, the Get User Data from JSON String invocable action makes it easier to get user information from these JSON objects. Use this action to retrieve a specific attribute value from the ID token or user info response.

The action takes two input values. The first input value is the ID token or user info response from the identity provider. This input value must be a JSON object that has been serialized into a string. The second input value is the JSON key that corresponds to the attribute value that you want to retrieve. Using these input values, the action parses the ID token or user info response. It outputs the attribute value and stores it in an instance of the `Auth.JsonValueOutput` class. Each instance of this class stores a single attribute. The attribute is stored in a property that corresponds to its data type in the identity provider response, such as `integerValue` for an integer.

For more information about this action and how you can use it, see these resources in Salesforce Help.

-   [Flow Core Action: Get User Data from JSON String](http://platform.flow_ref_elements_actions_generate_user_data.htm)
-   [Example: Authentication Provider Registration Handler Flow](https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_example.htm)

-   **[JsonValueOutput Constructors](#jsonvalueoutput-constructors)**  

-   **[JsonValueOutput Properties](#jsonvalueoutput-properties)**  


## JsonValueOutput Constructors

The following are constructors for `JsonValueOutput`.

-   **[JsonValueOutput(stringValue, booleanValue, integerValue, doubleValue, jsonStringValue, jsonArrayValue)](#jsonvalueoutputstringvalue-booleanvalue-integervalue-doublevalue-jsonstringvalue-jsonarrayvalue)**  


    The Get User Data from JSON String action in Flow Builder uses this constructor to create an instance of the `Auth.JsonValueOutput` class.


### `JsonValueOutput(stringValue, booleanValue, integerValue, doubleValue, jsonStringValue, jsonArrayValue)`

The Get User Data from JSON String action in Flow Builder uses this constructor to create an instance of the `Auth.JsonValueOutput` class.

#### Signature

`public JsonValueOutput(String stringValue, Boolean booleanValue, Integer integerValue, Double doubleValue, String jsonStringValue, String jsonArrayValue)`



#### Parameters

-   **_stringValue_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    If the attribute returned by the action is a string, it's stored in this parameter.

-   **_booleanValue_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    If the attribute returned by the action is a boolean value, it's stored in this parameter.

-   **_integerValue_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    If the attribute returned by the action is an integer value, it's stored in this parameter.

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    If the attribute returned by the action is a Double value, it's stored in this parameter.

-   **_jsonStringValue_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    If the attribute returned by the action is a JSON string, it's stored in this parameter.

-   **_jsonArrayValue_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    If the attribute returned by the action is a JSON array, it's formatted as a string and stored in this parameter.


## JsonValueOutput Properties

The following are properties for `JsonValueOutput`.

-   **[booleanValue](#booleanvalue)**  


    If the attribute returned by the action is a boolean value, it's stored in this property.

-   **[doubleValue](#doublevalue)**  


    If the attribute returned by the action is a Double value, it's stored in this property.

-   **[integerValue](#integervalue)**  


    If the attribute returned by the action is an integer, it's stored in this property.

-   **[jsonArrayValue](#jsonarrayvalue)**  


    If the attribute returned by the action is a JSON array, it's formatted as a string and stored in this property.

-   **[jsonStringValue](#jsonstringvalue)**  


    If the attribute returned by the action is a JSON string, it's stored in this property.

-   **[stringValue](#stringvalue)**  


    If the attribute returned by the action is a string, it's stored in this property.


### `booleanValue`

If the attribute returned by the action is a boolean value, it's stored in this property.

#### Signature

`public Boolean booleanValue {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `doubleValue`

If the attribute returned by the action is a Double value, it's stored in this property.

#### Signature

`public Double doubleValue {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `integerValue`

If the attribute returned by the action is an integer, it's stored in this property.

#### Signature

`public Integer integerValue {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `jsonArrayValue`

If the attribute returned by the action is a JSON array, it's formatted as a string and stored in this property.

#### Signature

`public String jsonArrayValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `jsonStringValue`

If the attribute returned by the action is a JSON string, it's stored in this property.

#### Signature

`public String jsonStringValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `stringValue`

If the attribute returned by the action is a string, it's stored in this property.

#### Signature

`public String stringValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

