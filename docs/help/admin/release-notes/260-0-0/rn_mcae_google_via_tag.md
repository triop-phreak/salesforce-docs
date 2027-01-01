---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b1cbccea3186a9672d5021c923cbc2b28c193f79e99c8b9619a4655fc9755f4
title: Google Adds “via” Tag to System Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mcae_google_via_tag.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mcae_google_via_tag.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a4d482d1a6631533f8f731329797ea245ec83561603b4e2647402c485214b5e
description: System emails that are sent to Google Group email addresses now include a "via" tag in the From address.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Google Adds “via” Tag to System Emails

System emails that are sent to Google Group email addresses now include a "via" tag in the From address.

The [“via” tag](https://support.google.com/mail/answer/1311182?sjid=687871055410669197-AP#zippy=%2Ci-can-find-via-and-a-website-name-next-to-the-senders-name) is a security feature that’s added to a message sent on behalf of another sender or domain—in this case, a message from info@pardot.com for your domain. This tag helps prevent email spoofing and enhances security so that recipients can identify an email’s true origin.

- **Old Format**—Marketing Cloud Account Engagement <info@pardot.com>
- **New Format**—“‛Marketing Cloud Account Engagement’ via Group-Name” <YourGroup@Yourdomain.com>

**Where:** This change applies to Salesforce Enterprise, Performance, and Unlimited editions with any Marketing Cloud Account Engagement edition.

**When:** This change began on October 11, 2025.

SEE ALSO | _Salesforce Help_: [System Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_system_emails_reference.htm&language=en_US)