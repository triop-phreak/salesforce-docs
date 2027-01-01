---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916d31668f11797a02edcec8899d4138feb624ac286de42e54efbcbfe42d7bb3
title: Other Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mce_parent_other_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_other_features.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b0afafe3c30dc7d0b4cfdad083541167c0e1148b0f5a08980683ffe66cf82fe
description: Learn about other changes that we made in Summer ’26.
products:
  - Cross Cloud
release: "262"
---
# Other Features

Learn about other changes that we made in Summer ’26.

**Where:** This change applies to all Marketing Cloud Engagement editions.

## Contact Builder Import Size Updated

To improve performance, we updated the Contact Builder File Import Wizard to support a maximum size of 6 MB when uploading via browser.

See Also | _Salesforce Help_: [Create an Import Definition in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_import_definition.htm&type=5&language=en_US)

## Einstein Features No Longer Available in Some Markets

Marketing Cloud Einstein features reach end-of-life for customers in the Australia, Japan, and Canada Hyperforce regions. This change helps prioritize innovation within Marketing Cloud Advanced and Growth editions. To maintain continuity, you can choose to process data in the United States or European Union. Or you can move to Marketing Cloud Next to keep data in-region.

**When:** These features were retired on March 16, 2026.

**How:** To continue using all Einstein features with data processing in the United States or European Union, you can opt in to reactivate them after they’re disabled. Alternatively, contact your account executive to move to the Marketing Cloud Engagement + SKU or Marketing Cloud Next Advanced edition to maintain data-resident Einstein engagement scoring and frequency.

## Support is Being Retired for Some Security Ciphers

Salesforce is committed to protecting your data. We regularly review and improve our security practices to align with industry standards. Beginning with the Summer ’26 release, we will begin to retire support for some TLS cipher suites. When you interact with Marketing Cloud Engagement using a browser or by making API calls, make sure that you use a modern TLS implementation and cipher suite.

For the best security, use TLS 1.2 or later and implement a cipher suite that uses the SHA-256 or SHA-384 hash functions. The TLS version that you use determines which cipher suites you can use. To learn more about the TLS versions that your accounts support, contact your Account Executive.

See Also | _Knowledge Article_: [Salesforce Services and Marketing Cloud Supported TLS Cipher Suites](https://help.salesforce.com/s/articleView?id=000380977&type=1&language=en_US)

## View Why Emails Aren't Sent with Enhanced Tracking Details

See why emails aren't sent, right in the Summary widget. Counts for duplicates, suppression list matches, and missing addresses help you spot and fix data issues, and improve campaign performance.

This change applies to Marketing Cloud Engagement Pro+, Corporate+, and Enterprise+ editions.