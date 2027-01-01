---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40d4b38022bafffee7943e28f74d07a37d87785db4a8e8b1619c5dda364c212d
title: Check Your Domain’s Verification Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_productivity_email_domain_check_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_check_status.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90683db20233abef48435ad4d97b55720ba608ee19a9c2b4b5ecddb9bb9bd097
description: To avoid email delivery failures for emails sent from Salesforce, check your domain’s verification status. Salesforce now sends emails only from verified domains.
products:
  - Cross Cloud
release: "262"
---
# Check Your Domain’s Verification Status

To avoid email delivery failures for emails sent from Salesforce, check your domain’s verification status. Salesforce now sends emails only from verified domains.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com.

**How:** From Setup, in the Quick Find box, enter Deliverability, and then select **Deliverability**. In the Domain Verification section, for Domain Name, enter your email-sending domain, such as example.com or sub-domain.example.com, and then click **Check Verification**.

![Check Domain Verification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/domain_verification_check_verified.png)

#### See Also

- [_Salesforce Help:_ Check the Verification Status of Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_check.htm&type=5&language=en_US)
- [Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_verify.htm&release=262.0.0&type=5 "To avoid disruption in email sent from Salesforce, verify the domains that you own with a DomainKeys Identified Mail (DKIM) key or an authorized email domain. As part of our ongoing efforts to strengthen the security of our email services, email domain verification is now mandatory. Salesforce no longer delivers emails from unverified domains, even if the email address is verified.")