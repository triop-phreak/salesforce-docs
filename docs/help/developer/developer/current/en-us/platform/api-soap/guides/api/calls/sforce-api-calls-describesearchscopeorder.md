---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f90a35a9c9ac7a2e7222074d8741442f65e4466b152238f9a7e9f1fe3e377b05
title: describeSearchScopeOrder()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesearchscopeorder.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchscopeorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3b17e5846c7f607e5a77ea2f78bfe153139df41b8d9d202d126fcc65949ea13
products:
  - Salesforce Platform
---

# `describeSearchScopeOrder()`

Retrieves an ordered list of the objects in a user's default global search scope.

## Syntax

```java
DescribeSearchScopeOrderResult[] describeSearchScopeOrderResults = connection.describeSearchScopeOrder();
```

## Usage

Use [`describeSearchScopeOrder()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchscopeorder.md) to retrieve an ordered list of objects in the default global search scope of a logged-in user. Global search tracks the objects the user interacts with and how often and arranges the search results accordingly. Objects used most frequently appear at the top of the list. The returned list reflects the object order in the user’s default search scope, including any pinned objects on the user’s search results page. This call is useful if you want to implement a custom search results page using the optimized global search scope.

**note:** You must enable Chatter to enable global search.

## Sample Code—Java

This sample shows how to retrieve the global search scope for a user and then iteratively display the name of each object in the scope.



```class
public void describeSearchScopeOrderSample() {
  try {
    //Get the order of objects in search smart scope for the logged-in user
    DescribeSearchScopeOrderResult[] describeSearchScopeOrderResults =
        connection.describeSearchScopeOrder();
    //Iterate through the results and display the name of each object
    for (int i = 0; i < describeSearchScopeOrderResults.length; i++) {
      System.out.println(describeSearchScopeOrderResults[i].getName());
    }
  }
  catch(ConnectionException ce) {
    ce.printStackTrace();
  }
}

```

## Arguments

None.

## Response

An array of [DescribeSearchScopeOrderResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchscopeorder-describesearchscopeorderresult.md) objects

## Fault

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
