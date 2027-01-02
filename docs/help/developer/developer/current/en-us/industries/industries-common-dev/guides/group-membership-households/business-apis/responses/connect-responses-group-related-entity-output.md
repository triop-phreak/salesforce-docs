---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9e68db01a4e4c14c3993dcb2e80d9da26fa537a9948d06e4ed87199fe59e374
title: Group Related Entity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/responses/connect-responses-group-related-entity-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-group-related-entity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22a5353166de60cafb29ff75c7a1af83cf8e4e910c4f3b3e9675048987befc8a
products:
  - Industry Solutions
---

# Group Related Entity

Output representation of the request to fetch the related records of a party relationship group.

## JSON Example



```nolang
{
   "relatedEntities":{
      "Task":[
            "00Txx000003rIRU",
         "00Txx000003rIUi"
      ],
      "CaseParticipant":[
         "1caxx00000000BL"
      ],
      "ContentDocumentLink":[
         "06Axx0000004C93"
      ],
      "Case":[
         "500xx000000bod7",
         "500xx000000boej"
      ],
      "Contact":[
         "003xx000004Wi5Q"
      ],
      "PublicComplaint":[
         "0fhxx000000006T"
      ],
      "WorkOrder":[
         "0WOxx0000000001"
      ],
      "CarePlan":[
         "1spxx000000003F"
      ],
      "Opportunity":[
         "006xx000001a332",
         "006xx000001a34e",
         "006xx000001a36G"
      ],
      "Lead":[
         "00Qxx000002TRbO"
      ],
      "Entity1__c":[
         "a01xx000003GaSF"
      ],
      "Asset":[
         "02ixx0000004HHi"
      ],
      "Allegation__c":[
         "a00xx000000bobV"
      ],
      "Contract":[
         "800xx000000bohx"
      ]
   }
}
```

## Properties

| Property Name     | Type                   | Description                                                                                                                     | Filter Group and Version | Available Version |
| ----------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `relatedEntities` | Map\<String, String[]> | Map of the related objects and their record IDs. For example, case participants, tasks, cases, contacts, and public complaints. | Small, 58.0              | 58.0              |
