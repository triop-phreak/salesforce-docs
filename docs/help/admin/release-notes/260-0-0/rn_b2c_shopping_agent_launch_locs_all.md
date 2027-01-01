---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad03f6677bcb3c72c70a0dfa6008435b897def5d38cb46c57f0f3d2f850b93ad
title: Launch the Shopping Agent from More Places in Your PWA Kit Storefront
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_b2c_shopping_agent_launch_locs_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopping_agent_launch_locs_all.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9c7118fcbca01ece270652c5b7c8b22c012ec589edf6dd2a49fd1489a9f6e93
description: Give your customers more ways to chat with the Shopping Agent for B2C Commerce by providing various launch locations. Provide agent access from the site header, within a shopper’s search suggestions, or as a floating icon at the bottom of each storefront page.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Launch the Shopping Agent from More Places in Your PWA Kit Storefront

Give your customers more ways to chat with the Shopping Agent for B2C Commerce by providing various launch locations. Provide agent access from the site header, within a shopper’s search suggestions, or as a floating icon at the bottom of each storefront page.

**Where:** This change applies to PWA Kit storefronts for B2C Commerce.

**When:** This change is available mid-March 2026.

**Who:** This change is available to customers with a B2C Commerce Cloud license and the Agentforce add-on.

**How:** From the PWA Kit repository, deploy the latest release. Add one or more of these variables to your MRT project: enableAgentFromHeader, enableAgentFromSearchSuggestions, or enableAgentFromFloatingButton. The result is agent access from the site header (1), the search suggestions (2), or a persistent chat icon (3) at the bottom of each page.

![Places to launch the Shopping Agent on your PWA Kit storefront](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/rn_260_comm_shopping_agent_launch_locations.png)

#### See Also

- [_Salesforce Help_: Select Where to Launch the Shopping Agent for PWA Kit Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_launch_locations_pwa.htm&language=en_US)