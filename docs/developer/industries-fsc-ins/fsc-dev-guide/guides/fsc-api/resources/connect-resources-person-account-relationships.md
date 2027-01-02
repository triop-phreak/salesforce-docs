---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14dc783675f4bb124aad40715469c78edde34aebf37d73c0625041d07a4b1d67
title: Person Account Relationships (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-person-account-relationships.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-person-account-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68409987c5e184455dba8529ebc64eb9dff4282ff174ad63888322ea4d4ad735
products:
  - Financial Services
---

# Person Account Relationships (GET)

Get the relationships of a person account, including their related households, related business or organizational accounts, and related individuals.

## Resource


```nolang
/connect/person-accounts/PERSON_ACCOUNT_ID/relationships
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/person-accounts/001_RO000002_KN5_CZAT/relationships
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`personAccountId`|String|ID of the person account whose relationships you want to retrieve.|Required|68.0|

## Response Body for GET

[Person Relations](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-person-relations.md)

