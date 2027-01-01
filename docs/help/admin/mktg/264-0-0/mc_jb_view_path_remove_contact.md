---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fef4f786ebcf859732c4b8516044a09e9f066ddc7eb5d79b04c5ab4709133bde
title: View a Contact Path in a Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_view_path_remove_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_view_path_remove_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5f8623c9ad908ab0c72f57dd0506c63715eb7b0ccaeb45e193ec76d65108c7a
description: Use this feature to locate a contact in a running or stopped journey and view the path they took within the last 30 days. From here, you can determine where a contact is in a journey and if they exited a journey early or finished a journey. You can also remove the contact from any point in the journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# View a Contact Path in a Journey

Use this feature to locate a contact in a running or stopped journey and view the path they took within the last 30 days. From here, you can determine where a contact is in a journey and if they exited a journey early or finished a journey. You can also remove the contact from any point in the journey.

Use Contact Builder to find the contact’s Contact Key value.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)

Tip To remove the contact from a journey, click **Remove from journey**. To allow the user to remove a contact add the Activate/Stop/Pause/Resume/Send/Schedule permission to the user’s Journey Builder Role.

From the Journey canvas:

1. Locate the running or stopped journey, and click it.
2. Click ![journey health button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_health_icon.jpg)
3. Enter the contact’s Contact Key value in the search box, and click ![search button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/search_icon.jpg).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note This field doesn’t accept special characters.
4. If the contact entered the journey multiple times within the last 30 days, click to select the instance to view.
    
    The contact’s path, last known location, and status in the journey is highlighted on the journey canvas.

#### See Also

- [Journey Health](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_health.htm&release=264.0.0&type=5 "The Health panel in Journey Builder shows goal and journey population data for a running or stopped multi-step journey. The statistics in the Health panel are shown for the version of the journey you are in currently.")