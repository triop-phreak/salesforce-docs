---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb996bca7411602c453656187c68d33a0564e019b92024f5bbb980c560cf605e
title: Create a Transactional Send Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_transactional_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_transactional_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22f7a98a747aa711d550892ec80e74d3eda1d7e0a8b396b450ffd056e1cbe83b
description: Use the Transactional Send feature in Journey Builder to create messages triggered by the Transactional Send API
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Transactional Send Journey

Use the Transactional Send feature in Journey Builder to create messages triggered by the Transactional Send API

1. In Journey Builder, click **Create New Journey**.
2. Navigate to Transactional Send Journey, and click **Email**.
3. Enter a journey name. The name can’t be changed after the journey is activated.
    
    If you don’t enter a name, the system generates one.
4. Click the **Transactional API Event** on the canvas.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)
    
    Important To send messages, use the messaging/v1/{channel}/messages API
5. Enter an Event Definition Key.
6. Click **Select a Data Extension.**
7. Select the data extension to use.
8. Click **Done**.
9. Click the message activity on the canvas.
10. Click **Select Message** or **New Message**.
    
    Follow the steps to [create an email in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_the_send_email_activity.htm&language=en_US).
11. Click **Delivery Options**.
12. Choose the subscribers to include and click **Select**.
13. Select to track clicks, if desired.
14. Click **Advanced Options** and add carbon copy and blind copy addresses, if desired.
15. Click **Summary**.
16. Click **Done**.
17. Click **Save**.
18. Click **Activate**.
19. Review the validation results and, if necessary, correct errors.