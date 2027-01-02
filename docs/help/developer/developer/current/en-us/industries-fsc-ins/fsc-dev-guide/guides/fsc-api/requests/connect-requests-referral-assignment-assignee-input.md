---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d833cd728fec7eab5f8a9085bd2476ef4e7ddcb66fd172603682b531664af8fd
title: Referral Assignment Assignee Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-assignee-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-assignee-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d91869ff7abb1a352e8bc4c94acbfb3b5e2c45c3d0010dacab1fb32c25399f45
products:
  - Financial Services
---

# Referral Assignment Assignee Input

The user or queue that receives referrals matching an assignment rule.

## JSON Example


```nolang
{
  "type": "USER",
  "id": "005xx0000002BBBBB2"
}

```

## Properties

|Property Name|Type|Description|Required Or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`type`|String|Assignment target type. Valid values are:<ul><li>`USER`</li><li>`QUEUE`</li></ul>|Required|67.0|
|`id`|String|ID of the user or queue. User IDs start with `005`. Queue IDs start with `00G`.|Required|67.0|

