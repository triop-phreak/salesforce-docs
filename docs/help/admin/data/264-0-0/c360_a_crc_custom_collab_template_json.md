---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0673e3ab55975edc862b1f1937b6619b338a3331f902b6cd8b76fb9e37863e1d
title: Custom Collaboration Template Sample JSON
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_custom_collab_template_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collab_template_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f2851189b5a29fdd09c8c192902fde6f2c43ee1773693e954d06878c3bf6c9
description: Copy the template code below or download it directly in Data 360 to begin creating your custom template. Fill in the required and optional fields with appropriate values.
products:
  - Data 360
release: "264"
---
# Custom Collaboration Template Sample JSON

Copy the template code below or download it directly in Data 360 to begin creating your custom template. Fill in the required and optional fields with appropriate values.

```
{
  "name": "CustomTemplateExample",
  "description": "Example of Clean Room Customized Templates",
  "tables": {
    "tableConfigs": [
      {
        "name": "Provider",
        "description": "Provider table.",
        "role": "Provider",
        "columns": [
          {
            "name": "SegmentName",
            "description": "Name of the segment.",
            "type": "STRING",
            "defaultValue": "ProviderSegmentName"
          },
          {
            "name": "Category",
            "description": "Category of the segment.",
            "type": "STRING",
            "defaultValue": "ProviderCategory"
          },
          {
            "name": "ParentCategory",
            "description": "Parent Category of the segment.",
            "type": "STRING",
            "defaultValue": "ProviderParentCategory"
          },
          {
            "name": "SegmentSize",
            "description": "Size of the segment.",
            "type": "STRING",
            "defaultValue": "ProviderSegmentSize"
          },
          {
            "name": "MemberId",
            "description": "Member ID, only aggregation or joins is allowed.",
            "type": "STRING"
          },
          {
            "name": "SegmentId",
            "description": "Segment ID",
            "type": "STRING"
          },
          {
            "name": "HashedEmailAddress",
            "description": "Contact ID hashed with SHA256, used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "EMAIL",
              "alias": "matchkey"
            }
          },
          {
            "name": "ContactPointPhone",
            "description": "Phone number used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "PHONE",
              "alias": "matchkey"
            },
            "defaultValue": "ProviderContactPointPhone"
          },
          {
            "name": "MobileAdId",
            "description": "Mobile advertising identifier used as a match key (compound with DeviceType)",
            "type": "STRING",
            "matchPolicy": {
              "type": "MAID",
              "alias": "matchkey"
            },
            "defaultValue": "ProviderMobileAdId"
          },
          {
            "name": "DeviceType",
            "description": "Device type qualifier for the MAID match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "MAID",
              "alias": "matchkey_qualifier"
            },
            "defaultValue": "ProviderDeviceType"
          },
          {
            "name": "OttId",
            "description": "OTT (over-the-top) identifier used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "OTT",
              "alias": "matchkey"
            },
            "defaultValue": "ProviderOttId"
          }
        ]
      },
      {
        "name": "Consumer",
        "description": "Consumer table.",
        "role": "Consumer",
        "columns": [
          {
            "name": "SegmentId",
            "description": "Segment ID",
            "type": "STRING"
          },
          {
            "name": "SegmentName",
            "description": "Name of the segment.",
            "type": "STRING",
            "defaultValue": "ConsumerSegmentName"
          },
          {
            "name": "SegmentSize",
            "description": "Size of the segment.",
            "type": "STRING",
            "defaultValue": "ConsumerSegmentSize"
          },
          {
            "name": "HashedEmailAddress",
            "description": "Contact ID hashed with SHA256",
            "type": "STRING",
            "matchPolicy": {
              "type": "EMAIL",
              "alias": "matchkey"
            }
          },
          {
            "name": "ContactPointPhone",
            "description": "Phone number used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "PHONE",
              "alias": "matchkey"
            },
            "defaultValue": "ConsumerContactPointPhone"
          },
          {
            "name": "MobileAdId",
            "description": "Mobile advertising identifier used as a match key (compound with DeviceType)",
            "type": "STRING",
            "matchPolicy": {
              "type": "MAID",
              "alias": "matchkey"
            },
            "defaultValue": "ConsumerMobileAdId"
          },
          {
            "name": "DeviceType",
            "description": "Device type qualifier for the MAID match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "MAID",
              "alias": "matchkey_qualifier"
            },
            "defaultValue": "ConsumerDeviceType"
          },
          {
            "name": "OttId",
            "description": "OTT (over-the-top) identifier used as a match key",
            "type": "STRING",
            "matchPolicy": {
              "type": "OTT",
              "alias": "matchkey"
            },
            "defaultValue": "ConsumerOttId"
          },
          {
            "name": "EngagementConsent",
            "description": "Map the consent related data here with filters to apply consent filtering",
            "type": "STRING",
            "tooltip": "Map the field that stores consent status for target users.",
            "defaultValue": "NOT_ALLOWED"
          },
          {
            "name": "SubscriptionConsent",
            "description": "Map the consent related data here with filters to apply consent filtering",
            "type": "STRING",
            "tooltip": "Map the field that stores consent status for target users for communication.",
            "defaultValue": "NOT_ALLOWED"
          }
        ]
      }
    ]
  },
  "queries": {
    "queryConfigs": [
      {
        "name": "OverlapQuery",
        "useCase": "Overlap",
        "description": "Query to calculate the overlap between consumers and providers.",
        "type": "SQL",
        "source": "SELECT Consumer.SegmentId AS Segment_Id__c, Consumer.SegmentName AS Segment_Name__c, Provider.SegmentName AS Provider_Segment_Name__c, Provider.Category AS Provider_Segment_Category__c, Provider.ParentCategory AS Provider_Segment_Parent_Category__c, Provider.SegmentSize AS Provider_Segment_Size__c, Consumer.SegmentSize AS Segment_Size__c, COUNT(DISTINCT Provider.MemberId) AS Matching_Population_Count__c FROM Consumer JOIN Provider ON Consumer.matchkey = Provider.matchkey AND Consumer.matchkeyType = Provider.matchkeyType AND (Consumer.matchkey_qualifier = Provider.matchkey_qualifier OR (Consumer.matchkey_qualifier IS NULL AND Provider.matchkey_qualifier IS NULL)) WHERE Consumer.SegmentId = :segment_id GROUP BY Consumer.SegmentId, Consumer.SegmentName, Provider.SegmentName, Provider.Category, Provider.ParentCategory, Provider.SegmentSize, Consumer.SegmentSize HAVING COUNT(DISTINCT Provider.MemberId) >= :threshold_count",
        "queryParameters": {
          "queryParamConfigs": [
            {
              "name": "segment_id",
              "type": "VARCHAR",
              "description": "Segment ID to filter the query results"
            },
            {
              "name": "threshold_count",
              "type": "INTEGER",
              "description": "threshold_count"
            }
          ]
        },
        "referencedTables": [
          "Consumer",
          "Provider"
        ]
      },
      {
        "name": "ActivationQuery",
        "useCase": "Activation",
        "description": "Query to activate consumer segment data to provider's destination.",
        "type": "SQL",
        "source": "SELECT DISTINCT Consumer.SegmentName AS Consumer_Segment_Name__c, Provider.SegmentName AS Provider_Segment_Name__c, Provider.SegmentId AS Provider_Segment_Id__c, Provider.Category AS Provider_Segment_Category__c, Provider.ParentCategory AS Provider_Segment_Parent_Category__c, Provider.MemberId AS Provider_Member_Id__c, Provider.matchkey AS Provider_Match_Key__c, Provider.matchkeyType AS Provider_Match_Key_Type__c, Provider.matchkey_qualifier AS Provider_Match_Key_Qualifier__c FROM Consumer JOIN Provider ON Consumer.matchkey = Provider.matchkey AND Consumer.matchkeyType = Provider.matchkeyType AND (Consumer.matchkey_qualifier = Provider.matchkey_qualifier OR (Consumer.matchkey_qualifier IS NULL AND Provider.matchkey_qualifier IS NULL)) WHERE Consumer.SegmentId = :segment_id",
        "queryParameters": {
          "queryParamConfigs": [
            {
              "name": "segment_id",
              "type": "VARCHAR",
              "description": "Segment ID to filter the query results"
            }
          ]
        },
        "referencedTables": [
          "Consumer",
          "Provider"
        ]
      }
    ]
  }
}
```