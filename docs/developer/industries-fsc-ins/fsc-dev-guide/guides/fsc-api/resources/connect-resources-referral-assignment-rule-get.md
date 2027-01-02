---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 035bb2a66b5d9ebf96cd4cb8b6bea5ff2249767ebb54d57882bb3111dae4fe79
title: Referral Assignment Rule (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rule-get.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f7d22ae339dbbf580c5e85f37f798d09f78c8db6f9ea2fd9adb508cb32abc68
products:
  - Financial Services
---

# Referral Assignment Rule (GET)

Get the details of a single referral assignment rule by its API name, including status, sort order, conditions, and assignee.

## Resource


```nolang
/connect/referral-management/assignment-rules/${ruleApiName}
```
## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/assignment-rules/Assign_big_home_loans_to_UserB_1779624043348
```
{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required|Available Version
|--------------|----|-----------|--------|--------|
|`ruleApiName`|String|The server-generated API name of the referral assignment rule.|Required|67.0|

## Response Body for GET

[Referral Assignment Rule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-rule-output.md)

