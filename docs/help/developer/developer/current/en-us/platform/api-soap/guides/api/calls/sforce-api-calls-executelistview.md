---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f4256457d7b9bab9e373ebeb054d50218adadcbc3209fa66676bbdd50def967
title: executeListView()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-executelistview.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17b1b0a944fe7a73cbfe792c6f67b526fa8697ef4bb2bd6b00da57789090b9e3
products:
  - Salesforce Platform
---

# `executeListView()`

Executes a list view’s SOQL query to retrieve data, labels, and actions from a list view.

## Syntax

```java
ExecuteListViewResult result = connection.executeListView(ExecuteListViewResult request);
```

## Usage

The `executeListView()` call takes an `ExecuteListViewRequest` object, executes the SOQL query for the list view, and returns the resulting data and presentation information in an [`ExecuteListViewResult`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistviewresult.md#executelistviewresult) object. This call is available in API version 32.0 and later.

## Sample Code—Java

```java
private void example(ApiProtocol protocol, AppVersion version) throws Exception {

        // Get the list results via the list view API
        EnterpriseConnection connection = makeClient(getUserUtil().getUserWithModifyAllData(), AppVersion.VERSION_190,
                getName());
        ExecuteListViewRequest request = new ExecuteListViewRequest();
        request.setSobjectType("Account");
        request.setDeveloperNameOrId(listViews[0].getId());
        request.setLimit(50000);

        com.sforce.soap.enterprise.ExecuteListViewResult result = connection.executeListView(request);
    }

```

## Arguments

| Name      | Type                                                                                        | Description                                                                                |
| --------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `request` | [ExecuteListViewRequest](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistviewrequest.md#executelistviewrequest) | An object that specifies the list view and the limit, offset, and ordering of the results. |

## Response

An [`ExecuteListViewResult`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistviewresult.md#executelistviewresult) object.
