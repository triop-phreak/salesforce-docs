---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95be0ebbcff450a5fcfba3e50eae6a37310aa4494c6cba694693a34704ed732b
title: Group Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-group-definition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-group-definition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 879a716b0500aa45edee5fdda5025f1ea8099355076381ef718bfae459c8e107
products:
  - Industry Solutions
---

# Group Definition Input

Input representation of a party relationship group definition.

## JSON Example



```nolang
{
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
          "postalCode":"90042"
       },
       "phone":"0123456789"
    },
    "groupDetail":{
       "name":"prg5",
       "category":"Staying under the same roof",
       "type":"Household",
       "groupSize":"2",
       "groupIncome":"20000",
       "primaryAddress":{
          "street":"",
          "city":"Los Angeles",
          "state":"California",
          "country":"USA",
          "postalCode":"90042"
       }
    },
    "member":{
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
    },
    "externalMember":{
       "records":[
          {
             "contactId":"003xx000004WhJ2AAK",
             "roles":"Decision Maker"
          }
       ]
    },
    "relatedGroup":{
       "relations":[
          {
             "type":"Direct",
             "roleRelationId":"0zlxx000000001dAAA",
             "relatedAccountId":"001xx000003GYodAAG"
          }
       ]
    },
    "relatedAccount":{
       "relations":[

       ]
    }
 }
```

## Properties

| Name              | Type                                                                   | Description                                                                                                | Required or Optional | Available Version |
| ----------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `account​Detail`  | Map\<String, Object>                                                   | Account details associated with the party relationship group.                                              | Required             | 58.0              |
| `external​Member` | [Member Record Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-member-record-input.md)[]       | External member details of the party relationship group.                                                   | Optional             | 58.0              |
| `group​Detail`    | Map\<String, Object>                                                   | Party relationship group details, such as group size, group income, address, and associated custom fields. | Required             | 58.0              |
| `member`          | [Member Record Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-member-record-input.md)[]       | Member details of the party relationship group being created.                                              | Required             | 58.0              |
| `related​Account` | [Account Relation Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-account-relation-input.md)[] | Data of the account that’s related to the party relationship group being created.                          | Optional             | 58.0              |
| `related​Group`   | [Account Relation Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-account-relation-input.md)[] | Data of the group that’s related to the party relationship group being created.                            | Optional             | 58.0              |
