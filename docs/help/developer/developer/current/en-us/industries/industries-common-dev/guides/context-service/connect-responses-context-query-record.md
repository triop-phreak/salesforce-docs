---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 483ffaeca7b97d37138453b351d2b257faafedbd6fbb92ae7b4d53540d3adda0
title: Context Query Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-context-query-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-query-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1590b8e4faf2574342ce97fc5e4b20a63d45dbb51db14e28f1d215bc9c522da
products:
  - Industry Solutions
---

# Context Query Record

Output representation of context query record, including primary and associated child records.

- Sample Response

  - :
    

    ```nolang
    {
       "childQueryRecords":[
          {
             "childQueryRecords":[

             ],
             "record":{
                "attributesAndValues":{
                   "Name":"Acme Corp",
                   "BillingAddress":"{city:New York,country:USA,geocodeAccuracy:null,latitude:null,longitude:null,postalCode:31349,state:NY,street:10 Main Rd.}",
                   "Industry":"Manufacturing",
                   "Type":"Prospect"
                },
                "businessObjectType":"Account",
                "childBusinessObjectTypes":[
                   "OpportunityItem",
                   "OrderItem"
                ],
                "contextDataRecordId":"003xx000004WhFsAAK",
                "currentState":"CREATED",
                "lastUpdatedTimeStamp":"2023-10-11 04:46:13.804"
             }
          }
       ]
    }
    ```

| Property Name       | Type                                                            | Description                                                      | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------ | ----------------- |
| `childQueryRecords` | [Context Query Record](#context-query-record)                   | List of child query records derived from the main context query. | Small, 59.0              | 59.0              |
| `record`            | [Context Data Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-data-record.md) | The context data record obtained from the query.                 | Small, 59.0              | 59.0              |
