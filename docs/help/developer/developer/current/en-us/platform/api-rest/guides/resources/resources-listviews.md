---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c79f355fc2747c0cf1a0e5ee88dcfe702d7ab3b146ce74994bbb5f7ecc9ef37
title: List Views for an Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-listviews.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-listviews.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14e3664ad3fc19ede2d11be4d6dcd02fd9587fc4dfbc4c71230e36d5f66a828
products:
  - Salesforce Platform
---

# List Views for an Object

Returns the list of list views for the specified sObject, including the ID and other basic information about each list view. This resource is available in REST API version 32.0 and later.

**URI:** `/services/data/vXX.X/sobjects/sObject/listviews`

**Formats:** JSON, XML

**HTTP Methods:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/listviews -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
{
  "done" : true,
  "listviews" : [ {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBeMAK/describe",
    "developerName" : "NewThisWeek",
    "id" : "00BD0000005WcBeMAK",
    "label" : "New This Week",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBeMAK/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBeMAK"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBpMAK/describe",
    "developerName" : "NewLastWeek",
    "id" : "00BD0000005WcBpMAK",
    "label" : "New Last Week",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBpMAK/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcBpMAK"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcC6MAK/describe",
    "developerName" : "PlatinumandGoldSLACustomers",
    "id" : "00BD0000005WcC6MAK",
    "label" : "Platinum and Gold SLA Customers",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcC6MAK/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcC6MAK"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCEMA0/describe",
    "developerName" : "RecentlyViewedAccounts",
    "id" : "00BD0000005WcCEMA0",
    "label" : "Recently Viewed Accounts",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCEMA0/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCEMA0"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCFMA0/describe",
    "developerName" : "AllAccounts",
    "id" : "00BD0000005WcCFMA0",
    "label" : "All Accounts",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCFMA0/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCFMA0"
  }, {
    "describeUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCNMA0/describe",
    "developerName" : "MyAccounts",
    "id" : "00BD0000005WcCNMA0",
    "label" : "My Accounts",
    "resultsUrl" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCNMA0/results",
    "soqlCompatible" : true,
    "url" : "/services/data/v68.0/sobjects/Account/listviews/00BD0000005WcCNMA0"
  } ],
  "nextRecordsUrl" : null,
  "size" : 6,
  "sobjectType" : "Account"
}

```

