---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f023b56faf03af848eabd01954f737970532341a91e73138ccb87cd3fc3271c
title: Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_email_best_practices_technical.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_best_practices_technical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60ad3eecfe97eb04df412bb8c3696d369c779923e6ae956a72080cd7d333f8fb
description: Email authentication is like showing your ID to prove that you are who you say you are. Mailbox providers (MBPs) and spam filters check for authentication to verify that your emails come from a legitimate source. Authenticate your emails with DomainKeys Identified Mail (DKIM) and Sender Policy Framework (SPF). Most MBPs, including Gmail and Microsoft, use these methods along with DMARC (Domain Message Authentication Reporting and Conformance), when they evaluate incoming messages.
products:
  - Marketing
release: "264"
---
# Authentication

Email authentication is like showing your ID to prove that you are who you say you are. Mailbox providers (MBPs) and spam filters check for authentication to verify that your emails come from a legitimate source. Authenticate your emails with DomainKeys Identified Mail (DKIM) and Sender Policy Framework (SPF). Most MBPs, including Gmail and Microsoft, use these methods along with DMARC (Domain Message Authentication Reporting and Conformance), when they evaluate incoming messages.

## SPF

Sender Policy Framework (SPF) prevents phishing and unauthorized domain use by identifying authorized senders for your business. When configuring an SPF policy, an IT or web admin adds a Domain Name Service (DNS) TXT record to the envelope domain. That record specifies the IP addresses that can send email on your behalf.

During email delivery, receiving mail servers query this record to verify the sending server's authorization. The DMARC standard introduces an additional requirement for SPF evaluation called identifier alignment. When you pass DMARC, your SPF policy authorizes the sending IP and matches the domain used in the From address.

## DKIM

A DKIM (DomainKeys Identified Mail) signature acts like a seal that protects the content of your email from changes during transit. Receiving mail servers check the signature, and pass messages through when the signature matches a public key.

Work with your domain registrar to add the Salesforce-generated public key to your DNS record. Then store the private key with Salesforce so that we can sign outgoing messages.

## DMARC

DMARC (Domain Message Authentication Reporting and Conformance) picks up where DKIM leaves off. It tells receiving servers how to handle emails that have failed authorization checks.

An admin can configure DMARC policies with your domain registrar.

If you’re new to DMARC, start in monitoring mode. The system delivers unauthenticated emails and logs a report, allowing you to investigate DKIM or SPF failures without impacting customer engagement. After everything works properly, select the strictest policy to protect your brand and business.

## Further Reading

To find detailed information and instructions about authentication for each marketing app, review this table.

- Marketing Cloud Next: [Authenticate a Domain for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_domain.htm&type=5&language=en_US)
- Marketing Cloud Account Engagement: [Add and Verify a Domain for Email Sending](https://help.salesforce.com/s/articleView?id=mktg.mcae_email_add_domain.htm&type=5&language=en_US)
- [Knowledge: DMARC Support in Account Engagement](https://help.salesforce.com/s/articleView?id=000395298&type=1&language=en_US)
- [Knowledge: DNS configuration tips and tricks for Account Engagement](https://help.salesforce.com/s/articleView?id=000381907&type=1&language=en_US)
- Marketing Cloud Engagement: [Add and Verify a Domain for Email Sending](https://help.salesforce.com/s/articleView?id=mktg.mcae_email_add_domain.htm&type=5&language=en_US), [Reply Mail Management](https://help.salesforce.com/s/articleView?id=mktg.mc_es_reply_mail_management.htm&type=5&language=en_US)