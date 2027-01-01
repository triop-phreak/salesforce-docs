---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf9fe47113c6eaf7518f486b8538c5a5923dbef46def05861142e4f25066dc3e
title: Create a Filter Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_filter_subscribers_or_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_filter_subscribers_or_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e05551cc961295b63f83fd52a59d920683ae1bcc980e72e87fc2837f32ae9c4
description: Apply a data filter to create a group or data extension containing records that meet a set of criteria. For example, use a Filter activity in Automation Studio to sort out subscribers from a larger subscriber list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Filter Activity

Apply a data filter to create a group or data extension containing records that meet a set of criteria. For example, use a Filter activity in Automation Studio to sort out subscribers from a larger subscriber list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Before using a Filter activity, first create a data filter in Email Studio. If you select to create a new data extension, it will be created once you run the Filter activity.

1. Click **Create Activity**.
2. Select **Filter**.
3. Provide a name, folder location, external key, and description to identify and describe the activity.
4. Choose a filter definition to see its details. Check the Filter Type to confirm that the filter definition applies to the data source, list, or data extension you intend.
    
    ![Check filter properties to determine if the filter applies to profile attributes or a data extension.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_filter_properties_1.png)
5. If your data filter is applied to profile attributes, select a source list created in Email Studio.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If your data filter is applied to a data extension, selecting a source list is not necessary. The data extension selected when configuring the data filter is the source.
6. If your data filter is applied to profile attributes, name the group that is created when this Filter activity runs and choose a group folder to store it.
7. While creating your data filter in Email Studio, if you select to apply it to a data extension, a new data extension will be created as the destination for the filtered contact records. Provide a name, external key, and description for this data extension to easily identify it after the activity runs.

![Select a source list and name the group that results from this filter activity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_filter_results_1.png)