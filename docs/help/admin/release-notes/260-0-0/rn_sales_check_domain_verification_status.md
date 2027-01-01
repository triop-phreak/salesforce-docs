---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60e885100ea9610e4eb9a6a24a298f876d6da521f85d3a8f090bae7e4aad9461
title: Check Your Domain’s Verification Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_check_domain_verification_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_check_domain_verification_status.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a596613ef35288ccf875de5597866e5cbf104635181526313e58786de073a66d
description: To avoid email delivery failures for emails sent from Salesforce, check your domain’s verification status. Salesforce now sends emails only from verified domains.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Check Your Domain’s Verification Status

To avoid email delivery failures for emails sent from Salesforce, check your domain’s verification status. Salesforce now sends emails only from verified domains.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com.

**How:** From Setup, in the Quick Find box, enter `Deliverability`, and then select **Deliverability**. In the Domain Verification section, for Domain Name, enter your email-sending domain, such as `example.com` or `sub-domain.example.com`, and then click **Check Verification**.

![Check Domain Verification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/domain_verification_check_verified.png)

The Check Verification option is available shortly after your org gets Spring ‘26, patch 11. See [Mandatory Email Domain Verification Schedule](https://help.salesforce.com/s/articleView?id=005316660&type=1&language=en_US).

#### See Also

- [_Salesforce Help:_ Check the Verification Status of Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_check.htm&type=5&language=en_US)
- [Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_verify_email_domain.htm&release=260&type=5 "To avoid disruption in email sent from Salesforce, verify the domains that you own with a DomainKeys Identified Mail (DKIM) key or an authorized email domain. As part of our ongoing efforts to strengthen the security of our email services, email domain verification is now mandatory. Salesforce no longer delivers emails from unverified domains, even if the email addresses are verified.")