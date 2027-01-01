---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1829930b6e5223961d2e9696fb36c000fd40a3c5b3aef17c1cb2adb9ca7c8392
title: Marketing Cloud Web Site Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_sdk_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_sdk_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9ef300c0e973a4f10a933168859870867a19c6e591bead6493a7e1c999e5a15
description: Integrate Marketing Cloud Personalization with your organization's web site. During implementation, your development team works with Salesforce to create your organization’s site map and plan your web integration.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Marketing Cloud Web Site Personalization

Integrate Marketing Cloud Personalization with your organization's web site. During implementation, your development team works with Salesforce to create your organization’s site map and plan your web integration.

The Marketing Cloud Personalization module of the Salesforce Interactions SDK uses a JavaScript beacon to manage the flow of data between the Personalization platform and the SDK libraries used in the client integration.

- The Salesforce Interactions SDK is an extensible data capture and collection framework. Use it to track website visitors’ profile data and different user interactions on your website and send that information to Salesforce. The SDK consists of a base SDK and includes product-specific modules, one of which is the Marketing Cloud Personalization module.
- The JavaScript beacon monitors and tracks the online behavior of your web users. When a user accesses your website, the JavaScript beacon places a first-party cookie on the user's browser, which sends data for that user back to Personalization. This data includes pages visited, links clicked, time on the site, the number of visits, geolocation, and the referral source, as well as other custom data you want to collect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note For web users who use ad blockers, an ad blocker set to highly restrictive settings can block personalized experiences.

To integrate Personalization into your organization’s web site, see [Marketing Cloud Personalization Web Integration](https://developer.salesforce.com/docs/marketing/personalization/guide/web-integration.html).