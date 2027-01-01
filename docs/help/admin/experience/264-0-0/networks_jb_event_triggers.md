---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16b5bda35d712a1c351537cf9090697381444f36c8d552d8e20e2ab6b6fd128d
title: Triggering Journeys Based on Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_jb_event_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_jb_event_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b4fcfd92d78e41353ef3d6ca9bb9a8377f249ad57d534aade38d7153d6f0421
description: You can trigger journeys based on an event that happens in the site, like when members join.
products:
  - Experiences
release: "264"
---
# Triggering Journeys Based on Events

You can trigger journeys based on an event that happens in the site, like when members join.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

For an event to trigger a journey, the object that the event happens to must be workflow-enabled. Most standard objects in Salesforce (such accounts, leads, case, and opportunity), all custom objects, and many community-specific objects are workflow enabled. Some site-specific objects, however, aren’t.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note As a best practice, create sample journeys to make sure that the objects you want to use can trigger a journey and the data is accessible.

#### See Also

- [Experience Cloud Objects for Creating Member Journeys](https://help.salesforce.com/s/articleView?id=experience.networks_jb_objects_ref.htm&release=264.0.0&type=5 "Most, but not all, Experience Cloud objects can be used for creating journeys. This list includes the available objects along with a description, their eligibility status, API object, and use cases (as appropriate).")
- [Determine If an Object Can Trigger Journeys](https://help.salesforce.com/s/articleView?id=experience.networks_jb_usable_objects.htm&release=264.0.0&type=5 "Before you create an event-based journey, check that the object you want to use works. This test helps you identify available objects.")
- [The Salesforce Data Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_data_event.htm&type=5&language=en_US)
- [Salesforce Experience Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_community.htm&type=5&language=en_US)