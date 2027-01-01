---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceca8eab69b306deca7e08b6191c2b5899a8785e8d1e80fe510076c53ecc011e
title: Add Custom Fields on Education Cloud Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_custom_fields_on_education_cloud_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_custom_fields_on_education_cloud_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9b52fe6aeeeebc8716f64bde15cbb0c4dee138faccdf69e12f5a2fc547a5870
description: Ensure that the required custom fields are available on the case participant, care plan, and service appointment objects in Education Cloud. If they aren't available, add the missing fields manually.
products:
  - Education
release: "264"
---
# Add Custom Fields on Education Cloud Objects

Ensure that the required custom fields are available on the case participant, care plan, and service appointment objects in Education Cloud. If they aren't available, add the missing fields manually.

1. From the object management settings for case participant, go to Fields & Relationships.
2. Click **New**.
3. Under Data Type, select **Text**, and then click **Next**.
4. Enter SuccessPlan Legacy ID as the field label.
5. Enter 255 as the length.
6. In Field Name, enter SuccessPlan\_Legacy\_Id, and then click **Next**.
7. Ensure that System Administrator and Analytics Cloud Integration User profiles are enabled for field visibility.
8. Click **Next**, and then save your changes.
9. Similarly, add the missing field for service appointment.
    
    | Object | Data Type | Field Label | Length | Field Name |
    | --- | --- | --- | --- | --- |
    | Service Appointment | Text | Service Resource | 255 | FSLDemoTools\_Service\_Resource |
10. If you’re migrating data from Student Success Hub, similarly, add the missing field for care plan.
    
    | Object | Data Type | Field Label | Length | Field Name |
    | --- | --- | --- | --- | --- |
    | Care Plan | Text | SuccessPlan Legacy ID | 255 | SuccessPlan\_Legacy\_Id |