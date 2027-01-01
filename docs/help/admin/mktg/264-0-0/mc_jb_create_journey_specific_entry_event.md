---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60fc15c9286ce90fc2318163a31c1f66b9fa2eee86df146005df8898c772d108
title: Create a Journey-Specific Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_journey_specific_entry_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_journey_specific_entry_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b888725e1280e47a5c34882752f737a536f31bb047e9440b310511a1d72eca0
description: A journey-specific event in Marketing Cloud Engagement Journey Builder is configured within a single journey. Only that journey can use the event.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Journey-Specific Event

A journey-specific event in Marketing Cloud Engagement Journey Builder is configured within a single journey. Only that journey can use the event.

1. Drag **Event** onto the canvas and click it.
2. Choose an entry source from New Entry Sources.
3. Choose a data source whose contacts enter the journey. Journey Builder evaluates the records in this data extension or file when the journey is activated.
    
    If no contact record exists in Marketing Cloud Engagement for a person entering this journey, the journey doesn’t admit that person.
4. Optionally, set a filter against contact or journey data attributes to add criteria for entering the journey.
5. Set a schedule to dictate when Journey Builder fires this event or evaluates new rows in the data extension to find contacts that meet entry criteria. The Repeat setting defaults to None, which means the event runs only on the scheduled date and time. This schedule dictates when Journey Builder checks the event source for new records.
    
    When contacts enter a journey via an API call, use the API Event to connect the API to the Journey Builder canvas.