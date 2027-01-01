---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8d738f10ef7ee9ba4ac85f7be1ef75fb7e9544abb96b998b6d3f11f2d6c3ce3
title: Add Custom Fields on Education Cloud Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_custom_fields_on_education_cloud_objects_neworg.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_custom_fields_on_education_cloud_objects_neworg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06fc8cbc574d7d034594e854730bcea113467aac90879f70913f46a6a0d7db00
description: Ensure that the required custom fields are available on the case participant and care plan objects in Education Cloud. If they aren't available, add the missing fields manually.
products:
  - Education
release: "264"
---
# Add Custom Fields on Education Cloud Objects

Ensure that the required custom fields are available on the case participant and care plan objects in Education Cloud. If they aren't available, add the missing fields manually.

1. From the object management settings for case participant, go to Fields & Relationships.
2. Click **New**.
3. Under Data Type, select **Text**, and then click **Next**.
4. Enter SuccessPlan Legacy ID as the field label.
5. Enter 255 as the length.
6. In Field Name, enter SuccessPlan\_Legacy\_Id, and then click **Next**.
7. Ensure that System Administrator and Analytics Cloud Integration User profiles are enabled for field visibility.
8. Click **Next**, and then save your changes.
9. Similarly, add the missing field for care plan.
    
    | Object | Data Type | Field Label | Length | Field Name |
    | --- | --- | --- | --- | --- |
    | Care Plan | Text | SuccessPlan Legacy ID | 255 | SuccessPlan\_Legacy\_Id |