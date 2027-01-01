---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff3d61085b7482cb1f87469526936762031e698cda680377d3fe3d72b763af3d
title: Add Subscribers to an Auto-Suppression List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_add_subscribers_to_auto_suppression_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_add_subscribers_to_auto_suppression_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1aaa8d2b15b9dcfce71517ef5a9d0f9847d0bb998053b7d7f8645585ebfc0f7
description: To prevent extra subscribers from receiving triggered sends, add them to an auto-suppression list in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add Subscribers to an Auto-Suppression List

To prevent extra subscribers from receiving triggered sends, add them to an auto-suppression list in Email Studio.

1. In Email Studio, click **Admin**.
2. Click **Auto-Suppression Configuration** under Send Management.
3. Select the auto-suppression list for the additional subscribers.
4. Click **Create**.
5. Fill out these fields.
    
    |  |  |
    | --- | --- |
    | Email Address | The email address of the unsubscribed subscriber |
    | Date Added | The date the subscriber joined the list |
    | Any other custom attributes you defined for this list | Varies |
6. Click **Save**.

To add multiple subscribers at once, use an import activity in Automation Studio. When creating a new copy or import definition, select the suppression list as the import destination. See [Import or Copy Large Datasets](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_copy_or_import.htm&type=5&language=en_US)

#### See Also

- [Import or Copy a Large Dataset Using a Data Extension as the Source](https://help.salesforce.com/s/articleView?id=mktg.mc_as_copy_large_datasets_using_data_extension.htm&language=en_US)