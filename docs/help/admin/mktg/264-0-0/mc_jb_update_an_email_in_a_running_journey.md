---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28760e0abc23dd8343b0cd77e1a2ba239f6090c2d22f4e3d25cf1edfe2a767cc
title: Update an Email Activity in a Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_an_email_in_a_running_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_an_email_in_a_running_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702cc867cd4bc05b78af972ccfad8ff35e4c026289ddf3b483686c880007af85
description: Edit an email in a running journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update an Email Activity in a Journey

Edit an email in a running journey.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note To update AMPscript in an email that is part of a running journey, pause and republish its associated triggered send.

1. Open the journey canvas.
2. Click the email activity.
3. Select **Activity Summary** from the Email Analytics dropdown menu.
4. Select **Edit Message** from the Preview & Test dropdown menu.
    
    You can click **Edit** in the corresponding sections to change message configuration, delivery options, or advanced options.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)
    
    Important When you edit the subject line, you must save the draft again to apply the change to this send.
5. Make your changes, and click **Save and Exit** from the Save dropdown menu.
    
    If you edit the message configuration, delivery options, or advanced options, click **Summary** when you’re done.
6. Click **Done**.

Updating an email revalidates the changes and reactivates any related triggered sends.

#### See Also

- [Journey Versions](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_versions.htm&release=264.0.0&type=5 "Manage multiple versions of customer journeys in Journey Builder. Configure a new journey version to change journey activities without affecting contacts in the current journey version.")
- [Things to Know About Journey Builder Triggered Send](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_triggered_send_properties.htm&release=264.0.0&type=5 "When you create a Journey Builder email, a triggered send is created automatically. Activating the journey creates the triggered send definition that the journey’s email activity uses.")