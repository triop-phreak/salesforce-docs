---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f3ade96cefbea311e5b65b5e97dc5e307339fd8e756dece4757f79757c21632
title: Security and Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_sharing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3292f7f25fcece1e6763683da2381f3cd419f54c98cd4d9368064cc48142e172
description: Now that Salesforce requires domain-level and user-level verification to send email from a site, enable people who use public email services to send messages from the site.
products:
  - Cross Cloud
release: "262"
---
# Security and Sharing

Now that Salesforce requires domain-level and user-level verification to send email from a site, enable people who use public email services to send messages from the site.

- **[Enable All Site Users to Send Email](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_email_substitution.htm&release=262.0.0&type=5)**  
    Salesforce now requires both domain-level and user-level verification to send email. Enable users whose email domains you can't verify to send email from your sites. For example, enable people who use public email services such as yahoo.com or icloud.com to send messages from a site.
- **[Send Sensitive Emails Securely with a Secondary Sender Email Address](https://help.salesforce.com/s/articleView?id=release-notes.rn_experience_secondary_sender.htm&release=262.0.0&type=5)**  
    Guard against relay interception by sending sensitive emails from your Aura or LWR site directly from Salesforce Mail Transfer Agent (MTA) instead of your corporate email relay. To ensure that emails that contain sensitive data, like the Forgot Password email, follow a more secure path, set up a verified secondary sender address. Use secondary sender to meet strict security requirements and align with DMARC standards without modifying your primary domain’s DKIM settings.
- **[Pinpoint Fields with Sensitive Data to Hide from Guest Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_hide_fields_guest_users.htm&release=262.0.0&type=5)**  
    A new warning icon next to field names in the Guest User Sharing Rule Access Report identifies fields that potentially expose personal information. For example, on the account object, the icon flags fields with revenue data or address and contact information. You can review these fields case by case to decide whether to change their sharing rules to hide the fields—and their data—from unauthenticated users.