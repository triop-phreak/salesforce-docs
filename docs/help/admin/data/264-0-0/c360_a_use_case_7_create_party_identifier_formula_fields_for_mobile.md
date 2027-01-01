---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b37b1141fb55fde5453f6df6a6dfd3f7764f0ebee13a203684edfcf60bddc6e4
title: "Use Case 7: Create Required Party Identifier Formula Fields for Mobile"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_case_7_create_party_identifier_formula_fields_for_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_7_create_party_identifier_formula_fields_for_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc6fc14a88dd9dab0424c5efab7974f2b3b466635261fbf599ad41f0f234b84f
description: This use case creates required party identifier formula fields to match on the Identity data stream.
products:
  - Data 360
release: "264"
---
# Use Case 7: Create Required Party Identifier Formula Fields for Mobile

This use case creates required party identifier formula fields to match on the Identity data stream.

Mobile App has implemented both Data 360 and MobilePush (in Marketing Cloud Engagement) modules of the Engagement Mobile SDK. This use case demonstrates a match based on mobile registration ID.

 
| Raw Data | Goal |
| --- | --- |
| deviceId | Create formula fields to match anonymous mobile users based on a shared registration ID across Data 360 and MobilePush and to enable anonymous user activation to Marketing Cloud Engagement. |

1. Create the Party Identification Type field on the Identity data stream.
    1. For Field Label, enter Party Identification Type.
    2. For Formula Return Type, select Text.
    3. For Value, select App Identifier.
2. Create the Party Identification Name field on the Identity data stream.
    1. For Field Label, enter Party Identification Name.
    2. For Formula Return Type, select Text.
    3. For Value, select Mobile SDK Shared Identifier.
3. Create the Party Identification ID field on the Identity data stream.
    1. For Field Label, enter Party Identification ID.
    2. For Formula Return Type, select Text.
    3. For Value, select CONCAT(sourceField\['deviceId'\], "\_","Mobile SDK Shared Identifier", "\_","Person identifier").