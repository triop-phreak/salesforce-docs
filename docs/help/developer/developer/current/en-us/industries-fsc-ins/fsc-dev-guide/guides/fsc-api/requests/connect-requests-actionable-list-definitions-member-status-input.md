---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f80d56c43359426692f69def0da736f430caa993d3be460bc7fd4f81dcb7671b
title: Actionable List Definitions Member Status Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-definitions-member-status-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-member-status-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea3fc4199f56dc1786f99bb23e4199406bc8bed858f51a4a9f5f7b9a0e230e63
products:
  - Financial Services
---

# Actionable List Definitions Member Status Input

A member status configuration for an actionable list definition.

## JSON Example


```nolang
{
  "status": "New",
  "iconName": "standard:new"
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`status`|String|Status of the actionable list definition member, such as New, Active, or Inactive.|Required|
|`iconName`|String|Name of the icon that’s mapped to the status.|Required|

