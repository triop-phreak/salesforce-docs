---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03d75d3777151e7813f5f2d94e607300ef7b19ced42a40d35864cddf1a3de0f4
title: Care Request Subscriber Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-subscriber-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-subscriber-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1915f88e5c431466dfd38aa70425394bb30306dba892c628cdf6be978e93121
products:
  - Life Sciences
---

# Care Request Subscriber Input

The primary member on the plan.

## Root XML tag

`<subscriber>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`addressLine1`|String|Subscriber’s address line 1.|No|46.0|
|`addressLine2`|String|Subscriber’s address line 2.|No|46.0|
|`city`|String|Subscriber’s city.|No|46.0|
|`firstName`|String|First name of the subscriber. Maps to: `Account.FirstName`|No|46.0|
|`lastName`|String|Last name of the subscriber. Maps to: `Account.LastName`|Yes|46.0|
|`memberId`|String|Subscriber Member ID.|Yes|46.0|
|`middleName`|String|Middle name of the subscriber. Maps to: `Account.MiddleName`|No|46.0|
|`state`|String|Subscriber’s state.|No|46.0|
|`suffix`|String|Name suffix of the subscriber for a person account. Maximum size is 40 characters. Maps to: `Account.Suffix`|No|46.0|
|`zipCode`|String|Subscriber’s zip code.|No|46.0|

