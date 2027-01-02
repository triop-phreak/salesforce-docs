---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9337d0839d033722c02d14e9dcf46d1f33dc586497f9e75287f93c772dfce28
title: Context Data Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-context-data-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-data-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09f306feb8df574f69b3c0224b412ddcb6491c304245c913d42917fd0fc63f52
products:
  - Industry Solutions
---

# Context Data Record

Output representation of context data record, including its attributes, type, associated child objects, and other relevant metadata.

- Sample Response

  - :
    
    ```nolang
    {
                "childQueryRecords": [
                    {
                        "childQueryRecords": [],
                        "record": {
                            "attributesAndValues": {
                                "Name": "Acme Corp",
                                "BillingAddress": "{city:New York,country:USA,geocodeAccuracy:null,latitude:null,longitude:null,postalCode:31349,state:NY,street:10 Main Rd.}",
                                "Industry": "Manufacturing",
                                "Type": "Prospect"
                            },
                            "businessObjectType": "Account",
                            "childBusinessObjectTypes": [
                                "OpportunityItem",
                                "OrderItem"
                            ],
                            "contextDataRecordId": "003xx000004WhFsAAK",
                            "currentState": "CREATED",
                            "lastUpdatedTimeStamp": "2023-10-11 04:46:13.804"
                        }
                    }
                ]
            }
        ]
    }
    ```

| Property Name              | Type                 | Description                                                             | Filter Group and Version | Available Version |
| -------------------------- | -------------------- | ----------------------------------------------------------------------- | ------------------------ | ----------------- |
| `attributesAndValues`      | Map\<String, Object> | Mapping of attributes to their corresponding values within the context. | Small, 59.0              | 59.0              |
| `businessObjectType`       | String               | Type of business object.                                                | Small, 59.0              | 59.0              |
| `childBusinessObjectTypes` | String[]             | List indicating types of child business objects.                        | Small, 59.0              | 59.0              |
| `contextDataRecordId`      | String               | Unique ID of the context data record.                                   | Small, 59.0              | 59.0              |
| `currentState`             | String               | The current status of the context data record.                          | Small, 59.0              | 59.0              |
| `lastUpdatedTimeStamp`     | String               | The last updated time stamp of context data record.                     | Small, 59.0              | 59.0              |
