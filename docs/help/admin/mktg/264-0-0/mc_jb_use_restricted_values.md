---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39784411e5bb06175cc04169142ae8cee2311144252f0bd17f07960566d44420
title: Use Restricted Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_use_restricted_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_restricted_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15fb0bf863f9c36323a51edcb68918823367740b8197c652ef1f0c3e2fd16990
description: To control the values available to select in the filter expression, an admin can use restricted values. Users who build the filter expression can choose from designated values only, not a default or blank value. In practice, restricted values are created in Contact Builder. Then when a user creates a journey, the dropdown menu used to set the attribute value displays a list of preselected values only.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use Restricted Values

To control the values available to select in the filter expression, an admin can use restricted values. Users who build the filter expression can choose from designated values only, not a default or blank value. In practice, restricted values are created in Contact Builder. Then when a user creates a journey, the dropdown menu used to set the attribute value displays a list of preselected values only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note

Contact Builder doesn't limit the data that is accepted into data extensions according to data type. Not all records in a data extension meet a data value condition set when setting restricted values. Contacts that don't meet restricted values conditions are sent down the Remainder path.

#### See Also

- [Create a Filter](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_a_filter.htm&release=264.0.0&type=5 "Create a filter to ensure that the intended Marketing Cloud Engagement contact enters your journey, follows a split activity path, or reaches the goal. Use contact data and journey data attributes in a filter as needed.")
- [Get Started with Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_getting_started_with_contact_builder.htm&language=en_US)
- [Data Designer in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_designer.htm&language=en_US)
- [Create an Attribute](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_an_attribute.htm&language=en_US)