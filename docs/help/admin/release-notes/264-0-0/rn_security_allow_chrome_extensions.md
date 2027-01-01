---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0ee5e04212698e73539430a6716ba24414ff23313352d2592425f108edce2e1
title: Allow Chrome Extensions as Trusted URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_allow_chrome_extensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_allow_chrome_extensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbeed36e12a6657a4965ce7ee0c848fc1e753d5d2383cc7a4c2a00a16db57826
description: You can now add Chrome extension URIs as trusted URLs to control which extensions can interact with your Experience Cloud site.
products:
  - Cross Cloud
release: "264"
---
# Allow Chrome Extensions as Trusted URLs

You can now add Chrome extension URIs as trusted URLs to control which extensions can interact with your Experience Cloud site.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How:** To add a Chrome extension, go to the Trusted URLs page in Setup. Click **New Trusted URL**. Enter the 32-character Chrome extension ID using only lowercase letters a—p. For example, `chrome-extension://abcdefghijklmnopabcdefghijklmnop`. Wildcards aren't supported.