---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d0f39222fa747027a4e8ecf5068ef9905694ae4a080ffed0df190ab4616d93b
title: Customize the Number of Recommendations Shown (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_number_of_recommendations_shown_70756.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_number_of_recommendations_shown_70756.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e3ed85fbc81e94904b09e86f84d3cc5392c1043ec6b119691f1bd008108ec2d
description: When a subscriber's criteria match the criteria set to fetch next best action recommendations, all the products that match the search criteria are fetched. The results are listed according to their relevance, as determined by Einstein Discovery. Based on your requirements, you can specify how many results should be displayed in the Next Best Action section of the agent console.
products:
  - Communications
release: "264"
---
# Customize the Number of Recommendations Shown (Managed Package)

When a subscriber's criteria match the criteria set to fetch next best action recommendations, all the products that match the search criteria are fetched. The results are listed according to their relevance, as determined by Einstein Discovery. Based on your requirements, you can specify how many results should be displayed in the Next Best Action section of the agent console.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To specify the number of recommendations that you want to be shown on the agent console:

1. Log in to the agent console and start an interaction with a subscriber.
2. Click the gear icon labeled **Setup** and then click **Edit Page**.
3. Click the **Next Best Action** component on the page.
    
    The right pane displays properties of the Next Best Action component.
4. In **Maximum Recommendations Displayed**, select the number of recommendations that you want to show on the agent console.
5. Click **Save**.