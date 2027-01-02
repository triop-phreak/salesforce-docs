---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8099cbf782e03194fe0b1fb4c62cbc28885a6a575890c72471af8a7bf01201fc
title: Insurance Contacts and Users (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-create-contacts.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-create-contacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71ca757801df6c5a28244b582472d63e8363be14ad8a756ec85b1458ec3afe0c
products:
  - Insurance
---

# Insurance Contacts and Users (POST)

Create contacts and portal users for group census members. The Contact record is used for linking to the appropriate policy for policy association, and the corresponding portal user is created to allow the member to log in to the community portal.

## Resource


```nolang
/connect/insurance/contacts
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contacts?createPortalUsers=false
```

## Available Version

65.0

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`createPortalUsers`|Boolean|Indicates whether to create portal users for the new contacts (`true`) or not (`false`).<br/>The default value is `true`.|Optional|65.0|

## Request Body for POST


[Insurance Contacts and Users Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-contacts-and-users-creation-input.md)

## Response Body for POST

[Insurance Contacts and Users Creation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-contacts-and-users-creation-output.md)

