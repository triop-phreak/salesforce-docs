---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fa590e5deb478fb714426750225f0655d6523675266fb32bb373af657a86055
title: OrgLimits Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/orglimits/apex-class-system-orglimits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-orglimits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e7e9800a93f42c0eb693c37de091b0ab44264d816b7484ab65a06ad42b84244
products:
  - Salesforce Platform
---

# OrgLimits Class

Contains methods that provide a list or map of all OrgLimit instances for Salesforce your org, such as SOAP API requests, Bulk API requests, and Streaming API limits.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the `System.OrgLimits` `getAll` and `getMap` methods to obtain either a list or a map of all your org limits. To get details on each limit, use instance methods from `System.OrgLimit`.

For comparison, the [Limits Class](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#limits-class) returns Apex governor limits and not Salesforce API limits.

**note:** Limit values are updated asynchronously, in near-real-time.

-   **[OrgLimits Methods](#orglimits-methods)**  


**See Also**  


-   [*REST API Developer Guide*: Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm)

## OrgLimits Methods

The following are methods for `OrgLimits`.

-   **[getAll()](#getall)**  


    Returns a list of OrgLimit instances.

-   **[getMap()](#getmap)**  


    Returns a map of all OrgLimit instances with the limit name as key.


### getAll()

Returns a list of OrgLimit instances.

#### Signature

`public static List<System.OrgLimit> getAll()`



#### Return Value

Type: List\<[System.OrgLimit](https://developer.salesforce.com/docs/platform/apex-ref/references/orglimit/apex-class-system-orglimit.md#orglimit-class)>

### getMap()

Returns a map of all OrgLimit instances with the limit name as key.

#### Signature

`public static Map<String,System.OrgLimit> getMap()`



#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),[System.OrgLimit](https://developer.salesforce.com/docs/platform/apex-ref/references/orglimit/apex-class-system-orglimit.md#orglimit-class)>

#### Example


```apex
Map<String,System.OrgLimit> limitsMap = OrgLimits.getMap();
System.OrgLimit apiRequestsLimit = limitsMap.get('DailyApiRequests');
System.debug('Limit Name: ' + apiRequestsLimit.getName());
System.debug('Usage Value: ' + apiRequestsLimit.getValue());
System.debug('Maximum Limit: ' + apiRequestsLimit.getLimit());
```

