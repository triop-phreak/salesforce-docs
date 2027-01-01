---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bd9ed104ee857b4dd3d663f6be4d168d2d8b3e06afd7666a94c07c6341457f4
title: Common Email Deliverability Hurdles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_considerations_deliverability_hurdles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_considerations_deliverability_hurdles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c28cf10a9d7ae0055c1221ed1eb69451df9cb25291ff8ce3702ed29e3bae1d96
description: Review common obstacles to delivering your email to your recipient’s inbox. Understand what you can do to help your users receive all the email you send from Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Common Email Deliverability Hurdles

Review common obstacles to delivering your email to your recipient’s inbox. Understand what you can do to help your users receive all the email you send from Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Spam

Email spam, also known as junk email, is unsolicited messages sent in bulk by email. Most Internet Service Providers (ISPs) filter out spam from their users’ inboxes. More than 300 companies offer spam filtering services, although their filter logic varies. The most common spam filters are based on keywords or email content. Others use email volume, customer complaints, or blocklists in their filtering logic.

## Blocklists

Several high priority blocklists use a spamtrap or “honeypot” email address to identify spammers. The owner reserves these addresses and doesn’t use them to receive email. Any email sent to these reserved addresses is identified as spam. The blocklist owners plant these email addresses in various lists that can be purchased for sending mass unsolicited email. That’s why it’s important to never use purchased email lists. Only send email when you have obtained consent from the recipient to do so.

Salesforce monitors the IPs we use to send mail to make sure that they aren’t on the high priority blocklists. On the rare occasion that one of our IPs ends up on a major blocklist, we work as quickly as possible to identify the cause. We then work with the blocklist owner to clear the entry and with the customer that caused the issue. Usually, the cause of the issue is an accident or misunderstanding rather than a malicious action. Sometimes, we must remove an organization's ability to send mail while we work with them to clean up the issues that led to the blocklisting.

## Feedback Loops

Some email services provide the user with the option to flag email as spam. This action registers a complaint that some mailbox providers collect so they can provide visibility back to the senders. The sender can then remove the recipient from the specific campaign or database.

Salesforce collects this feedback loop data but doesn’t currently make it available to our customers.

## Allowlists

Salesforce sends email from a growing list of IP addresses. If your organization blocks any of these IP addresses, it can prevent users from receiving all emails sent from Salesforce.

We recommend that you avoid IP allowlists whenever possible and instead rely more on standard email security protocols (such as SPF, DKIM, and DMARC) to determine acceptance of email. For customers using Email Relay, we recommend that you use the standard email security mechanisms instead of restricting your relay to the Salesforce IPs.

If you must use an allowlist, then we recommend that you include all the Salesforce addresses used to send email. And don’t forget to regularly update your allowlist with changes published in the latest “Salesforce IP Addresses and Domains to Allow” knowledge article.

#### See Also

- [Email Security Mechanisms](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_security_mechanisms.htm&type=5&language=en_US)
- [Knowledge Base Article: Salesforce IP Addresses and Domains to Allow](https://help.salesforce.com/articleView?id=000321501&type=1&language=en_US)
- [Salesforce Agreement and Terms: Acceptable Use and External-Facing Services Policy](https://c1.sfdcstatic.com/content/dam/web/en_us/www/documents/legal/Agreements/policies/ExternalFacing_Services_Policy.pdf)