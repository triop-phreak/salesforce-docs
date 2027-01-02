---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c14203846abfa7238302e83de510475ec2de57ed8145e8926833fd98104c46a
title: Dimension Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/dimension/apex-class-reports-dimension.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-dimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c9d0abe035b485eacda26adf3b0fb3a8244b2eb5c8f5aa4d06acdd27205fcde
products:
  - Salesforce Platform
---

# Dimension Class

Contains information for each row or column grouping.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Dimension Methods

The following are methods for `Dimension`. All are instance methods.

-   **[getGroupings()](#getgroupings)**  


    Returns information for each row or column grouping as a list.


### getGroupings()

Returns information for each row or column grouping as a list.

#### Syntax

`public List<Reports.GroupingValue> getGroupings()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.GroupingValue](https://developer.salesforce.com/docs/platform/apex-ref/references/groupingvalue/apex-class-reports-groupingvalue.md#groupingvalue-class)>

