---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8e44094b38361b899ae5d797e6e7fd90927268feaddd970230a32c401af09f8
title: Unified Object Search Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-unified-object-search-data-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b6ec9dfa3ac7a95389c9597b023b32c8f75eafc6298c2859afcca3564e7583
products:
  - Industry Solutions
---

# Unified Object Search Data

Output representation of the unified object search data.

## JSON Example



```nolang
{
   "data":{
      "searchResultFields":[
         {
            "fieldLabel":"Provider Name",
            "fieldName":"ProviderName",
            "fieldType":"string"
         },
         {
            "fieldLabel":"Provider Type",
            "fieldName":"ProviderType",
            "fieldType":"string"
         },
         {
            "fieldLabel":"Specialty",
            "fieldName":"Specialty",
            "fieldType":"textarea"
         }
      ],
      "searchResultRecords":[
         {
            "fieldValues":[
               {
                  "recordTextValue":"Marvin Monroe"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Mental Health|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLTIA2"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"Julius Hibbert"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Primary Care|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLbIAM"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"Nick Riviera"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Surgery|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLYIA2"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"Robert Kelso"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Primary Care|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLVIA2"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"John Dorian"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Primary Care|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLWIA2"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"Percival Cox"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Primary Care|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLXIA2"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"Christopher Turk"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Surgery|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLZIA2"
               }
            ]
         },
         {
            "fieldValues":[
               {
                  "recordTextValue":"Elliot Reid"
               },
               {
                  "recordTextValue":"Medical Doctor"
               },
               {
                  "recordTextValue":"|Primary Care|"
               },
               {
                  "recordTextValue":"0d0Z60000004CLaIAM"
               }
            ]
         }
      ]
   },
   "errors":[

   ],
   "status":"SUCCESS",
   "summary":{
      "aggregateRecordCount":{

      },
      "aggregateRecordCountByCriteria":{
         "ProviderType":{

         },
         "FacilityName":{

         }
      },
      "isMoreRecordsPresent":false
   }
}
```

## Properties

| Property Name             | Type                                                                                                  | Description                                                                                                                                          | Filter Group and Version | Available Version |
| ------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `data`                    | [Unified Object Search Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-data.md)                | Details of the criteria-based search and filter results.                                                                                             | Small, 58.0              | 58.0              |
| `errors`                  | [Timeline Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-timeline-error.md)[]                                               | Details of the errors that were displayed.                                                                                                           | Small, 58.0              | 58.0              |
| `mapData`                 | [Unified Object Search Result Map Data](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-map-data.md)[] | Map details of the records whose location is displayed in search results. Omitted from the response when `fetchAllRecordIds` is `true`.              | Small, 61.0              | 61.0              |
| `offset`                  | Integer                                                                                               | Number of records that are skipped before returning all records. Omitted from the response when `fetchAllRecordIds` is `true`.                       | Small, 61.0              | 61.0              |
| `pageNumber`              | Integer                                                                                               | Number of the page. Omitted from the response when `fetchAllRecordIds` is `true`.                                                                    | Small, 58.0              | 58.0              |
| `pageSize`                | Integer                                                                                               | Number of search result records on each page. Omitted from the response when `fetchAllRecordIds` is `true`.                                          | Small, 58.0              | 58.0              |
| `resultAggregationFields` | String[]                                                                                              | The fields that are selected in the search criteria configuration and are used to group and aggregate search results.                                | Small, 58.0              | 58.0              |
| `status`                  | String                                                                                                | Indicates whether the request succeeded (`SUCCESS`) or failed (`FAILURE`).                                                                           | Small, 58.0              | 58.0              |
| `summary`                 | [Unified Object Search Result Summary](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-summary.md)     | The summary of the count of records for each search result aggregation criteria field. Omitted from the response when `fetchAllRecordIds` is `true`. | Small, 58.0              | 58.0              |
