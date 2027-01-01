---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4f7c27885da19252f998dd0dbb7da964e3fff793cfbfcfffb79aa41ee1cd6bc
title: Customize the Labels and Descriptions Shown in the Next Best Action Section on the Agent Console (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_labels_and_descriptions_shown_in_the_next_best_actionsection_on_the_agent_console_70777.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_labels_and_descriptions_shown_in_the_next_best_actionsection_on_the_agent_console_70777.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49a68c71306c9b13ddc7a271dc5ee65013fd02055494ec1f9dccc7a3d88debc1
description: When the Next Best Action section on the agent console shows a recommendation, the text description of the recommended product is pulled from the product catalog. This description is available to agents as they describe the product to the subscriber. You can edit this description to make it more informative for agents.
products:
  - Communications
release: "264"
---
# Customize the Labels and Descriptions Shown in the Next Best Action Section on the Agent Console (Managed Package)

When the Next Best Action section on the agent console shows a recommendation, the text description of the recommended product is pulled from the product catalog. This description is available to agents as they describe the product to the subscriber. You can edit this description to make it more informative for agents.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

You can also customize the text on the accept and decline options in the Next Best Action section.

To customize these labels and descriptions, update the recommendations used by the strategy. A few sample recommendations are created for you by default. To update these recommendations:

1. In the App Launcher, in the search box, enter Recommendations and then click **Recommendations**.
2. On the Recommendations page, go to the recommendation that you want to update and in the Actions menu, click **Edit**.
3. Modify the text in the **Name**, **Description**, **Acceptance Label**, and **Rejection Label** fields as required. The **Offer Code** here must match the product code of the product that you want to recommend, so don't update this field unless you want to select a different product.
4. Click **Save**.

Related Information

- [Einstein Next Best Action Component](https://help.salesforce.com/s/articleView?id=platform.nba_lab_cmp.htm&type=5&language=en_US)