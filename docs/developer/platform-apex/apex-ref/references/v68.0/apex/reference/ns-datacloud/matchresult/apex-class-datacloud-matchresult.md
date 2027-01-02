---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2b84a48bfce84fe8377b89def73b174b870df9fcc8ced0ac1808ffe6b327105
title: MatchResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datacloud/matchresult/apex-class-datacloud-matchresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datacloud-matchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 511a7713e8247c568d1c6543216e312818e8d5e33c8c92653f82681754315329
products:
  - Salesforce Platform
---

# MatchResult Class

Represents the duplicate results for a matching rule.

## Namespace

[Datacloud](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datacloud.md#datacloud-namespace)

-   **[MatchResult Methods](#matchresult-methods)**  


## MatchResult Methods

The following are methods for `MatchResult`.

-   **[getEntityType()](#getentitytype)**  


    Returns the entity type of the matching rule.

-   **[getErrors()](#geterrors)**  


    Returns errors that occurred during matching for the matching rule.

-   **[getMatchEngine()](#getmatchengine)**  


    Returns the match engine for the matching rule.

-   **[getMatchRecords()](#getmatchrecords)**  


    Returns information about the duplicates for the matching rule.

-   **[getRule()](#getrule)**  


    Returns the developer name of the matching rule.

-   **[getSize()](#getsize)**  


    Returns the number of duplicates detected by the matching rule.

-   **[isSuccess()](#issuccess)**  


    Returns `false` if there’s an error with the matching rule, and `true` if the matching rule successfully ran.


### getEntityType()

Returns the entity type of the matching rule.

#### Signature

`public String getEntityType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getErrors()

Returns errors that occurred during matching for the matching rule.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: List\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-class)>

### getMatchEngine()

Returns the match engine for the matching rule.

#### Signature

`public String getMatchEngine()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getMatchRecords()

Returns information about the duplicates for the matching rule.

#### Signature

`public List<Datacloud.MatchRecord> getMatchRecords()`



#### Return Value

Type: List\<[Datacloud.MatchRecord](https://developer.salesforce.com/docs/platform/apex-ref/references/matchrecord/apex-class-datacloud-matchrecord.md#matchrecord-class)>

### getRule()

Returns the developer name of the matching rule.

#### Signature

`public String getRule()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSize()

Returns the number of duplicates detected by the matching rule.

#### Signature

`public Integer getSize()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### isSuccess()

Returns `false` if there’s an error with the matching rule, and `true` if the matching rule successfully ran.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

