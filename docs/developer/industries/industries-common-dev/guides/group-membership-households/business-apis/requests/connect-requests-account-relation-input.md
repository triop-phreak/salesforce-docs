---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71c96cccfeac3ce67321d5f0c00325a3ddcc8fd0b27a49cee332f29dbaada073
title: Account Relation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-account-relation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-account-relation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 540824b7687f65680c740b76c55d76d2730e16fc2e84bee9bb216b624e1bf445
products:
  - Industry Solutions
---

# Account Relation Input

Input representation of an account relationship.

## JSON Example



```nolang
{
      "relations":[
         {
            "type":"Direct",
            "roleRelationId":"0zlxx000000001dAAA",
            "relatedAccountId":"001xx000003GYodAAG",
            "startDate":"2023-06-15T00:00:00.000Z",
            "endDate":"2023-12-15T00:00:00.000Z",
            "relatedInverseRecordId":"",
            "isActive":true,
            "customFields":{
               "field1":"field1Value",
               "field2":"field1Value"
            }
         },
         {
            "type":"Indirect",
            "roleRelationId":"0zlxx000000001dGAC",
            "accountId":"001xx000003GYodACD",
            "startDate":"2023-02-15T00:00:00.000Z",
            "endDate":"2023-09-15T00:00:00.000Z",
            "isActive":true,
            "customFields":{
               "field1":"field1Value",
               "field2":"field1Value"
            }
         }
      ]
   }
```

## Properties

| Name                       | Type                 | Description                                                                                                                                                                                             | Required or Optional | Available Version |
| -------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `aarId`                    | String               | Record ID of the AccountRelationship object.                                                                                                                                                            | Optional             | 58.0              |
| `accountId`                | String               | Primary account involved in the relationship. If the account relationship type is direct, then Account ID is required.                                                                                  | Optional             | 58.0              |
| `custom​Fields`            | Map\<String, Object> | Custom fields associated with the AccountRelationship object.                                                                                                                                           | Optional             | 58.0              |
| `endDate`                  | String               | Date when the account relationship ends.                                                                                                                                                                | Optional             | 58.0              |
| `hierarchy​Type`           | String               | Hierarchy among the accounts that are related. For example, an account is related to another account as a parent, a peer, or a child.                                                                   | Optional             | 58.0              |
| `isActive`                 | Boolean              | Indicates whether the account is actively involved with the related account (`true`) or not (`false`).                                                                                                  | Optional             | 58.0              |
| `related​AccountId`        | String               | Record ID of the related account. If the account relationship type is direct, then the related account ID is required.                                                                                  | Optional             | 58.0              |
| `related​Inverse​RecordId` | String               | Record ID of the related inverse relationship record.                                                                                                                                                   | Optional             | 58.0              |
| `role​Relation​Id`         | String               | Record ID of the party role relationship.                                                                                                                                                               | Required             | 58.0              |
| `startDate`                | String               | Date when the account relationship starts.                                                                                                                                                              | Optional             | 58.0              |
| `type`                     | String               | Type of account relationship, such as a direct or indirect relationship. The default value is `false`. If the `related​Inverse​RecordId` property is specified, then the relationship type is indirect. | Optional             | 58.0              |
