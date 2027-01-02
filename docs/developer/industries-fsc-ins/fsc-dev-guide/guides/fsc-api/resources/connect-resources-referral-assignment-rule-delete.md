---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46bfcb63557f5939c556c5cf685d2d176856350413c6f16e3cda7cca2259d45e
title: Referral Assignment Rule (DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rule-delete.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3643ada359f8ce57ed48823a0f5e9ed21b418255d27f02f6b6d805ae5b2722f4
products:
  - Financial Services
---

# Referral Assignment Rule (DELETE)

Delete a draft or inactive assignment rule and its related rule configuration. Before deleting an active assignment rule, you must deactivate it.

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

DELETE

## Path Parameter for DELETE

|Parameter Name|Type|Description|Required|Available Version
|--------------|----|-----------|--------|--------|
|`ruleApiName`|String|The server-generated API name of the referral assignment rule.|Required|67.0|

## Response Body for DELETE

[Referral Assignment Rule Delete](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-rule-delete-output.md)

