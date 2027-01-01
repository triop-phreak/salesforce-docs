---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ae23579041efe68c3b61e11d24f1e0b4279860bb682c4a80cc5cc6a3849dcf8
title: List-Unsubscribe Header Unsubscribe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_one_click_header_unsubscribe.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_one_click_header_unsubscribe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07844ce2c63ff55110d39c4e5bf540fd18791f5eb18966c3d4506df94fafca61
description: A List-Unsubscribe header is included with all commercial sends and supports the one-click unsubscribe method. An email client uses the header and DKIM signature included with authenticated domains to display a uniform unsubscribe link in its interface. The header helps subscribers easily unsubscribe from unwanted emails. Inbox service providers choose if, where, and how the unsubscribe link appears.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# List-Unsubscribe Header Unsubscribe

A List-Unsubscribe header is included with all commercial sends and supports the one-click unsubscribe method. An email client uses the header and DKIM signature included with authenticated domains to display a uniform unsubscribe link in its interface. The header helps subscribers easily unsubscribe from unwanted emails. Inbox service providers choose if, where, and how the unsubscribe link appears.

Email client unsubscribe requests are processed in these ways:

- Mail To: The Mail To method sends an email to the mail-to address included in the List-Unsubscribe header. Marketing Cloud Engagement receives these emails and unsubscribes the subscriber from the associated list in the same way that Reply Mail Management processes unsubscribe requests from links in the body of an email.
- One-Click Post: The one-click method performs the List Unsubscribe action for the subscriber as if the user clicked the Publication List Update button on the Subscription Center page. This action returns the email client’s default confirmation page to the subscriber instead of the Engagement confirmation page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Because Request for Comments (RFC) 8058 regulations for one-click unsubscribe require acceptance of POST requests, our List-Unsubscribe headers can’t be disabled or altered. Directing one-click unsubscribes to landing pages deviates from RFC 8058 regulations and isn’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note If you track unsubscribe events using Data Views or Data Extracts, you can’t differentiate unsubscribes from email clients and unsubscribe requests made by subscribers on the Subscription page.