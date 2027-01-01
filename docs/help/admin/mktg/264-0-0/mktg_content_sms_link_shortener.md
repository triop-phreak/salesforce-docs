---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19610514f869007ffba15e256d05aa591992f68c3a236c42f05c7a3aba6d1b28
title: Considerations for Using Link Shortener in India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_sms_link_shortener.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_sms_link_shortener.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccf6d5bbfad349c39fce0e03ccac5d9e46e12846cce92c4741865fdc5460c1e0
description: Before using Marketing Cloud shortener, keep these considerations in mind.
products:
  - Marketing
release: "264"
---
# Considerations for Using Link Shortener in India

Before using Marketing Cloud shortener, keep these considerations in mind.

- To use a custom domain, get the custom domain and header approved in the Digital Ledger Technology (DLT) portal. Then, purchase the necessary Stock keeping Unit (SKU) from Salesforce. For more information, see [Domain Settings in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_domains_ref.htm&type=5&language=en_US).
- To use a generic domain, ask your account executive to confirm the domain because the domain can vary across different environments. You can also verify the domain in the message preview. After you confirm, get the domain and header approved in the DLT portal. For example, `https://x.sfmsg.co/header/aoRFINCUF`, where x can vary for each environment.
- The links that you want to shorten must be approved by the DLT portal and comply with TRAI regulations.
- The domain and header in the SMS text are case-sensitive and must match the DLT-approved domain and header.
- Before you launch a campaign, review the header and domain in the message preview.