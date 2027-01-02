---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c32f1a0aa051e9e83b552467e2efc839f06319d19b57be94f16f2c4f3089cdc3
title: Group Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/responses/connect-responses-group-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-group-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c50dd9047d28bb1adaee7e09172819df289c122ba7272159e85fc02a4b94999d
products:
  - Industry Solutions
---

# Group Definition

Output representation of a party relationship group definition.

## JSON Example



```nolang
{
   "accountId": "001RM000005mkcuYAA",
   "code": "200",
   "isSuccess": true,
   "message": "",
   "partyRelationshipId": "0wKRM00000000BT2AY"
}

```

## Properties

| Property Name         | Type    | Description                                                                   | Filter Group and Version | Available Version |
| --------------------- | ------- | ----------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `accountId`           | String  | Record ID of the Account object.                                              | Small, 58.0              | 58.0              |
| `code`                | String  | Error code with details of the error.                                         | Small, 58.0              | 58.0              |
| `isSuccess`           | Boolean | Indicates whether the create request is successful (`true`) or not (`false`). | Small, 58.0              | 58.0              |
| `message`             | String  | Message of the API request.                                                   | Small, 58.0              | 58.0              |
| `partyRelationshipId` | String  | Record ID of the PartyRelationshipGroup object.                               | Small, 58.0              | 58.0              |
