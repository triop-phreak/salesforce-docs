---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e424269bc2d18fef57c60bbc51f181d0b7e67a8f325cf762bb128e6586e2e3bc
title: What Is EPT?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_ept.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_ept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 898ac1fb8ecdd822626d5910c01216b9cdbc6ea3568b97ec0f8ee9a503567057
description: Experienced Page Time (EPT) is a performance metric Salesforce uses in Lightning to measure page load time. EPT measures how long it takes for a page to load into a state that a user can meaningfully interact with.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What Is EPT?

Experienced Page Time (EPT) is a performance metric Salesforce uses in Lightning to measure page load time. EPT measures how long it takes for a page to load into a state that a user can meaningfully interact with.

A major difference between Salesforce Classic and Lightning Experience is that pages load progressively in Lightning, while pages in Classic are generated on request by the server. Because of the progressive loading from the client, any loaded component in the page can load more components at any time. Measuring when a page finishes loading in Lightning isn’t straightforward. Many factors can influence the EPT value.

Client-side and server-side factors both affect EPT. On the client side, the user’s browser, hardware, network quality, and their org’s complexity all affect EPT. On the server side, Apex and API processing and XMLHttpRequests (XHRs) impact EPT. For instance, component implementation details, errors, caching, and user interactions while the page is loading can all increase EPT.

Other things to consider:

- Lightning UI is rendered client side, making it sensitive to browser performance.
- Lightning UI requires many XHRs to render a page, making it sensitive to network latency.
- Complex pages with many custom fields and components slow page rendering.

The EPT is measured as the time from the page start to when no more activity occurs for at least two frames (~33 ms). The two extra frames help to avoid false positives due to asynchronous calls. These calls include any XHR activity, any storage activity, or any user interaction or client-side work of any kind in the main JavaScript thread.