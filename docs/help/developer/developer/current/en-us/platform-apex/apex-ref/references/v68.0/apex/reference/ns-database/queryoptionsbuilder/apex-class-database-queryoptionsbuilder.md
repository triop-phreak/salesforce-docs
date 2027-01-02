---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5364e8a7232532217b77e8584aa58893815df74d8cf29cc73a0fdbb62946cf6c
title: QueryOptionsBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/queryoptionsbuilder/apex-class-database-queryoptionsbuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-queryoptionsbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 969517f915e838bdee3a33390408f6b9f0cf705498a3e21b07cfdd6453613c73
products:
  - Salesforce Platform
---

# QueryOptionsBuilder Class

Contains methods to build an immutable `Database.QueryOptions` instance.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

See the Usage section of the [QueryOptions Class](https://developer.salesforce.com/docs/platform/apex-ref/references/queryoptions/apex-class-database-queryoptions.md#queryoptions-class).

## Example

This example chains Data 360 options on the builder and runs a DLO query.


```apex
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withDataspace('default')
    .withHonorEmptyStrings(true)
    .build();

List<sObject> results = Database.query(
    'SELECT Id, EmailOptIn__c FROM CustomerProfile__dlm ' +
    'WHERE EmailOptIn__c = \'\' SET OPTIONS :opts'
);
```

-   **[QueryOptionsBuilder Methods](#queryoptionsbuilder-methods)**  


## QueryOptionsBuilder Methods

The following are methods for `QueryOptionsBuilder`.

-   **[build()](#build)**  


    Returns an immutable `Database.QueryOptions` object that reflects the current builder state.

-   **[withDataspace(value)](#withdataspacevalue)**  


    Sets the dataspace context for the query.

-   **[withExplicitNamespace(bool)](#withexplicitnamespacebool)**  


    Sets whether explicit namespace resolution is enabled for the query.

-   **[withHonorEmptyStrings(bool)](#withhonoremptystringsbool)**  


    Sets whether empty-string filter values are treated as meaningful rather than as `null`.


### `build()`

Returns an immutable `Database.QueryOptions` object that reflects the current builder state.

#### Signature

`public Database.QueryOptions build()`



#### Return Value

Type: [Database.QueryOptions](https://developer.salesforce.com/docs/platform/apex-ref/references/queryoptions/apex-class-database-queryoptions.md#queryoptions-class)

An immutable `Database.QueryOptions` object that reflects the current builder state.

### `withDataspace(value)`

Sets the dataspace context for the query.

#### Usage

Use when querying Data 360 Data Lake Objects (DLOs). If a dataspace isn't specified for a DLO query, the query returns zero records. Valid only for DLO queries. Not supported for data model object (DMO) queries. For more information, see [SOQL SET OPTIONS](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_set_options.htm) in the *SOQL and SOSL Reference*.

#### Signature

`public Database.QueryOptionsBuilder withDataspace(String value)`



#### Parameters

- _dataspaceName_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The dataspace name. This parameter is case-sensitive. Can’t be `null` or empty.

#### Return Value

Type: [Database.QueryOptionsBuilder](#queryoptionsbuilder-class)

This `Database.QueryOptionsBuilder` instance.

### `withExplicitNamespace(bool)`

Sets whether explicit namespace resolution is enabled for the query.

#### Usage

If `true`, unqualified custom field and relationship names resolve to subscriber fields, and namespace-qualified names resolve to packaged fields. Use this option in managed package Apex to avoid field-name shadowing conflicts with subscriber orgs. Setting this option to `false` is the same as leaving the option unset, meaning that package namespace shadowing is applied. See [Prevent Field Name Collisions in Managed SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-package-versions.html) in the *Apex Developer Guide*.

#### Signature

`public Database.QueryOptionsBuilder withExplicitNamespace(Boolean bool)`



#### Parameters

- _bool_

    - : Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

      `true` to enable explicit namespace resolution, or `false` for namespace shadowing. Can't be `null`.

#### Return Value

Type: [Database.QueryOptionsBuilder](#queryoptionsbuilder-class)

This `Database.QueryOptionsBuilder` instance.

### `withHonorEmptyStrings(bool)`

Sets whether empty-string filter values are treated as meaningful rather than as `null`.

#### Usage

Supported for Data 360 virtual entities (DLOs). Also supports simple queries for DMOs. Salesforce Platform objects don't distinguish between `null` and empty strings, so this option controls only Data 360 filter behavior. For more information, see [SOQL SET OPTIONS](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_set_options.htm) in the *SOQL and SOSL Reference*.

**note:** `withHonorEmptyStrings(true)` isn't supported for queries that include aggregate relationships, semi-joins, or foreign key relationships. Those queries throw `System.QueryException` at run time.

#### Signature

`public Database.QueryOptionsBuilder withHonorEmptyStrings(Boolean value)`



#### Parameters

- _bool_

    - : Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

      `true` to treat `null` and empty strings as different values, or `false` to treat them the same, which is the default behavior of Salesforce Platform objects.

#### Return Value

Type: [Database.QueryOptionsBuilder](#queryoptionsbuilder-class)

This `Database.QueryOptionsBuilder` instance.

