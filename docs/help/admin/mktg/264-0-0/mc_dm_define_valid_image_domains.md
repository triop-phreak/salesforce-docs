---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 400899558866e3da3cd3ed13b475ab449755d8f1d32e5fb84058c2d6d27a4a62
title: Define Valid Image Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_define_valid_image_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_define_valid_image_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e33d79dc373135e4293b9f70010b198011711a54d782bdbb60d991f535e95ec9
description: Provide up to 10 domains that business users can add images from when providing a custom image via a URL. If a business user enters a URL with an invalid domain, sending features are disabled.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Define Valid Image Domains

Provide up to 10 domains that business users can add images from when providing a custom image via a URL. If a business user enters a URL with an invalid domain, sending features are disabled.

Here are some considerations when defining valid image domains:

- Domains are explicit. For example, https://salesforce.com and https://www.salesforce.com are considered two separate domains.
- Domains must contain https://.
- If you don’t specify any domains, Distributed Marketing accepts any domain.

To provide a valid domain, follow these steps.

1. In Salesforce, from the App Launcher, find and open **Distributed Marketing Administration**.
2. In the Compliance and Approvals section, enter up to 10 domains.
3. Click Apply Changes.