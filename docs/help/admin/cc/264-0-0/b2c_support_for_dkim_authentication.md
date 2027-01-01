---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a6f623afc952cc9ac028e907f1f819c6e9cfa81e59577d38ce6fff4e10c257e
title: Support for DKIM Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_support_for_dkim_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_support_for_dkim_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5e05ae0eea30b0e34dc755b31a14d0791294a4c719ac7651d42c31c636c71a1
description: Salesforce B2C Commerce provides a solution on our first-party Point of Deployment (POD) that customers can use for their email requirements. This service supports DomainKeys Identified Mail (DKIM) and Sender Policy Framework (SPF) authentication. DKIM is an email authentication protocol that adds a cryptographic digital signature to outgoing emails. With DKIM, receivers can verify that the domain owner authorized the email and that it wasn’t altered in transit. DKIM helps reduce spam and phishing emails.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Support for DKIM Authentication

Salesforce B2C Commerce provides a solution on our first-party Point of Deployment (POD) that customers can use for their email requirements. This service supports DomainKeys Identified Mail (DKIM) and Sender Policy Framework (SPF) authentication. DKIM is an email authentication protocol that adds a cryptographic digital signature to outgoing emails. With DKIM, receivers can verify that the domain owner authorized the email and that it wasn’t altered in transit. DKIM helps reduce spam and phishing emails.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## DKIM Authentication Requirements for Google, Yahoo, and Microsoft

These mailbox provider requirements affect email that B2C Commerce sends.

- Google announced that, starting in 2024, it requires both SPF and DKIM for users who send more than 5,000 emails per day. See [Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en).
- Yahoo announced similar plans for Q1 2024. See [More Secure, Less Spam Enforcing Email Standards for a Better Experience](https://blog.postmaster.yahooinc.com/post/730172167494483968/more-secure-less-spam).
- Microsoft announced authentication requirements with DKIM, DMARC, and SPF for bulk senders. See [Strengthening Email Ecosystem: Outlook’s New Requirements for High‐Volume Senders](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730).

To comply with the bulk-sender authentication requirements, complete these high-level steps.

- Generate a private-public key pair for DKIM. See [Generate a Private-Public Key Pair](https://help.salesforce.com/s/articleView?id=cc.b2c_generate_private_key.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) authentication requires you to specify a private key in B2C Commerce. Generate a private key in a terminal by using these commands.").
- Update your DNS records to reflect the new public key. See [Configure DKIM for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_deploy_dkim.htm&release=264.0.0&type=5 "Major email providers, including Google, Microsoft, and Yahoo, now require DomainKeys Identified Mail (DKIM) authentication. DKIM makes sure that your emails reach customer inboxes and aren’t rejected or flagged as spam. Configure DKIM to verify that the emails come from the domain that they claim to be from.").
- Import your private key in Business Manager. See [Configure DKIM for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_deploy_dkim.htm&release=264.0.0&type=5 "Major email providers, including Google, Microsoft, and Yahoo, now require DomainKeys Identified Mail (DKIM) authentication. DKIM makes sure that your emails reach customer inboxes and aren’t rejected or flagged as spam. Configure DKIM to verify that the emails come from the domain that they claim to be from.").
    - The key applies to all your outgoing emails and satisfies Google, Yahoo, and Microsoft requirements.
    - You specify your key one time per instance.
- Test your changes in your development or staging instance before introducing them to production.

- **[Generate a Private-Public Key Pair](https://help.salesforce.com/s/articleView?id=cc.b2c_generate_private_key.htm&release=264.0.0&type=5)**  
    DomainKeys Identified Mail (DKIM) authentication requires you to specify a private key in B2C Commerce. Generate a private key in a terminal by using these commands.
- **[Configure DKIM for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_deploy_dkim.htm&release=264.0.0&type=5)**  
    Major email providers, including Google, Microsoft, and Yahoo, now require DomainKeys Identified Mail (DKIM) authentication. DKIM makes sure that your emails reach customer inboxes and aren’t rejected or flagged as spam. Configure DKIM to verify that the emails come from the domain that they claim to be from.