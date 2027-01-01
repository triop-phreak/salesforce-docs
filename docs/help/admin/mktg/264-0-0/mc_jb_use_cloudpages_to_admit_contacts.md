---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79999761a5fa91b288f678576529b268e8d96fc8a1ecbed6443e20ff393e54c0
title: Use CloudPages to Admit Contacts into Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_use_cloudpages_to_admit_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_cloudpages_to_admit_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a57dc14b6eecf0c65d4307ff1f08004369102b229391cb618a2fea2ca7333d0d
description: Use a CloudPages Smart Capture form and Journey Builder to admit Marketing Cloud Engagement contacts into a journey using the CloudPages Form Submit Event.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use CloudPages to Admit Contacts into Journey Builder

Use a CloudPages Smart Capture form and Journey Builder to admit Marketing Cloud Engagement contacts into a journey using the CloudPages Form Submit Event.

Create at least one Smart Capture form in CloudPages before you use this entry source.

1. Drag **CloudPages** onto the canvas.
2. Click **CloudPages**.
3. Choose a Smart Capture form and click **Next**.
    
    When a customer submits the Smart Capture form, that customer is automatically added to a data extension and queued to enter this journey.
4. Build the rest of the journey, and click **Activate** to begin admitting contacts who submit the designated Smart Capture form.

#### See Also

- [CloudPages](https://help.salesforce.com/s/articleView?id=mktg.mc_cp_cloudpages.htm&language=en_US)
- [Use a Smart Capture Form as a Journey Builder Entry Event](https://help.salesforce.com/s/articleView?id=mktg.mc_cp_use_a_smart_capture_form_as_a_journey_builder_entry_event.htm&language=en_US)