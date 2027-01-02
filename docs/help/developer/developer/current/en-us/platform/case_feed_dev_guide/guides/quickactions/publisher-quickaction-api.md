---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77025cf2b41554b39b40128f0c6fe0556cc45dd41d9423fb4164c5895124cc5e
title: Work with the Quick Action and Publisher APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/case_feed_dev_guide/guides/quickactions/publisher-quickaction-api.md
canonical_url: https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/publisher-quickaction-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d560d1442bae1854035138aee9f7015a8afd57a8dcc84970c18220faed084eb
products:
  - Salesforce Platform
---

# Work with the Quick Action and Publisher APIs

The Lightning Quick Action JavaScript API and the Salesforce Classic Publisher JavaScript API both let you interact with actions. If you’re building out Aura components in Lightning Experience, use the Quick Action API. This API can interact with all quick actions on a record page. If you’re writing Visualforce pages in Salesforce Classic, use the Publisher API. This API can interact with any quick actions on record pages in Salesforce Classic apps for objects that are feed-enabled.

-   **[Quick Action APIs in Lightning Experience](https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/quickaction-api.md)**  


    A `lightning:quickActionAPI` component allows you to access methods for programmatically controlling quick actions on record pages. This component is supported in Lightning Experience and supports utility pop-out. This component requires API version 43.0 and later.

-   **[Publisher APIs in Salesforce Classic](https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/case-feed-dev-guide-component-interactions.md)**  


    The Salesforce Classic Publisher JavaScript API lets your Visualforce pages and components interact with actions you’ve added to a record page in a Salesforce Classic app for objects that are feed-enabled. The Publisher API works in Salesforce Classic apps with standard navigation and console navigation. For example, you could develop a component that generates customized, pre-written text, adds that text to a new post in the Case Feed portal action, and submits the post to the portal, all with one click.


