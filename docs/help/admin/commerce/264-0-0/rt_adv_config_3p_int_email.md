---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16c0b6fccea04580c7fc591b13271b31d255c8e4ba5b1a3cb058997a03e166fb
title: Set Up Your System for Email Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828c2583d08b920e5eb1b29100486493a938a78a2c70707c4aeef08b5330d35e
description: To send emails using Point of Sale, you must verify that you’re authorized to use an email address, domain, or both for each region where your stores operate. Point of Sale uses Amazon Simple Email Service (SES) to verify your email address and domain identities. You can manage identities in the CMS, view verification statuses, and take action as needed. Verify a domain if you send email from multiple email addresses or verify just one email address to send communications.
products:
  - Commerce
release: "264"
---
# Set Up Your System for Email Communications

To send emails using Point of Sale, you must verify that you’re authorized to use an email address, domain, or both for each region where your stores operate. Point of Sale uses Amazon Simple Email Service (SES) to verify your email address and domain identities. You can manage identities in the CMS, view verification statuses, and take action as needed. Verify a domain if you send email from multiple email addresses or verify just one email address to send communications.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This article applies to Hyperforce. If you don't see **Integrations** | **Email Integration** in your CMS, you're on the legacy platform. Follow [Ghost Email](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_ghost_email.htm&release=264.0.0&type=5 "Share collections and cart via email from any email ID of your choice in the Point of Sale (POS) app.") instead.

Before you can send emails, Point of Sale requires that you verify that you’re authorized to use an email address, domain, or both. You're required to complete this verification process for each region where your stores operate.

Point of Sale uses Amazon Simple Email Service (SES), a cloud-based email sending service, to verify your email address and domain identities. You can manage identities in the CMS, view all verification statuses, and take action if needed.

Depending on your store operations, you can verify a domain, an email address, or both. For example, if you use only one email address to send communications, you can verify just one email address, such as `support@yourbrand.com`. To send email from multiple email addresses, verify a domain, such as `yourbrand.com`. However, you can have only one domain identity and one email address for each region.

- **[Verify Domain or Email Identities](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify.htm&release=264.0.0&type=5)**  
    Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.
- **[Check Identity Verification Status](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify_status.htm&release=264.0.0&type=5)**  
    Quickly view your identity verification status within Point of Sale CMS. Find domain verification details, including TXT and CNAME records, directly in the Email Integration settings. Copy these values and publish them to your domain's DNS provider within 72 hours to verify your domain and ensure seamless email integration. Email verifications do not require further action.

#### See Also

- [_Salesforce Help:_ Verify Domain or Email Identities](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify.htm&release=264.0.0&type=5 "Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.")
- [_Salesforce Help:_ Check Identity Verification Status](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify_status.htm&release=264.0.0&type=5 "Quickly view your identity verification status within Point of Sale CMS. Find domain verification details, including TXT and CNAME records, directly in the Email Integration settings. Copy these values and publish them to your domain's DNS provider within 72 hours to verify your domain and ensure seamless email integration. Email verifications do not require further action.")