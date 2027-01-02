---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ee6791581efbe05d5a400d522b2a19ca909b02ceb7c6d5dd19fd1cc009949c2
title: describeSoqlListViews()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesoqllistviews.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviews.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15275b1dfdc85cf857fa3ecee97ceef7a9c2eeb0dea1c79e6782f1b0ca735f1d
products:
  - Salesforce Platform
---

# `describeSoqlListViews()`

Retrieves the SOQL query and other information about a list view.

## Syntax

```java
connection.describeSoqlListViews(DescribeSoqlListViewsRequest request);
```

## Usage

Use the `describeSoqlListViews()` call to retrieve information about a list view, including the ID, the columns, and the SOQL query. This call is useful if you want to use the SOQL that drives an existing list view in your custom application. This call is available in API version 32.0 and later.

## Sample Code—Java

```java
public void example() throws Exception {
         DescribeSoqlListViewsRequest request = createDescribeSoqlListViewsRequest(listViewId, null);
         this.getClient().describeSoqlListViews(request);
      }
```

## Arguments

| Name      | Type                                                                                                          | Description                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `request` | [DescribeSoqlListViewsRequest](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviewsrequest.md#describesoqllistviewsrequest) | The fully qualified name or the ID of the list view and the object with which the list view is associated. |

## Response

A [`DescribeSoqlListViewResult`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviewresult.md#describesoqllistviewresult) object that contains one or more [`DescribeSoqlListView`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistview.md#describesoqllistview) objects.

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
