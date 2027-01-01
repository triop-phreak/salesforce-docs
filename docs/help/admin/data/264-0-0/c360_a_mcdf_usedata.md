---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb7020ba537c27b46735cb26c569a42dc39f9548f0ce1251e1870c48a585f64
title: Use Data 360 Data Throughout Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mcdf_usedata.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mcdf_usedata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006433f540c47bd72718019672581bc679781acb1ae522fac6664808d77d9237
description: It’s important for Marketers to understand that their interaction with the data foundation varies based on the type of campaign that they’re activating. These recommendations maximize system performance.
products:
  - Data 360
release: "264"
---
# Use Data 360 Data Throughout Marketing Cloud Engagement

It’s important for Marketers to understand that their interaction with the data foundation varies based on the type of campaign that they’re activating. These recommendations maximize system performance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note See [Audience-Based Journeys](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_activation.htm&release=264.0.0&type=5 "After you create a segment in Data 360, you can publish it to an activation target.")

Using Data Extensions for Journey Entry

_Content Personalization_

When activating audiences from Data 360, we recommend including all attributes that are required to personalize the content throughout the targeted journey.

_Journey Decisioning_

When activating audiences from Data 360, we don’t recommend including attributes for journey decisioning. Instead, use the commonly shared attributes that have been established as part of the data foundation (the core Individual or Unified Individual data extensions) for the journey’s decisions and exit activities.

In an ad hoc journey scenario that requires decisioning attributes that aren’t already included in the data foundation, consider either:

- Updating the existing data foundation by including the required decisioning attributes in an existing activation used as part of the data foundation.
- Activating the audience with all attributes required for the journey for personalization and decisioning. Then temporarily connect the resulting data extension to the data foundation via the SF CDP Ad Hoc attribute group in the Engagement Contact Model.

Event-Triggered Journeys Using Data Actions or API for Journey Entry

_Content Personalization_

By default, event-triggered journeys use static [journey data](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_contact_data.htm&type=5&language=en_US) for content personalization. To use refreshed Contact Data for these journeys, use the personalization feature in Journey Builder or [AMPscript](https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-programmatic-languages/explore-ampscript) to reference the personalization attributes established in the data foundation you already created.

_Journey Decisioning_

When activating audiences from Data 360, we don’t recommend including attributes for journey decisioning. Instead, use the commonly shared attributes that have already been established as part of the data foundation for the journey’s decisions and wait and exit activities.

In an ad hoc journey scenario that requires decisioning attributes that aren’t already included in the data foundation, consider either:

- Updating the existing data foundation by including the required decisioning attributes in an existing activation used as part of the data foundation.
- Activating the audience with all attributes required for the journey for personalization and decisioning. Then, temporarily connect the resulting data extension to the data foundation via the SF CDP Ad Hoc Attribute Group in the Engagement Contact Model.