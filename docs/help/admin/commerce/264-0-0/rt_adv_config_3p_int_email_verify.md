---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99261debab904a8dc754e39b626b812099d10e41f50a51534bcebac5ac98e15c
title: Verify Domain or Email Identities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_email_verify.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 738b41f49efc1a5952953e97fa6bdb90397682bff424f98f668cc0252a72fe8d
description: Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.
products:
  - Commerce
release: "264"
---
# Verify Domain or Email Identities

Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.

Verify a domain, email address, or both in Point of Sale CMS to start your verification process.

1. Go to **Integrations** | **Email Integration**.
2. Tap **\+ Add New Identity**.
3. In the window, select the Identity Type and enter the Identity Details.![The screen shows options for identity type and details for the email integration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_email_verify.png)
4. Tap **Create**. Creating the identity starts the verification process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note You can't edit identities after creation. If you make a mistake, then delete the identity and create it again.

#### See Also

- [_Salesforce Help:_ Set Up Your System for Email Communications](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email.htm&release=264.0.0&type=5 "To send emails using Point of Sale, you must verify that you’re authorized to use an email address, domain, or both for each region where your stores operate. Point of Sale uses Amazon Simple Email Service (SES) to verify your email address and domain identities. You can manage identities in the CMS, view verification statuses, and take action as needed. Verify a domain if you send email from multiple email addresses or verify just one email address to send communications.")
- [_Salesforce Help:_ Check Identity Verification Status](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify_status.htm&release=264.0.0&type=5 "Quickly view your identity verification status within Point of Sale CMS. Find domain verification details, including TXT and CNAME records, directly in the Email Integration settings. Copy these values and publish them to your domain's DNS provider within 72 hours to verify your domain and ensure seamless email integration. Email verifications do not require further action.")