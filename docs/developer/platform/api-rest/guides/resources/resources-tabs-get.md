---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba14ac7795e78ef010e3d98530d40b6c01af020aaa7d6d8a32a0a3055d790a6
title: Get Tabs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-tabs-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-tabs-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44208a3f78d863bb1fb6ae3cef9eea96d235f9e3a334e83215859746fe5a0b8a
products:
  - Salesforce Platform
---

# Get Tabs

Gets a list of all tabs—including Lightning page tabs—available to the current user, regardless of whether the user has chosen to hide tabs via the All Tabs (**+**) tab customization feature. This resource is available in REST API version 31.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/tabs/`

**Formats:** JSON, XML

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

**Request body:** None

**Request parameters:** None

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/tabs -H "Authentication: Bearer token"
```

**Example Response Body**

This is a partial code sample, representing the Accounts tab.

```nolang
[...,
  "colors" : [ {
    "color" : "6f7ccb",
    "context" : "primary",
    "theme" : "theme4"
  }, {
    "color" : "236FBD",
    "context" : "primary",
    "theme" : "theme3"
  } ],
  "custom" : false,
  "iconUrl" : "https://MyDomainName.my.salesforce.com/img/icon/accounts32.png",
  "icons" : [ {
    "contentType" : "image/png",
    "height" : 32,
    "theme" : "theme3",
    "url" : "https://MyDomainName.my.salesforce.com/img/icon/accounts32.png",
    "width" : 32
  }, {
    "contentType" : "image/png",
    "height" : 16,
    "theme" : "theme3",
    "url" : "https://MyDomainName.my.salesforce.com/img/icon/accounts16.png",
    "width" : 16
  }, {
    "contentType" : "image/svg+xml",
    "height" : 0,
    "theme" : "theme4",
    "url" : "https://MyDomainName.my.salesforce.com/img/icon/t4/standard/account.svg",
    "width" : 0
  }, {
    "contentType" : "image/png",
    "height" : 60,
    "theme" : "theme4",
    "url" : "https://MyDomainName.my.salesforce.com/img/icon/t4/standard/account_60.png",
    "width" : 60
  }, {
    "contentType" : "image/png",
    "height" : 120,
    "theme" : "theme4",
    "url" : "https://MyDomainName.my.salesforce.com/img/icon/t4/standard/account_120.png",
    "width" : 120
  } ],
  "label" : "Accounts",
  "miniIconUrl" : "https://MyDomainName.my.salesforce.com/img/icon/accounts16.png",
  "name" : "standard-Account",
  "sobjectName" : "Account",
  "url" : "https://MyDomainName.my.salesforce.com/001/o",
...]
```

