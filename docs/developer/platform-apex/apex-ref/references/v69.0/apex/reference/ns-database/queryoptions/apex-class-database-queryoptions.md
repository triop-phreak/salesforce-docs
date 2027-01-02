---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e0b48b850de4d8e48b954afd72768db55ff01cb6c9951b2e5a6686012902e45
title: QueryOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/queryoptions/apex-class-database-queryoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-queryoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eef8221d8ef0d0fcf38d69cb882144bfbb4a891dc09a24763dea5e29033f95d
products:
  - Salesforce Platform
---

# QueryOptions Class

Contains an immutable configuration for the SOQL `SET OPTIONS` clause.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

Pass a `Database.QueryOptions` instance as a bind variable to the SOQL `SET OPTIONS` clause. Construct `Database.QueryOptions` instances by calling `Database.QueryOptions.builder()`, and then `build()` on the returned `Database.QueryOptionsBuilder` instance.

Use `Database.QueryOptions` with dynamic SOQL methods that support binds, including `Database.query`, `Database.queryWithBinds`, `Database.countQuery`, `Database.countQueryWithBinds`, `Database.getQueryLocator`, and `Database.getQueryLocatorWithBinds`.

Keep these considerations in mind.

-   After `build()`, the object is immutable. Use the `get*` methods to read values set on the builder.
-   Unset properties return `null` from their getters.
-   Only the query options that you explicitly set are applied. If not set, the platform performs the default query behavior.

## Example

This example builds a `Database.QueryOptions` object and binds the object in a query.


```apex
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withExplicitNamespace(true)
    .withDataspace('default')
    .withHonorEmptyStrings(false)
    .build();

List<Account> results = Database.queryWithBinds(
    'SELECT Id, Name, Age__c, ExPackageNS__Age__c FROM Account SET OPTIONS :opts',
    new Map<String, Object>{ 'opts' => opts },
    AccessLevel.USER_MODE
);
```

-   **[QueryOptions Methods](#queryoptions-methods)**  


## QueryOptions Methods

The following are methods for `QueryOptions`.

-   **[builder()](#builder)**  


    Returns a new `Database.QueryOptionsBuilder` with no options set.

-   **[getDataspace()](#getdataspace)**  


    Returns the dataspace name set on the builder, or `null` if unset.

-   **[getExplicitNamespace()](#getexplicitnamespace)**  


    Returns whether explicit namespace resolution is enabled, or `null` if unset.

-   **[getHonorEmptyStrings()](#gethonoremptystrings)**  


    Returns whether empty-string filter values are honored, or `null` if unset.


### `builder()`

Returns a new `Database.QueryOptionsBuilder` with no options set.

#### Signature

`public static Database.QueryOptionsBuilder builder()`



#### Return Value

Type: [Database.QueryOptionsBuilder](#builder)

A new `Database.QueryOptionsBuilder` with no options set.

### `getDataspace()`

Returns the dataspace name set on the builder, or `null` if unset.

#### Signature

`public String getDataspace()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The dataspace name, or `null` if unset. Never returns an empty string. Use when querying Data 360 Data Lake Objects (DLOs). For more information, see [SOQL SET OPTIONS](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_set_options.htm) in the *SOQL and SOSL Reference*.

### `getExplicitNamespace()`

Returns whether explicit namespace resolution is enabled, or `null` if unset.

#### Signature

`public Boolean getExplicitNamespace()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

`true` if explicit namespace resolution is enabled, `false` if it is disabled, or `null` if unset.

### `getHonorEmptyStrings()`

Returns whether empty-string filter values are honored, or `null` if unset.

#### Signature

`public Boolean getHonorEmptyStrings()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

`true` if empty-string filter values are honored, `false` if they aren't, or `null` if unset. For more information, see [SOQL SET OPTIONS](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_set_options.htm) in the *SOQL and SOSL Reference* .

