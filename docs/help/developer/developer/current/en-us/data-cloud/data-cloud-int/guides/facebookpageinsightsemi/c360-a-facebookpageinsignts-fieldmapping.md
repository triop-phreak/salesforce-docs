---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ee7080eb2e8a393e171ccb11a388cba80fa4d5d1410e1b5153cfe47416735d4
title: Facebook Page Insights Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/facebookpageinsightsemi/c360-a-facebookpageinsignts-fieldmapping.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-facebookpageinsignts-fieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 271cc49d5a14a41291c704a5b50b8545569ddc8be595a73a4c315928bc5efdfd
products:
  - Data 360
---
# Facebook Page Insights Field Mapping

**Social Object:** Page

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name                       | Displayed Field Name | Type     |
| ------------------------------------------- | -------------------- | -------- |
| Day                                         | Day                  | DateTime |
| Page Id                                     | Social Page Id       | Text     |
| Page Name                                   | Social Page Name     | Text     |
| Page Category                               | Social Page Category | Text     |
| Page Picture                                | Social Page Image    | Text     |
| Page Country                                | Social Page Country  | Text     |
| Page link                                   | Social Page Link     | Text     |
| Page Products\*\*                           | Social Page Products | Text     |
| PAGE_ACTIONS_POST_REACTIONS_ANGER_TOTAL     | _Not Mapped_         | Number   |
| PAGE_ACTIONS_POST_REACTIONS_HAHA_TOTAL      | _Not Mapped_         | Number   |
| PAGE_ACTIONS_POST_REACTIONS_LIKE_TOTAL      | _Not Mapped_         | Number   |
| PAGE_ACTIONS_POST_REACTIONS_LOVE_TOTAL      | _Not Mapped_         | Number   |
| PAGE_ACTIONS_POST_REACTIONS_SORRY_TOTAL     | _Not Mapped_         | Number   |
| PAGE_ACTIONS_POST_REACTIONS_WOW_TOTAL       | _Not Mapped_         | Number   |
| PAGE_FAN_ADDS                               | _Not Mapped_         | Number   |
| PAGE_FAN_ADDS_UNIQUE                        | _Not Mapped_         | Number   |
| PAGE_FAN_REMOVES                            | _Not Mapped_         | Number   |
| PAGE_FAN_REMOVES_UNIQUE                     | _Not Mapped_         | Number   |
| PAGE_FANS                                   | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS                            | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_PAID                       | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_PAID_UNIQUE                | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_UNIQUE                     | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_VIRAL                      | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_VIRAL_UNIQUE               | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_NONVIRAL                   | _Not Mapped_         | Number   |
| PAGE_IMPRESSIONS_NONVIRAL_UNIQUE            | _Not Mapped_         | Number   |
| PAGE_POST_ENGAGEMENTS                       | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS                      | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS_ORGANIC_UNIQUE       | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS_PAID                 | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS_PAID_UNIQUE          | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS_UNIQUE               | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS_VIRAL                | _Not Mapped_         | Number   |
| PAGE_POSTS_IMPRESSIONS_VIRAL_UNIQUE         | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S               | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S_AUTOPLAYED    | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S_CLICK_TO_PLAY | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S_ORGANIC       | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S_PAID          | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S_REPEAT_VIEWS  | _Not Mapped_         | Number   |
| PAGE_VIDEO_COMPLETE_VIEWS_30S_UNIQUE        | _Not Mapped_         | Number   |
| PAGE_VIDEO_REPEAT_VIEWS                     | _Not Mapped_         | Number   |
| PAGE_VIDEO_VIEWS                            | _Not Mapped_         | Number   |
| PAGE_VIDEO_VIEWS_AUTOPLAYED                 | _Not Mapped_         | Number   |
| PAGE_VIDEO_VIEWS_CLICK_TO_PLAY              | _Not Mapped_         | Number   |
| PAGE_VIDEO_VIEWS_ORGANIC                    | _Not Mapped_         | Number   |
| PAGE_VIDEO_VIEWS_PAID                       | _Not Mapped_         | Number   |
| PAGE_VIDEO_VIEWS_UNIQUE                     | _Not Mapped_         | Number   |
| PAGE_VIEWS_TOTAL                            | _Not Mapped_         | Number   |
