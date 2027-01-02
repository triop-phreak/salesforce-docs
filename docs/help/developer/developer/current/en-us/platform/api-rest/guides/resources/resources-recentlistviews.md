---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1acf838561970162a3031ac1cf532c5a5d8336d094d4536ec31e32308026b77
title: Recent List Views
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-recentlistviews.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-recentlistviews.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b1d805058c23cd60eccbd1639477f915f704da87a09c931d99739e4ed3edc62
products:
  - Salesforce Platform
---

# Recent List Views

Returns the list of recently used list views for the given sObject type. This resource is available in REST API version 32.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/sObject/listviews/recent`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/listviews/recent -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
{
  "done" : true,
  "listviews" : [ {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCNMA0/describe",
    "developerName" : "MyAccounts",
    "id" : "00BD0000005WcCNMA0",
    "label" : "My Accounts",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCNMA0/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCNMA0"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBeMAK/describe",
    "developerName" : "NewThisWeek",
    "id" : "00BD0000005WcBeMAK",
    "label" : "New This Week",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBeMAK/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBeMAK"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCFMA0/describe",
    "developerName" : "AllAccounts",
    "id" : "00BD0000005WcCFMA0",
    "label" : "All Accounts",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCFMA0/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCFMA0"
  } ],
  "nextRecordsUrl" : null,
  "size" : 3,
  "sobjectType" : "Account"
}

```

