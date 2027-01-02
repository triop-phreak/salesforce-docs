---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9a6e567ca6837207fc85186a90b7d5dc14c66b2712e86007881d56a9454eab8
title: Group Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-group-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-group-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f65d2c6e7943abda3922fe7bf130d3f189fb11b3e7b3efd1cfa34fbb35d0594e
products:
  - Industry Solutions
---

# Group Input

Input representation of a party relationship group.

## JSON Example



```nolang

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
    }
```

## Properties

| Name                     | Type                                               | Description                                                                                                              | Required or Optional | Available Version |
| ------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `category`               | String                                             | Category of the party relationship group.                                                                                | Optional             | 58.0              |
| `custom​Fields`          | Map\<String, Object>                               | Custom fields associated with the party relationship group.                                                              | Optional             | 58.0              |
| `description`            | String                                             | Description of the party relationship group.                                                                             | Optional             | 58.0              |
| `endDate`                | String                                             | End date associated with the party relationship group.                                                                   | Optional             | 58.0              |
| `group​Income`           | String                                             | Total income of the party relationship group.                                                                            | Optional             | 58.0              |
| `group​Size`             | String                                             | Number of active members associated with the party relationship group.                                                   | Optional             | 58.0              |
| `name`                   | String                                             | Name of the party relationship group.                                                                                    | Required             | 58.0              |
| `party​Relation​GroupId` | String                                             | Record ID of the party relationship group. Record ID is optional when creating a group and required when merging groups. | Required             | 58.0              |
| `primary​Address`        | [Address Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-address-input.md) | Primary address of the party relationship group.                                                                         | Required             | 58.0              |
| `start​Date`             | String                                             | Start date associated with the party relationship group.                                                                 | Optional             | 58.0              |
| `status`                 | String                                             | Status of the party relationship group. Valid values are:<ul><li>Active</li><li>Inactive</li></ul>                       | Optional             | 58.0              |
| `subtype`                | String                                             | Subclassification of the party relationship group type.                                                                  | Optional             | 58.0              |
| `type`                   | String                                             | Type of the party relationship group. Valid values are: <ul><li>Group</li><li>Household</li></ul>                        | Required             | 58.0              |
