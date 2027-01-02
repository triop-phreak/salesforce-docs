---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 368e7fa6670aaac074984a5967d0d622b34e1a7969845c6225522cc4ea183805
title: Insurance Person Accounts and Users (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-accounts-create.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-accounts-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89b037b9e2039c976089706f6056f6368b86b9b5fd07d854ecaf834376c72fba
products:
  - Insurance
---

# Insurance Person Accounts and Users (POST)

Create person accounts and portal users for group census members. The Person Account is used for linking to the appropriate policy for policy association, and the corresponding portal user is created to allow the member to log in to the community portal.

After the records are created and required permission sets are assigned, members can log into the customer community portal to select plans and complete their individual enrollment based on the digital workflow that's configured by the carrier.

## Special Access Rule

To use this API, the org must be enabled with Person Account and you must have Census Management user access.

## Resource



```nolang
/connect/insurance/accounts
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/accounts?createPortalUsers=false
```

## Available Version

65.0

## HTTP Methods

POST

#### See Also

- [_Salesforce Help_: Configure Group Benefits Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enrollment_configure_intro.htm)

## Request Parameters for POST

| Parameter Name      | Type    | Description                                                                                                                      | Required or Optional | Available Version |
| ------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `createPortalUsers` | Boolean | Indicates whether to create portal users for the new person accounts (`true`) or not (`false`).<br/>The default value is `true`. | Optional             | 65.0              |

## Request Body for POST


[Insurance Person Accounts and Users Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-accounts-and-users-creation-input.md)

## Response Body for POST

[Insurance Person Accounts and Users Creation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-accounts-and-users-creation-output.md)
