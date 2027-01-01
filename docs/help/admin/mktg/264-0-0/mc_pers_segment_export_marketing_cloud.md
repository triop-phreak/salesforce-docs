---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3f8460d8d54922e9cb8f9822b739dd20750d3904c2f8332f6adecf857878d6e
title: Export Segments to Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_export_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4d6b49d08056cd522b4430c95d607000a0ee9b33d957562d23c99970b712665
description: Configure a process in Automation Studio to automatically load CSV export files from the Personalization system to data extensions in Marketing Cloud Engagement. Complete these tasks in sequence.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Export Segments to Marketing Cloud Engagement

Configure a process in Automation Studio to automatically load CSV export files from the Personalization system to data extensions in Marketing Cloud Engagement. Complete these tasks in sequence.

1. **[Export a Segment to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud_steps.htm&release=264.0.0&type=5)**  
    Set up a nightly feed or a one-time export to synchronize Personalization segments with Marketing Cloud Engagement. For example, you can synchronize a segment to target a specific group with an email communication.
2. **[Connect the Personalization SFTP to Marketing Cloud Engagement for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_sftp_load_marketing_cloud.htm&release=264.0.0&type=5)**  
    To receive Personalization segments, configure the Personalization SFTP in Marketing Cloud Engagement. You can create a file location and add your existing SFTP account details.
3. **[Create a Target Data Extension in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_load_marketing_cloud_extension.htm&release=264.0.0&type=5)**  
    Set up a target data extension in Marketing Cloud Engagement to map the fields in the segment that you’re exporting. After you create the data extension, save the external key to set up data extracts in Automation Studio.
4. **[Find a Segment’s ID](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_id_find.htm&release=264.0.0&type=5)**  
    You use a segment’s ID when defining its automation process in Automation Studio. There are also instances when you need a segment’s ID for an ETL data feed.
5. **[Define an Automation for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_automation_studio_load.htm&release=264.0.0&type=5)**  
    Configure and schedule an automation for segment exports. You can also test the automation before activating it.