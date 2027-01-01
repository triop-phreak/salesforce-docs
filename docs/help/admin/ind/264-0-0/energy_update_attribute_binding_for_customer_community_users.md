---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6336d54a1a3c1ff63fedf04158a9ccc9faecd5293c18f756970b400f6534a9e6
title: Update Attribute Binding for Customer Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_update_attribute_binding_for_customer_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_update_attribute_binding_for_customer_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62b5c2c25e65dad36a2fa7c2e8e915679242b4751143de865bdf907464023012
description: Establish the relationship between entity fields and product attributes to ensure accurate data mapping during the comparison process.
products:
  - Energy and Utilities
release: "264"
---
# Update Attribute Binding for Customer Community Users

Establish the relationship between entity fields and product attributes to ensure accurate data mapping during the comparison process.

1. Download the [AttributeBindingDT\_sample](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/AttributeBindingDT_sample_csv.zip) CSV file.
2. From the App Launcher, find and select **Business Rule Engine**.
3. Select **Lookup Tables**, and then click **New**.
4. Select **Decision Table**, and then click **Next**.
5. Select **Default** in **Application Usage**.
6. Select **AttributeBindingDT** from the template list.
7. Add the API name to the **EntityAndFieldToAttributeDecisionTable** field.
8. Click **Save and Next**, and then click **Finish**.
9. Click **Upload CSV** and upload the mapping file.
10. After the upload is complete, click **Activate**.