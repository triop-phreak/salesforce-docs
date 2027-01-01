---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5828642c82d67ba737ef8bd95f83dc5581c0653b49b7e585d4be726c23c794e
title: Check Identity Verification Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_email_verify_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66b0ffeced805f746329992ad0a80b3f0222ae055eeeb181c139f2ea7d76d53
description: Quickly view your identity verification status within Point of Sale CMS. Find domain verification details, including TXT and CNAME records, directly in the Email Integration settings. Copy these values and publish them to your domain's DNS provider within 72 hours to verify your domain and ensure seamless email integration. Email verifications do not require further action.
products:
  - Commerce
release: "264"
---
# Check Identity Verification Status

Quickly view your identity verification status within Point of Sale CMS. Find domain verification details, including TXT and CNAME records, directly in the Email Integration settings. Copy these values and publish them to your domain's DNS provider within 72 hours to verify your domain and ensure seamless email integration. Email verifications do not require further action.

Check your identity verification status in Point of Sale CMS.

1. Go to **Integrations** | **Email Integration**.
2. Tap **View** under Verification Info.
3. The window displays the verification status. For domain verifications, the window also displays the text (TXT) and canonical name (CNAME) records. Copy the values and publish them to your domain’s Domain Name System (DNS) provider to verify your domain. No further action is needed for email verifications.![A screen showing the status of pending domain verifications.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_email_verify_status.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important For domain verification, you have up to 72 hours to publish the TXT and CNAME values to your DNS provider.

#### See Also

- [_Salesforce Help:_ Verify Domain or Email Identities](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify.htm&release=264.0.0&type=5 "Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.")
- [_Salesforce Help:_ Set Up Your System for Email Communications](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email.htm&release=264.0.0&type=5 "To send emails using Point of Sale, you must verify that you’re authorized to use an email address, domain, or both for each region where your stores operate. Point of Sale uses Amazon Simple Email Service (SES) to verify your email address and domain identities. You can manage identities in the CMS, view verification statuses, and take action as needed. Verify a domain if you send email from multiple email addresses or verify just one email address to send communications.")