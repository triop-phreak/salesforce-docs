---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c504b68f0e3f82de6c47d92c1566b559513050b0a71e29458dc54c7b30421ce
title: TokenUtility Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-pref-center/tokenutility/apex-class-pref-center-tokenutility.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-pref-center-tokenutility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3b254c4418fd5ae6614d67cee7ce30b6f6e902fe887f73bc0952043f37239bd
products:
  - Salesforce Platform
---

# TokenUtility Class

Generate authentication tokens to access preference forms.

## Namespace

[Pref_center](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-pref-center.md)

## Example

Call the `generateToken()` method to generate a single token for a specified Salesforce record ID:


```apex
Individual individual = [SELECT Id FROM Individual WITH USER_MODE LIMIT 1];
String token = pref_center.TokenUtility.generateToken(individual.Id);
// Do something with the token
System.debug(token);
```

Call the `generateTokens()` method to generate tokens in bulk when given a list of Salesforce record IDs:


```apex
List<Id> individualIds = new List<Id>();
// Get Ids of Individuals who have not opted out of tracking
for (Individual individual : [SELECT Id FROM Individual WHERE HasOptedOutTracking = false WITH USER_MODE]) {
    individualIds.add(individual.Id);    
}
// Generate tokens for the list of Individual record Ids
Map<String, String> tokens = pref_center.TokenUtility.generateTokens(individualIds);
String firstIndividualId = individualIds[0];
// The returned Map has the input record Id as key and the corresponding token as value
String tokenForFirstIndividual = tokens.get(firstIndividualId);
// Do something with the token
System.debug(tokenForFirstIndividual);
```

-   **[TokenUtility Methods](#tokenutility-methods)**  


## TokenUtility Methods

The following are methods for `TokenUtility`.

-   **[generateToken(tokenValue, tokenType)](#generatetokentokenvalue-tokentype)**  


    Returns the authentication token for the specified token value using the given token type.

-   **[generateToken(tokenValue)](#generatetokentokenvalue)**  


    Returns the authentication token for the specified token value using the default `standard` token type.

-   **[generateTokens(tokenValues, tokenType)](#generatetokenstokenvalues-tokentype)**  


    Returns the authentication tokens in the form of a map, where the map key is the input value to be tokenized and the map value is the corresponding token. The given token type is used to generate the tokens.

-   **[generateTokens(tokenValues)](#generatetokenstokenvalues)**  


    Returns the generated tokens in the form of a map. This method uses the default standard token type to generate the tokens.


### `generateToken(tokenValue, tokenType)`

Returns the authentication token for the specified token value using the given token type.

#### Signature

`public static String generateToken(String tokenValue, pref_center.TokenType tokenType)`



#### Parameters

-   **_tokenValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The value passed to `LoadParameters.getRecordId()` and `SubmitParameters.getRecordId()`. Identifies the entity that the preference form is acting on.
-   **_tokenType_**: Type: [pref_center.TokenType](https://developer.salesforce.com/docs/platform/apex-ref/references/tokentype/apex-enum-pref-center-tokentype.md) Specifies the type of the value to be encrypted with authentication tokens.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `generateToken(tokenValue)`

Returns the authentication token for the specified token value using the default `standard` token type.

#### Signature

`public static String generateToken(String tokenValue)`



#### Parameters

-   **_tokenValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies the entity that the preference form is acting on. The value passed to `LoadParameters.getRecordId() `and `SubmitParameters.getRecordId()`.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `generateTokens(tokenValues, tokenType)`

Returns the authentication tokens in the form of a map, where the map key is the input value to be tokenized and the map value is the corresponding token. The given token type is used to generate the tokens.

#### Signature

`public static Map<String,String> generateTokens(List<String> tokenValues, pref_center.TokenType tokenType)`



#### Parameters

-   **_tokenValues_**: Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> The values passed to `LoadParameters.getRecordId() `and `SubmitParameters.getRecordId()`. Identifies the entity that the preference form is acting on. Contains multiple values to be encrypted with authentication tokens.
-   **_tokenType_**: Type: [pref_center.TokenType](https://developer.salesforce.com/docs/platform/apex-ref/references/tokentype/apex-enum-pref-center-tokentype.md) Specifies the type of the value to be encrypted with authentication tokens.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `generateTokens(tokenValues)`

Returns the generated tokens in the form of a map. This method uses the default standard token type to generate the tokens.

#### Signature

`public static Map<String,String> generateTokens(List<String> tokenValues)`



#### Parameters

-   **_tokenValues_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> The list of string values passed to `LoadParameters.getRecordId()` and `SubmitParameters.getRecordId().` Contains multiple values to be encrypted with authentication tokens.

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>, where the map key is the input value to be tokenized and the map value is the corresponding token.

