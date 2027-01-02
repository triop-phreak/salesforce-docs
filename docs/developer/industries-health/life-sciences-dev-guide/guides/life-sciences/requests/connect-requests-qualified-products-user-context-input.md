---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 944c19ccf28610ff05d7a59efd9908d5d41334106fda9674d40e87e73760378a
title: Qualified Products User Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-qualified-products-user-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-qualified-products-user-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 305ebad163b85f60116de2cc1ce42c9a16fe4eed1ab9224a94430d8367ff0f21
products:
  - Life Sciences
---

# Qualified Products User Context Input

Accounts for which product qualification for a territory is verified.

## JSON example


```nolang
{
  "accountList": [
    "001xx000003GZ9bAAG",
    "001xx000003GZBDAA4"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountList`|String[]|The IDs of the accounts for which product qualification for the territory is verified. You can pass up to 50 account IDs. An admin can raise the maximum to 500 with the `MaxAccountFilterAllowed` org value. Each account must have an active Provider Account Territory Info record for the territory.|Required|64.0|
