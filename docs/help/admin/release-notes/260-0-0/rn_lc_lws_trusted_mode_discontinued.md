---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35c25cc430383519843c815ddc44f6d7652af1e6bccc08783d1bce9919a0ac50
title: LWS Trusted Mode Enablement Is Discontinued
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_lc_lws_trusted_mode_discontinued.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lws_trusted_mode_discontinued.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad65e6cda267be3792b54a4e33f5a02edb616e8d5df9cbf84fbec653cc3de5fe
description: In Spring ’26, we’re no longer enabling Lightning Web Security (LWS) Trusted Mode. Salesforce briefly released LWS Trusted Mode in Winter ’26. We re-evaluated LWS Trusted Mode and decided to make it available only as a beta service in the same Winter ’26 release. This feature gives customers great responsibility for the security of scripts allowed to run in their org. We want to make sure that the customers that enable LWS Trusted Mode have a strong security posture both as a company and built into their processes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# LWS Trusted Mode Enablement Is Discontinued

In Spring ’26, we’re no longer enabling Lightning Web Security (LWS) Trusted Mode. Salesforce briefly released LWS Trusted Mode in Winter ’26. We re-evaluated LWS Trusted Mode and decided to make it available only as a beta service in the same Winter ’26 release. This feature gives customers great responsibility for the security of scripts allowed to run in their org. We want to make sure that the customers that enable LWS Trusted Mode have a strong security posture both as a company and built into their processes.

**Where:** This feature applies to Lightning web components (LWC) in Lightning Experience, and LWC components in Aura-based Experience Cloud sites. It doesn’t apply to LWR sites or to Aura components in Lightning Experience or in Aura sites.

**Why:** Salesforce provides a secure by default environment. Although we recognize the functional advantages and third-party compatibility that LWS Trusted Mode offers, we’re limiting its availability. Salesforce can work directly with customers to help make sure that they understand the recommended security checks and balances before use.

#### See Also

- [_Security for Lightning Components_: Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html)