---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3720da9466d6b23bc6cd6dee70979c32f4125b45b9cddd67d06991b8223b85d6
title: Group Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/responses/connect-responses-merge-group-fields-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-merge-group-fields-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b51ccf5df29ac54d1dc880825ad0f58176de1ff2b95473f4cc64bc6215e973e1
products:
  - Industry Solutions
---

# Group Fields

Output representation of the fields of the party relationship groups to be merged.

## JSON Example



```nolang
{
   "accountFields":[
      "field1",
      "field2",
      "field3",
      "customFields":[
         "customField1",
         "customField2"
      ]
   ],
   "prgFields":[
      "field1",
      "field2",
      "field3",
      "customFields":[
         "customField1",
         "customField2"
      ]
   ],
   "accId1":{
      "Account":{
         "name":"Account A",
         "shippingAddress":"",
         "customFields":{
            "customField1":"sample_customfield1",
            "customField2":"sample_customfield2"
         }
      },
      "PRG":{
         "name":"Smith Household",
         "category":"Staying under the same roof",
         "customFields":{
            "customField1":"sample_customfield3",
            "customField2":"sample_customfield4"
         }
      }
   },
   "accId2":{
      "Account":{
         "name":"Account B",
         "shippingAddress":"",
         "customFields":{
            "customField1":"sample_customfield5",
            "customField2":"sample_customfield6"
         }
      },
      "PRG":{
         "name":"Marshall Household",
         "category":"Staying under the same roof",
         "customFields":{
            "customField1":"sample_customfield7",
            "customField2":"sample_customfield8"
         }
      }
   }
}

```

## Properties

| Property Name   | Type                 | Description                                                  | Filter Group and Version | Available Version |
| --------------- | -------------------- | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `accId1`        | Map\<String, Object> | ID of the primary party relationship group.                  | Small, 58.0              | 58.0              |
| `accId2`        | Map\<String, Object> | ID of the secondary party relationship group.                | Small, 58.0              | 58.0              |
| `accountFields` | Object[]             | List of fields associated with the account.                  | Small, 58.0              | 58.0              |
| `prgFields`     | Object[]             | List of fields associated with the party relationship group. | Small, 58.0              | 58.0              |
