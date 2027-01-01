---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0a836befcb906eda3cfa9ba0cdf547dc156b9e93578af59fe64af463ffaa26f
title: Set Up Record Alert Category in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_record_alert_category_in_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_record_alert_category_in_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2567542d8cd19601a56250898634b2c20946228db76775580bb9d3a54517d7b3
description: If you're migrating data from Student Success Hub, to use alerts in Education Cloud, create a record alert category for each record type on the alert object.
products:
  - Education
release: "264"
---
# Set Up Record Alert Category in Education Cloud

If you're migrating data from Student Success Hub, to use alerts in Education Cloud, create a record alert category for each record type on the alert object.

1. From the object management settings for alerts, go to Record Types.
2. Note all listed record types.
3. From Setup, click **Developer Console**.
4. Click **File**, and then click **Open**.
5. Under Entity Type, click **Objects**, select **RecordAlertCategory**, and then click **Open**.
6. Select the **Id**, **DeveloperName**, **SystemModstamp**, and **CreatedDate** fields.
7. Click **Query**, and then click **Execute**.
8. Create a record alert category for a record type on the alert object:
    1. Click **Create New**.
    2. Enter the required details for the record type and save your changes.
        
        The record names must match.
    3. Similarly, create record alert categories for all the record types on the alert object.
9. To view the new records, on the Developer Console, click **Refresh Grid**.