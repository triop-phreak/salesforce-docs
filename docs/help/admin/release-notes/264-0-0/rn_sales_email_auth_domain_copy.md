---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd78ef2dfa01cc42f7f8fa14ad72e220b466890cca0eda0d05f9568834abbf13
title: Import Authorized Email Domains into a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_email_auth_domain_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_auth_domain_copy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc09b155df349014a184113eaddc04d410bdf1a2b7b6fc38aaa2d2bf58830dea
description: Simplify sandbox setup by skipping an update to DNS. Specify the authorized email domains in production to copy to sandboxes, then import them all into a sandbox with one click.
products:
  - Cross Cloud
release: "264"
---
# Import Authorized Email Domains into a Sandbox

Simplify sandbox setup by skipping an update to DNS. Specify the authorized email domains in production to copy to sandboxes, then import them all into a sandbox with one click.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com.

**When:** This feature was first released late in Summer ’26.

**Why:** Salesforce generates an org-specific verification code for each authorized email domain. To verify ownership of the domain, you add the code to the domain’s DNS record. When you import authorized email domains from production, you eliminate the extra verification step, so sandbox environments are ready faster.

Although Salesforce recommends DKIM keys for email domain verification, to maintain the security of DKIM key email signatures, you can’t copy a DKIM key to a sandbox. If you use DKIM keys, enable the [Use a substitute email address for unverified domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&type=5&language=en_US) deliverability setting in your sandboxes. Or consider setting up an authorized email domain in production for each domain that you want to copy to sandboxes.

**How:** In production, from Setup, in the Quick Find box, enter Authorized Email Domains, and then select **Authorized Email Domains**. For each verified domain that you want to copy to sandboxes, edit the domain, select **Allow copy to sandbox**, and then save your changes.

![The Allow copy to sandbox setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/email_auth_domain_allow_copy.png)

In any sandbox, on the Authorized Email Domains page in Setup, click **Import from Production**.

![Import from Production button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/email_auth_domain_import_button.png)

#### See Also

- [_Salesforce Help:_ Copy Authorized Email Domains to a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&type=5&language=en_US)