---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cca17980de40bdbb8a31d39b234b5b162cb6b4a5c38b8588190bd147f102997
title: Creating a Custom Output Object for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_prepare_customoutput.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c81377d87ae855c66bc7fac3b34b476fb38c7240b1135261319655884e128f2d
description: Set up Salesforce Maps Advanced to create events on reps’ calendars as the output of creating routes. If you don’t want to use events to represent visits, create a custom output object. For example, you can create a custom output object based on visits in Consumer Goods.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Creating a Custom Output Object for Visits

Set up Salesforce Maps Advanced to create events on reps’ calendars as the output of creating routes. If you don’t want to use events to represent visits, create a custom output object. For example, you can create a custom output object based on visits in Consumer Goods.

1. **[Create a Lookup Relationship Between Your Custom Object and Waypoints](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput_lookup.htm&release=264.0.0&type=5)**  
    After you create your custom object for Salesforce Maps Advanced output, create a lookup relationship with the Maps Advanced Route Waypoint object.
2. **[Create a Custom Event](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput_event.htm&release=264.0.0&type=5)**  
    To ensure that your custom object’s records appear on your reps’ schedules in Salesforce Maps Advanced, create a custom event.

#### See Also

- [_Salesforce Help_: Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US)