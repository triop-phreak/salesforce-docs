---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae9aff09a15a2d060786455bd897015d75a59d7733fb6f9039807cc6f2e19c98
title: Using Consent Preferences in Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_consent_preferences_in_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_consent_preferences_in_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95eb1550c176fb7763475bc85f35162ca837648b3e68a5f6c8e907d030c0b6ab
description: Learn more about how to use consent preferences in segmentation in Data 360.
products:
  - Data 360
release: "264"
---
# Using Consent Preferences in Segmentation

Learn more about how to use consent preferences in segmentation in Data 360.

If you’re using custom DMOs or attributes to store consumer consent preferences in Data 360, use them as filter criteria when creating a segment.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip We recommend that consent preferences be mapped to objects from the [Privacy Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_privacy_data_model.htm&type=5&language=en_US) but they can be mapped to custom objects as well.

For example, Northern Trail Outfitters created a segment of individuals who opted into email communication and haven’t opted out of promotions. They use the Consent Status attributes as filter criteria to ensure their segment honors individuals' consent preferences.

![NTO example of checking consent preferences in Segmentation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/CheckingConsentPreferences_segmentation_updated.png)

#### See Also

- [_Salesforce Help_: Create and Activate Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&release=264.0.0&type=5 "Use segmentation in Data 360 to break down your data into useful segments to understand, target, and analyze your customers. After you create a segment, you can publish it to an activation target.")