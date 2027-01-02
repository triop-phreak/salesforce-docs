---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d8d3534da53ee22b1cfceeb8b3be563baba7d85a25a1b8fabee3e6191c7c3c1
title: OrgLimit Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/orglimit/apex-class-system-orglimit.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-orglimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10c964e4c8786e558163ed26b5e95ec369b682fdfffa2592b5ba6e316db85262
products:
  - Salesforce Platform
---

# OrgLimit Class

Contains methods that provide the name, maximum value, and current value of an org limit.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the `System.OrgLimits` `getAll` and `getMap` methods to obtain either a list or a map of all your org limits. To get details on each limit, use instance methods from `System.OrgLimit`.

For comparison, the [Limits Class](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#limits-class) returns Apex governor limits and not Salesforce API limits.

**note:** Limit values are updated asynchronously, in near-real-time.

-   **[OrgLimit Methods](#orglimit-methods)**  


## OrgLimit Methods

The following are methods for `OrgLimit`.

-   **[getLimit()](#getlimit)**  


    Returns the maximum allowed limit value.

-   **[getName()](#getname)**  


    Returns the limit’s name.

-   **[getValue()](#getvalue)**  


    Returns the limit usage value.

-   **[toString()](#tostring)**  


    Returns the string representation of the org limit.


### getLimit()

Returns the maximum allowed limit value.

#### Signature

`public Integer getLimit()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
List<System.OrgLimit> limits = OrgLimits.getAll();
for (System.OrgLimit aLimit: limits) {
    System.debug('Limit: ' + aLimit.getName());
    System.debug('Max Limit is: ' + aLimit.getLimit());
}
```

### getName()

Returns the limit’s name.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
List<System.OrgLimit> limits = OrgLimits.getAll();
for (System.OrgLimit aLimit: limits) {
    System.debug('Limit: ' + aLimit.getName());
    System.debug('Max Limit is: ' + aLimit.getLimit());
}
```

### getValue()

Returns the limit usage value.

#### Signature

`public Integer getValue()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
List<System.OrgLimit> limits = OrgLimits.getAll();
for (System.OrgLimit aLimit: limits) {
    System.debug('Limit: ' + aLimit.getName());
    System.debug('Usage Value is: ' + aLimit.getValue());
}
```

### `toString()`

Returns the string representation of the org limit.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

String denoting the name, current consumption, and maximum value of the org limit. For example:


```apex
OrgLimit[DailyBulkApiBatches: consumed 25 of 15000]
```

