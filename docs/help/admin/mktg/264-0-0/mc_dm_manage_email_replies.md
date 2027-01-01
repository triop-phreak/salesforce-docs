---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f704050b5f9ec4977249168e9118b11f769e7914fb6f3fe12467acb669243597
title: Manage Replies to Distributed Marketing Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_manage_email_replies.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_manage_email_replies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de4431785e506af483e8c51f10a1010d0e601b8148ae1e377170bf36af95a882
description: Most messages sent through Distributed Marketing don’t warrant a reply from the recipient or have specific calls to action embedded in the message. But sometimes recipients reply to messages sent through Distributed Marketing. Review the following information to understand how Distributed Marketing works with reply mail management and Sender Authentication Packages (SAP).
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Manage Replies to Distributed Marketing Emails

Most messages sent through Distributed Marketing don’t warrant a reply from the recipient or have specific calls to action embedded in the message. But sometimes recipients reply to messages sent through Distributed Marketing. Review the following information to understand how Distributed Marketing works with reply mail management and Sender Authentication Packages (SAP).

Reply Mail Management

Reply Mail Management (RMM) helps reduce noise from automated customer responses like suppressed out-of-office replies. RMM helps streamline repeated responses like processing in-line unsubscribe requests.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip Dynamic Reply-To allows you to dynamically control the Reply Name for sends, but the From email address is still the RMM domain and the configuration applies to the entire business unit. This isn't recommended if you’re using the same Business Unit for both Distributed Marketing and non-Distributed Marketing sends.

Often, these features aren’t as beneficial for Distributed Marketing sends because business users prefer to process these types of responses themselves. Also, business users typically prefer that the From and Reply Names look like they come from them.

Instead of using RMM with Distributed Marketing, consider bypassing RMM for these sends to make a more logical flow for the sender and receiver.

For customers using a Sender Authentication Package (SAP), you must use a Private Domain for your standard corporate domain.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important Domain Verification is now enforced on all accounts. This enforcement means that all domains, including domains used for Distributed Marketing sends, must be verified to send.

Use the suggested Distributed Marketing sender profile configuration and disable RMM for this profile to make emails look like they’re sent from the actual user. For example, user@cumulusfinancial.com.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note This action allows recipients to reply back to the sender directly if necessary, like a traditional email. However, subsequent responses aren't tracked in Salesforce by Distributed Marketing.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example

Cumulus Financial set up an RMM domain: NoReply@e.cumulusfinancial.com. Cumulus wants sends from their financial advisors to come from user@cumulusfinancial.com. This email address isn't the RMM domain.

With RMM enabled, Cumulus can define a dynamic reply to, which would define the Reply To as user@cumulusfinancial.com, but the Send From name would still be from NoReply@e.cumulusfinancial.com.

By disabling RMM and using the suggested Distributed Marketing sender profile, the send from and reply to names would be user@cumulusfinancial.com.