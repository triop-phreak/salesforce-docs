---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3887d08b53f969d896c09c495605aed6149491de534c3de06df7f52593925fe
title: Identity Boost Custom Template Sample JSON
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_id_boost_custom_template_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_id_boost_custom_template_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 057f1341d095156515e69c1ed3e3772940c4d6943a96b03e34e5179a3214590b
description: Copy the template code below or download it directly in Data 360 to begin creating your custom template for the identity boost use case. Fill in the required and optional fields with appropriate values.
products:
  - Data 360
release: "264"
---
# Identity Boost Custom Template Sample JSON

Copy the template code below or download it directly in Data 360 to begin creating your custom template for the identity boost use case. Fill in the required and optional fields with appropriate values.

```
{
 "name": "MatchBoost",
 "description": "Boost matching population",
 "tables": {
   "tableConfigs": [
     {
       "name": "FirstPartyDataSet",
       "description": "Data set comprising first party information",
       "role": "Consumer",
       "columns": [
         {
           "name": "IndividualId",
           "description": "Captures the Individual Id",
           "type": "STRING"
         },
         {
           "name": "RealId",
           "description": "Captures the Real ID that is minted by the identity provider",
           "type": "STRING",
           "defaultValue": "DEFAULT"
         },
         {
           "name": "FirstName",
           "description": "Captures the First Name of the user",
           "type": "STRING",
           "defaultValue": "DEFAULT"
         },
         {
           "name": "LastName",
           "description": "Captures the Last Name of the user",
           "type": "STRING",
           "defaultValue": "DEFAULT"
         },
         {
           "name": "EmailAddress",
           "description": "Captures the Email address",
           "type": "STRING"
         },
         {
           "name": "PhoneNumber",
           "description": "Captures the Phone Number",
           "type": "STRING",
           "defaultValue": "DEFAULT"
         }
       ]
     }
   ]
 },
 "queries": {
   "queryConfigs": [
     {
       "name": "MatchBoost",
       "useCase": "MatchBoost",
       "description": "Enrich first party dataset using third party data",
       "type": null,
       "source": null,
       "queryParameters": null,
       "referencedTables": ["FirstPartyDataSet"]
     }
   ]
 },
 "useCaseConfigs": {
   "MatchBoost": {
     "useCaseType": "MatchBoost",
     "supportedContactPoints": [
       "Email",
       "PhoneNumber"
     ],
     "outputObjects": {
       "outputObjectConfigs": [
         {
           "objectName": "SAMPLE_BRIDGE_TABLE",
           "bridgeTable": {
             "sourceIdFieldName": "SourceId__c"
           },
           "relatedTable": null
         },
         {
          "objectName": "SAMPLE_INDV_BOOSTED",
          "bridgeTable": null,
          "relatedTable": {
            "sourceObjectName": "ssot__Individual__dlm",
            "pathFromBridgeTable": [
              {
                "sourceAttribute": {
                  "objectName": "SAMPLE_INDV_BOOSTED3",
                  "fieldName": "Id__c"
                },
                "targetAttribute": {
                  "objectName": "SAMPLE_BRIDGE_TABLE3",
                  "fieldName": "RealId__c"
                }
           }
         ]
       }
      },
      {
          "objectName": "CONTACTEMAIL_BOOSTED",
          "bridgeTable": null,
          "relatedTable": {
            "sourceObjectName": "ssot__ContactPointEmail__dlm",
            "pathFromBridgeTable": [
              {
                "sourceAttribute": {
                  "objectName": "CONTACTEMAIL_BOOSTED3",
                  "fieldName": "PartyId__c"
                },
                "targetAttribute": {
                  "objectName": "SAMPLE_BRIDGE_TABLE3",
                  "fieldName": "RealId__c"
                }
           }
         ]
       }
      }
       ]
     }
   }
 }
}
```