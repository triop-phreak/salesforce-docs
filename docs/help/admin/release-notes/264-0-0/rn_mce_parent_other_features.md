---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0c7cc157072833e06540a263c5b310d0bc5b7ba9a84e20ec1f0b3a0574e9d50
title: Other Changes in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mce_parent_other_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_other_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a411a61cbed11da29f2d8611f641bf63e9411ad3a5492a16a32ebe6285d112f4
description: Learn about other changes we made in Winter ’27.
products:
  - Cross Cloud
release: "264"
---
# Other Changes in Marketing Cloud Engagement

Learn about other changes we made in Winter ’27.

## Support Is Being Retired for Some Security Ciphers

Salesforce is committed to protecting your data. We regularly review and improve our security practices to align with industry standards. Beginning with the Summer ’26 release, we retired support for some TLS cipher suites. When you interact with Marketing Cloud Engagement using a browser or by making API calls, make sure that you use a modern TLS implementation and cipher suite.

For the best security, use TLS 1.3. When using TLS 1.2, ensure the use of cipher-suites with AES-GCM ciphers and SHA 256 or SHA 384 hash functions. The TLS version that you use determines which cipher suites you can use. To learn more about the TLS versions that your accounts support, contact your Account Executive.

See Also | _Knowledge Article_: [Salesforce Services and Marketing Cloud Supported TLS Cipher Suites](https://help.salesforce.com/s/articleView?id=000380977&type=1&language=en_US)

- **[Provision and Secure Proxied Custom Domains for Your Sender Authentication Package](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_provision_secure_proxied_custom_domains_sender.htm&release=264.0.0&type=5)**  
    Set up and protect custom domains for your Sender Authentication Package (SAP) that go through a proxy rather than routing directly to Marketing Cloud Engagement. When you configure a proxy for domains hosted by Marketing Cloud Engagement, end-to-end connectivity and security are verified automatically so you can manage domains without manual checks.
- **[Prevent Import API Jobs from Importing Stale Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_import_maxfileagehours.htm&release=264.0.0&type=5)**  
    Use the `maxFileAgeHours` parameter in the Data Import API operation to prevent files from being imported if they weren’t created or modified within a specified period. When a developer includes this parameter in a request, Marketing Cloud Engagement checks the modified date of the file. If the difference between the modified date and current system time exceeds the maximum number of hours, the import doesn’t run. The system normalizes timestamps so that different time zones don’t impact the file age calculation.
- **[Prepare for the Retirement of Emotional Tone Insights](https://help.salesforce.com/s/articleView?id=release-notes.rn_marketing_emotional_tone_widget.htm&release=264.0.0&type=5)**  
    The Emotional Tone Insights widget on the Einstein Copy Insights dashboard retires in late September/early October 2026. This widget offers limited insight value, so it's retiring to keep the dashboard focused on more impactful data. There's no replacement widget for Emotional Tone Insights, and you don't need to take any action.