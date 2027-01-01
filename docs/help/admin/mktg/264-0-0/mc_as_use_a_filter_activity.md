---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 534e436e0e9ec63d6f3afc2f88628ec74e23b5481ae1c12210eccfe8a04ccec8
title: Filter Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_use_a_filter_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_a_filter_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5a7809387331731b3d15410fab5adf79736a8dc665834ff5873af1e6513f57d
description: Apply the logic of a data filter you select to create a group or data extension in Automation Studio. Filtering subscribers or contacts makes targeting specific subscribers or contacts based on their attributes and other conditions easier.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Filter Activity

Apply the logic of a data filter you select to create a group or data extension in Automation Studio. Filtering subscribers or contacts makes targeting specific subscribers or contacts based on their attributes and other conditions easier.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The Filter activity always overwrites existing rows in the data extension.

## Considerations

- Data filters are created in Email Studio. Create the data filter you plan to use in the filter activity before configuring the activity.
- If you select a filter that is based on profile attributes, select the list to segment with the filter. Provide a name for the group that contains the resulting segment.
- If you are filtering a data extension, a new data extension is created as a destination for filtered contact records. Select the data filter and provide a name for the data extension where the resulting segment is added.
- The Filter activity has a timeout of 2 hours.

- **[Create a Filter Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_filter_subscribers_or_contacts.htm&release=264.0.0&type=5)**  
    Apply a data filter to create a group or data extension containing records that meet a set of criteria. For example, use a Filter activity in Automation Studio to sort out subscribers from a larger subscriber list.

#### See Also

- [Data Filters with Enhanced Subscriber Features in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filters_with_enhanced_subscriber_feature.htm&type=5&language=en_US)