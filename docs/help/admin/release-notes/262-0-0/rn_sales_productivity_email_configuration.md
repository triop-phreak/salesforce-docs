---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a98a861417bb88e5f30fdaef533e43a0ed45a20bde32b8c8b5e7e308b2622364
title: Email Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_productivity_email_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_configuration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c202a34a8e438be612668a19050a80b528158e788387fd618f56356e10452d54
description: Salesforce now requires email domain verification to send email. Verify your email-sending domains, and enable a substitute email address for users whose domains you can't verify. If you previous worked with Salesforce to disable email change verifications, use a DKIM key or an authorized email domain instead.
products:
  - Cross Cloud
release: "262"
---
# Email Configuration

Salesforce now requires email domain verification to send email. Verify your email-sending domains, and enable a substitute email address for users whose domains you can't verify. If you previous worked with Salesforce to disable email change verifications, use a DKIM key or an authorized email domain instead.

- **[Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_verify.htm&release=262.0.0&type=5)**  
    To avoid disruption in email sent from Salesforce, verify the domains that you own with a DomainKeys Identified Mail (DKIM) key or an authorized email domain. As part of our ongoing efforts to strengthen the security of our email services, email domain verification is now mandatory. Salesforce no longer delivers emails from unverified domains, even if the email address is verified.
- **[Keep Email Flowing for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_substitute_unverified.htm&release=262.0.0&type=5)**  
    Enable users whose email domains you can’t verify—such as users with public email addresses, consultants, and site users—to send email from Salesforce. With your substitute email address, the user’s display name remains unchanged, but the From address uses an organization-wide email address or an email address that ends with .sfcustomeremail.com. This option also applies to system-generated emails and emails sent via shared email accounts with an unverified domain.
- **[Set the From Address for Email Sent for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_auth_sub_owea.htm&release=262.0.0&type=5)**  
    Select an organization-wide email address to use as the From address when Salesforce sends email for users with unverified domains. With this option, outgoing emails use a From address that reflects your company's brand.
- **[Import Authorized Email Domains into a Sandbox](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_auth_domain_copy.htm&release=262.0.0&type=5)**  
    To skip DNS updates each time that you create a sandbox, specify the authorized email domains in production to copy to sandboxes. Then import them all into a sandbox with one click.
- **[Notify Users About Unverified Email Domains](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_notify_users_unverified_domain.htm&release=262.0.0&type=5)**  
    As part of the requirement for email domain verification, Salesforce sends email notifications to users whose email addresses use an unverified domain. Users receive a notification if emails that they recently sent from Salesforce weren’t delivered or if they can’t send email from Salesforce when email domain verification is enforced. To control whether Salesforce sends one of these emails when your org gets Summer ’26, update a Deliverability setting.
- **[Check Your Domain’s Verification Status](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_check_status.htm&release=262.0.0&type=5)**  
    To avoid email delivery failures for emails sent from Salesforce, check your domain’s verification status. Salesforce now sends emails only from verified domains.
- **[Adopt Authorized Email Domains (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_adopt_authorized_email_domains.htm&release=262.0.0&type=5)**  
    If you previously worked with Salesforce Customer Support to disable email change verifications, set up authorized email domains instead. Salesforce is retiring the existing exemption process for disabling this feature, and authorized email domains provide the same benefit. First available in Spring ’26, this update is enforced in Winter ’27.
- **[DKIM Signatures Protect the Reply-To Header](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_dkim_reply_to.htm&release=262.0.0&type=5)**  
    When you sign email sent by Salesforce with a DomainKeys Identified Mail (DKIM) key, the signature configuration now includes the Reply-To header. To protect against conversation hijacking, this change prevents modification of the Reply-To address during delivery. If you use DKIM keys, you get this benefit automatically. Otherwise, set up DKIM keys to sign outgoing email sent by Salesforce.