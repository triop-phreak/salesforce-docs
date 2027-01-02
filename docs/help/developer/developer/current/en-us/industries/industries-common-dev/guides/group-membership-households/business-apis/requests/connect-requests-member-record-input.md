---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25c18d0ddd9dd85cc45c4a53efa61fdf98120bd17cbc8e3851eeed8783b30cb4
title: Member Record Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-member-record-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-member-record-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7e50eb5ffabaee4d51338c697cae73f8b28ec1f4e6249d7c542818cb7b06598
products:
  - Industry Solutions
---

# Member Record Input

Input representation of the member records of a party relationship group.

## JSON Example



```nolang
{
       "records":[
          {
             "contactId":"003xx000004WhHQAA0",
             "roles":"Decision Maker",
             "relations":[
                {
                   "roleRelationId":"0zlxx0000000001AAA",
                   "relatedContactId":"003xx000004WhJ2AAK",
                   "startDate":"2023-06-14T00:00:00.000Z"
                }
             ]
          }
       ]
    }
```

## Properties

| Name                 | Type                                                           | Description                                                                                                 | Required or Optional                                                                                     | Available Version |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------- |
| `acrId`              | String                                                         | ID of the Account Contact relationship.                                                                     | The `acrId` property is required if an account ID is specified when defining a party relationship group. | 58.0              |
| `contactId`          | String                                                         | ID of the Contact.                                                                                          | Required                                                                                                 | 58.0              |
| `customFields`       | Map\<String, Object>                                           | Custom fields associated with a party relationship group member.                                            | Optional                                                                                                 | 58.0              |
| `dataRollupCategory` | String                                                         | Category of the data roll-up summary field.                                                                 | Optional                                                                                                 | 58.0              |
| `direct`             | Boolean                                                        | Indicates whether the member relationship is a direct relationship (`true`) or not (`false`).               | Optional                                                                                                 | 58.0              |
| `endDate`            | Date                                                           | Date when the member relationship ends.                                                                     | Optional                                                                                                 | 58.0              |
| `relations`          | [Relationships Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-relationships-input.md) | Details of the member record relationship.                                                                  | Optional                                                                                                 | 58.0              |
| `roles`              | String                                                         | Role of the member in the party relationship group. For example, a decision maker role or a caregiver role. | Required                                                                                                 | 58.0              |
| `startDate`          | Date                                                           | Date when the member relationship starts.                                                                   | Optional                                                                                                 | 58.0              |
