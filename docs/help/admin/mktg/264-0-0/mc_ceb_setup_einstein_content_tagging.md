---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f51741ccad8004c484509b3b008b2cfd2ee8381bce361ded489de4dd7c8ded83
title: Set Up Einstein Content Tagging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_setup_einstein_content_tagging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_setup_einstein_content_tagging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc67cbf3eba6125675bc14b0f675ee401733a11b52be600b1bb8a1e8bad15c7
description: Configure Einstein Content Tagging in Marketing Cloud Engagement Setup. Some settings can’t be modified after you configure them, but you can change the tagging language and tagging location at any time.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up Einstein Content Tagging

Configure Einstein Content Tagging in Marketing Cloud Engagement Setup. Some settings can’t be modified after you configure them, but you can change the tagging language and tagging location at any time.

You can’t modify the maximum tags per image, tagging prefix, or tagging confidence level when Einstein Content Tagging is active. To modify these settings, turn off Einstein Content Tagging and delete the tags.

1. In Setup, expand Einstein and click **Einstein Content Tagging**.
2. Click **Settings**.
3. Enter the maximum number of tags per image, up to 25.
4. (Optional) Enter an alphanumeric prefix for the tag to help users distinguish between tags that you add and tags added by Einstein Content Tagging.
5. Select the confidence level between 0.5 (lowest) and 1.0 (highest).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip Start by setting the confidence level to 0.75, and then adjust the confidence level based on tagging results.
6. Click **Save**.
7. Select the tagging location.
8. Select the language.
9. Turn on Einstein Content Tagging.