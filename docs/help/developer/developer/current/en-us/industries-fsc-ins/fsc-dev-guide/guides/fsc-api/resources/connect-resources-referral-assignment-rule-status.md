---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3cb7fffa802dd9cc3ced0da8b54022612f881c16c8d26f88fe351e140cd32a5
title: Referral Assignment Rule Status (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rule-status.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 003d77648945bb6ce7cb0a33467ea26416280a6a2ac3bf30ad803a9c6c75111c
products:
  - Financial Services
---

# Referral Assignment Rule Status (PATCH)

Activate or deactivate a referral assignment rule. Active rules are used to automatically assign referrals to the right user or queue. Inactive rules are saved but not used.

## Resource


```nolang
/connect/referral-management/assignment-rules/${ruleApiName}/status
```
## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/assignment-rules/Assign_big_home_loans_to_UserB_1779624043348/status
```
{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required|Available Version
|--------------|----|-----------|--------|--------|
|`ruleApiName`|String|The server-generated API name of the referral assignment rule.|Required|67.0|

## Request Body for PATCH


[Referral Assignment Rule Status Update Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-assignment-rule-status-input.md)

## Response Body for PATCH

[Referral Assignment Rule Status Update](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-rule-status-output.md)

