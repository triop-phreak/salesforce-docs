---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4009df13b1dc37eb81aa0062d6df28a823db4c6b5bd2f132fb5f485a2428248a
title: Referral Assignment Rule (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rule-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e1900f9b4325bcb3cc6c0917e25ad937097d48f91c26f06344427c840c8f699
products:
  - Financial Services
---

# Referral Assignment Rule (PATCH)

Update a draft or inactive assignment rule, including its name, description, conditions, condition requirement, and assignee. Include the complete rule definition in the request body. This API replaces the entire schema of an assignment rule definition. Before updating an active rule, deactivate it.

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

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required|Available Version
|--------------|----|-----------|--------|--------|
|`ruleApiName`|String|The server-generated API name of the referral assignment rule.|Required|67.0|

## Request Body for PATCH


[Referral Assignment Rule Update Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-assignment-rule-update-input.md)

## Response Body for PATCH

[Referral Assignment Rule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-rule-output.md)

