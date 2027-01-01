---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37b0ed08bdccb1da986be6ea28b48bf294830cc1560d29f6f5dcd5691a43034c
title: Test Your Reply Mail Management Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_test_rmm_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_test_rmm_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e0553d94fac350acef80176dd7c26eac7302db4df6855b3c0f1058bf7d79571
description: To confirm that Reply Mail Management is configured correctly in Marketing Cloud Engagement, send a test email to a test list and test replies also.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Test Your Reply Mail Management Configuration

To confirm that Reply Mail Management is configured correctly in Marketing Cloud Engagement, send a test email to a test list and test replies also.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note

Reply Mail Management has a throttle of 10 per hour for replies to the same subscriber and JobID.

Perform all configuration steps before attempting the test send.

1. Create a test list in Email Studio that contains your own email address.
2. Send an email to your test list. You receive the email message in your email client.
3. Open the email message in your email client.
4. Reply to the message by entering one of the words that causes RMM to identify the message for automatic processing.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note For example, if you configured RMM to unsubscribe by manual request, enter Unsubscribe in the subject line of the email.
5. Send the message.
6. In Email Studio, open both your All Subscriber list and a relevant subscriber list to confirm that your email address unsubscribed for your account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note To support unsubscribes per list, use Enterprise Reply Mail Management. Reply Mail Management only unsubscribes subscribers for your entire account.