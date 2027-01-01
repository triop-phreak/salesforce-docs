---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c265fbe550922eaac7a4b00b8fb57afa714b3fa9a335c50b088cfcf99541c80a
title: Requesting an SMS Custom Domain for Shortened Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_custom_domain_for_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_custom_domain_for_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01e04fb63ce2c6d497f3bae8d9aa32beacee0b0713952c544a5e836bc281bc9f
description: Instead of using a generic Salesforce domain, enhance your brand recognition by using a custom domain for links shortened with the Marketing Cloud Engagement shortener. Each business unit can have one custom domain. After your custom domain is set up, all links that are in scheduled and in-progress sends use the custom domain.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Requesting an SMS Custom Domain for Shortened Links

Instead of using a generic Salesforce domain, enhance your brand recognition by using a custom domain for links shortened with the Marketing Cloud Engagement shortener. Each business unit can have one custom domain. After your custom domain is set up, all links that are in scheduled and in-progress sends use the custom domain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note To set up a custom domain, contact your account executive or Salesforce Customer Support. Setting up a custom domain usually takes 1–2 weeks. For more information, see [Configure an SMS Custom Domain for Marketing Cloud Engagement Shortener](https://help.salesforce.com/s/articleView?id=001426376&type=1&language=en_US).

Before configuring a custom domain, keep these considerations in mind.

- You can use a single domain across multiple business units (MIDs) within the same Marketing Cloud stack. However, each business unit supports only one SMS custom domain.
- To configure an SMS custom domain, you must have a Private Domain SKU.
- An SMS custom domain requires a dedicated DNS that isn't shared with email or other services.
- The custom domain configuration is different for email authentication and SMS URL branding. Submit a separate support request for each use case.
- If you have an existing private domain, you can use it by purchasing an SKU and delegating the domain to Salesforce.
- To disable an existing domain, contact Salesforce Customer Support. After it's disabled, the links use a generic Salesforce domain.