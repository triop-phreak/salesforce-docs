---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 791a30fe21a08c32f0fd6d30d65ef3058af4df741a7113d7cb18ea287c1f1da0
title: Choose a Contact Entry Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_choose_a_contact_entry_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_choose_a_contact_entry_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e28a3352c79e333db9af047a5b4f243e0bd9cf28a48502b79cb1a690261d1f7
description: Journey Builder observes Contact Entry mode at the journey level, and it persists for each version of a journey in Marketing Cloud Engagement. Contact entry mode dictates when a contact is eligible to enter a journey. Journey Builder offers three entry options to define when contacts can enter a journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Choose a Contact Entry Mode

Journey Builder observes Contact Entry mode at the journey level, and it persists for each version of a journey in Marketing Cloud Engagement. Contact entry mode dictates when a contact is eligible to enter a journey. Journey Builder offers three entry options to define when contacts can enter a journey.

- No re-entry: Contact enters journey one time. Even if the contact completes a journey, the contact isn’t entered again.
- Re-entry at any time: Contact can enter the journey multiple times, even if they’re already in the journey. There’s no maximum number of instances of the contact in a journey.
- Re-entry only after exiting: Contact can enter the journey only if they’re not currently in the journey. There’s a maximum of one instance of the contact in a journey.

1. Create a journey.
2. Click ![the Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_settings_icon_w_arrow.png).
3. Select **No re-entry**, **Re-entry at any time**, or **Re-entry only after exiting**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Journey Builder verifies that a contact is unique by checking its contact key.
4. Click **Done**.