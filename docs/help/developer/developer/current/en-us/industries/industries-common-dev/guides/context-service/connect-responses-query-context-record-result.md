---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4340221d8eee763dccdc9b7d0237a534917b318d9de4250d59e24f603f71401
title: Query Context Record Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-query-context-record-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-context-record-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2be2d81909bba01d4858536727b64fde4c557c16f48d5aed7616649938150463
products:
  - Industry Solutions
---

# Query Context Record Result

Output representation of query result context record.

- Sample Response

  - :
    

    ```nolang
    {
       "contextId":"7bc695bc-f38b-4a94-8a95-0caa50f3da53",
       "isDone":true,
       "isSuccess":true,
       "queryRecords":[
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

| Property Name  | Type                                                                | Description                                                                    | Filter Group and Version | Available Version |
| -------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `contextId`    | String                                                              | ID for the context record that is queried.                                     | Small, 59.0              | 59.0              |
| `isDone`       | Boolean                                                             | Indicates whether the query operation is complete `(true)` or not `(false)`.   | Small, 59.0              | 59.0              |
| `isSuccess`    | Boolean                                                             | Indicates whether the status of query is successful `(true)` or not `(false)`. | Small, 59.0              | 59.0              |
| `queryRecords` | [Context Query Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-query-record.md)[] | List of the retrieved context query records.                                   | Small, 59.0              | 59.0              |
