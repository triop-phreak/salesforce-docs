---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 387acbe8cd69d136152894fae32e8a9c6c3e316bf75faf15ca82a89d17c7a785
title: Considerations for Scheduling Visits and Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune_vistis_events_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_vistis_events_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 951574af5c9dd3454e54c62f006c027f11db61816c52e9698fe65edbbbe4398f
description: Anticipate scheduling behaviors when you optimize visit plans in Salesforce Maps Advanced.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Considerations for Scheduling Visits and Events

Anticipate scheduling behaviors when you optimize visit plans in Salesforce Maps Advanced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

- The optimization process doesn’t create visits during times blocked by Salesforce calendar events. The process can, however, schedule over any other types of occupied time blocks on Salesforce calendars. You can schedule over events by defining which events to exclude in Routes and Schedule Settings.
- Route optimizations include scheduled events, visits, and other meetings as anchored appointments for locations that meet the visit plan criteria. Anchored appointments count toward targets for visit planning.
- To include visits and events in routing calculations, confirm that the related records match visit plan filters and assignment criteria. And confirm that the visits match the visit plan criteria.
- If you manually change start times for optimized visits, it’s possible to lose those changes during future optimization processes.
- If your drivers require routes optimized for vehicles that can't travel on the same roads as cars, [create a drive profile](https://help.salesforce.com/s/articleView?id=000389632&type=1&language=en_US) that accounts for vehicle size and other characteristics. While the optimization process for visit plans and schedules doesn’t factor in drive profiles, your drivers can create routes with those profiles in Salesforce Maps.

#### See Also

- [Accommodate Prescheduled Visits](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_events.htm&release=264.0.0&type=5 "If reps have appointments on their calendars that Salesforce Maps Advanced didn’t generate, you can include them when you generate routes. Including prescheduled visits in the visit plan ensures that they count towards reps’ visit targets.")