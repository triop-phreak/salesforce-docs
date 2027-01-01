---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7d407648ad5a9031ac0dad95f998e0727821dedf6ba099027d3339fc1d1276d
title: Test Your Enterprise Reply Mail Management Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_test_your_enterprise_reply_mail_management_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_test_your_enterprise_reply_mail_management_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5875a4db69e22de16d29eb9ea0adbfa189bf571759b4e655c29d525f35a18d58
description: To confirm that Enterprise Reply Mail Management is configured correctly in Marketing Cloud Engagement, send a test email to a test list and test replies also.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Test Your Enterprise Reply Mail Management Configuration

To confirm that Enterprise Reply Mail Management is configured correctly in Marketing Cloud Engagement, send a test email to a test list and test replies also.

Configure every setup step before attempting the test send in Email Studio.

1. Create a test list in that contains your own email address.
2. Send an email to your test list.
3. Open the email message in your email client.
4. Reply to the message by entering one of the words that causes Enterprise Reply Mail Management to identify the message for automatic processing.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note For example, if you configured Enterprise Reply Mail Management to unsubscribe by manual request, enter Unsubscribe in the subject line of the email.
5. Send the message.
6. Open your subscriber list and confirm that your email address unsubscribed.

#### See Also

- [Lists with Enhanced Subscriber Features](https://help.salesforce.com/articleView?id=mktg.mc_es_lists_enhanced_subscriber.htm&language=en_US)