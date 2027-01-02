---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d12f2d8c91bc5904a5f3d5e42cf2ef8efd65c84022f625619080b7280943eac6
title: Account Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-account-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-account-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e43bae0765d4c63a453337ac91c9241bed2cbcef2f7cdafb9891814c53eb30ca
products:
  - Industry Solutions
---

# Account Input

Input representation of an account.

## JSON Example



```nolang

    "accountDetail":{
       "name":"prg5",
       "ownerId":"005xx000001X7tNAAS",
       "billingAddress":{
          "street":"",
          "city":"Los Angeles",
          "state":"California",
          "country":"USA",
          "postalCode":"90042"
       },
       "shippingAddress":{
          "street":"",
          "city":"Los Angeles",
          "state":"California",
          "country":"USA",
          "postalCode":"11111"
       },
       "phone":"0123456789"
    }
```

## Properties

| Name                 | Type                                               | Description                                                                                  | Required or Optional | Available Version |
| -------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `accountId`          | String                                             | ID of the account.                                                                           | Required             | 58.0              |
| `accountNumber`      | String                                             | Account number assigned to the account.                                                      | Optional             | 58.0              |
| `accountSite`        | String                                             | Location of the account.                                                                     | Optional             | 58.0              |
| `accountSource`      | String                                             | Source of the account record.                                                                | Optional             | 58.0              |
| `annualRevenue`      | String                                             | Estimated annual revenue of the account.                                                     | Optional             | 58.0              |
| `billingAddress`     | [Address Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-address-input.md) | Billing address of the account.                                                              | Optional             | 58.0              |
| `customFields`       | Map\<String, Object>                               | Custom fields associated with the account.                                                   | Optional             | 58.0              |
| `description`        | String                                             | Text description of the account.                                                             | Optional             | 58.0              |
| `fax`                | String                                             | Fax number of the account.                                                                   | Optional             | 58.0              |
| `industry`           | String                                             | Industry associated with the account.                                                        | Optional             | 58.0              |
| `jigsaw`             | String                                             | References the ID of a company in Data.com.                                                  | Optional             | 58.0              |
| `name`               | String                                             | Name of the account.                                                                         | Required             | 58.0              |
| `numberOf​Employees` | String                                             | Number of employees working at the company represented by the account.                       | Optional             | 58.0              |
| `ownerId`            | String                                             | ID of the user who currently owns the account.                                               | Optional             | 58.0              |
| `ownership`          | String                                             | Ownership type for the account.                                                              | Optional             | 58.0              |
| `parentId`           | String                                             | ID of the parent object, if any.                                                             | Optional             | 58.0              |
| `phone`              | String                                             | Phone number of the account.                                                                 | Optional             | 58.0              |
| `rating`             | String                                             | Account’s prospect rating.                                                                   | Optional             | 58.0              |
| `recordType`         | String                                             | ID of the record type assigned to the object.                                                | Optional             | 58.0              |
| `shipping​Address`   | [Address Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-address-input.md) | Shipping address of the account.                                                             | Optional             | 58.0              |
| `sic`                | String                                             | Standard Industrial Classification (SIC) code of the company’s main business categorization. | Optional             | 58.0              |
| `sicDesc`            | String                                             | Brief description of the org’s line of business, based on its SIC code.                      | Optional             | 58.0              |
| `ticker​Symbol`      | String                                             | Stock market symbol of the account.                                                          | Optional             | 58.0              |
| `tier`               | String                                             | Tier type of the account.                                                                    | Optional             | 58.0              |
| `type`               | String                                             | Type of account.                                                                             | Optional             | 58.0              |
| `website`            | String                                             | Website of the account.                                                                      | Optional             | 58.0              |
