---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6893c60c617b4bb6debd257e58e20f9d0f3626b610d8fa507ebb7b17c24329d9
title: Relationships Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-relationships-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-relationships-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34b4e33d35312ca70b53e175be98fc77feb4c8e46d1bd0f2bd05a6ba472aaa98
products:
  - Industry Solutions
---

# Relationships Input

Input representation of the relationship among members of a party relationship group.

## JSON Example



```nolang
"relations":[
               {
                  "roleRelationId":"0zlRM0000004CAaYAM",
                  "relatedContactId":"003RM00000895NFYAY",
                  "startDate":"2023-06-14T00:00:00.000Z",
                  "endDate":"2024-06-14T00:00:00.000Z",
                  "isActive":true,
                  "customFields":{
                     "field1":"field1Value",
                     "field2":"field1Value"
                  }
               }
            ]
```

## Properties

| Name                     | Type                 | Description                                                             | Required or Optional | Available Version |
| ------------------------ | -------------------- | ----------------------------------------------------------------------- | -------------------- | ----------------- |
| `ccrId`                  | String               | Record ID of the ContactContactRelationship object.                     | Optional             | 58.0              |
| `customFields`           | Map\<String, Object> | Custom fields associated with the ContactRelationship object.           | Optional             | 58.0              |
| `endDate`                | String               | Date when the contact relationship ends.                                | Optional             | 58.0              |
| `hierarchyType`          | String               | Hierarchy among the contacts that are related.                          | Optional             | 58.0              |
| `isActive`               | Boolean              | Indicates whether the relationship is active (`true`) or not (`false`). | Optional             | 58.0              |
| `relatedContactId`       | String               | Record ID of the RelatedContact object.                                 | Required             | 58.0              |
| `relatedInverseRecordId` | String               | Record ID of the related inverse record.                                | Optional             | 58.0              |
| `roleRelationId`         | String               | Record ID of the PartyRoleRelation object.                              | Required             | 58.0              |
| `startDate`              | String               | Date when the contact relationship starts.                              | Optional             | 58.0              |
