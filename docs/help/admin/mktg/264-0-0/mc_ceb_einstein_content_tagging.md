---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406f9fcabc0851417d0926dfd63ef8c7c64bb9533bae4c9b71c47956b9da4092
title: Einstein Content Tagging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_einstein_content_tagging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_einstein_content_tagging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97f75019d67956169e44e949e01b9972cfbb163a28ecbff5f186e880d2cb89a3
description: Einstein Content Tagging applies searchable tags to image files in your Marketing Cloud Engagement account. You can have Einstein add up to 25 tags per image. Einstein tags existing JPG, JPEG, and PNG files that are 10 MB or less.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Content Tagging

Einstein Content Tagging applies searchable tags to image files in your Marketing Cloud Engagement account. You can have Einstein add up to 25 tags per image. Einstein tags existing JPG, JPEG, and PNG files that are 10 MB or less.

The default prefix for all Einstein tags is MCECT. You can optionally upgrade to a nested tagging structure and suffix. For more information, see [Set Up Nested Einstein Content Tags](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_einstein_nested_content_tags.htm&language=en_US).

Einstein analyzes and tags new images one time every 24 hours. New images are tagged based on account limits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note This feature uses Google Vision to analyze and process image files. To learn more, visit [Google Vision](https://cloud.google.com/vision).

Annual New Image Limits  
| Account Level | Maximum Number of New Images |
| --- | --- |
| Enterprise | 4,000 |
| Corporate | 2,000 |
| Professional | 1,000 |

[1](#fntarg_1)

- **[Einstein Content Tagging Confidence Level](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_einstein_content_tag_confidence.htm&release=264.0.0&type=5)**  
    With Einstein Content Tagging, you can select the confidence level between 0.5 (lowest) and 1.0 (highest) to use for automatic tags in Marketing Cloud Engagement. Use a higher confidence level to improve the accuracy of the tags applied to your images. Use a lower confidence level to broaden the scope of tags included.
- **[Set Up Einstein Content Tagging](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_setup_einstein_content_tagging.htm&release=264.0.0&type=5)**  
    Configure Einstein Content Tagging in Marketing Cloud Engagement Setup. Some settings can’t be modified after you configure them, but you can change the tagging language and tagging location at any time.
- **[Modify the Tagging Language](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_update_einstein_content_tagging.htm&release=264.0.0&type=5)**  
    Select from one of over 100 languages to use when automatically tagging images.
- **[Disable, Delete, or Reset Einstein Content Tags](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_reset_einstein_content_tagging.htm&release=264.0.0&type=5)**  
    You can pause automatic tagging, remove existing automatically generated tags, or reset Einstein-generated tags within a single business unit. Pause automatic tagging by disabling Einstein Content Tagging (ECT). Then you can resume tagging, delete tags, or reset tags.
- **[Gauge Content Performance Using Einstein Content Tags](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_gauge_performance_with_einstein_content_tags.htm&release=264.0.0&type=5)**  
    See the content tags that Einstein generates in Einstein Content Selection Performance Analytics to understand which aspects of your content are performing well.

[1](#fnsrc_1) Rights of ALBERT EINSTEIN are used with permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.