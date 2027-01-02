---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b1b28a810e85ce823240dac3692f7b6d11aaf7f665ff7568d9382a3cd3a1fca
title: Instagram Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/instagrammi/c360-a-instagrammi-fieldmapping.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-instagrammi-fieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8e3a38867025adabe94b3d45a577788052868a6b989b8458d412a5b566ed9c7
products:
  - Data 360
---
# Instagram Field Mapping

## Social Objects: Page

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name | Displayed Field Name | Type |
| --------------------- | -------------------- | ---- |
| Page Id               | Page Id              | Text |
| Name                  | Page Name            | Text |
| Picture               | Page Picture         | Text |
| Link                  | Page link            | Text |

---

## Social Objects: Post

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name                 | Displayed Field Name | Type     |
| ------------------------------------- | -------------------- | -------- |
| SocialMessageContent                  | captionText          | Text     |
| SocialMessageCreatedDate              | createdTime          | DateTime |
| Delivery Engagement Summary Date Time | date_id (Now)        | DateTime |
| SocialMessageContentTags              | fullName + username  | Text     |
| SocialMessageImage                    | media_url            | Text     |
| SocialMessageId                       | mediaId              | Text     |
| SocialMessageCategory                 | media_type           | Text     |
| SocialPageId                          | profileId            | Text     |
| SocialPageName                        | profileName          | Text     |
| Saves                                 | carousel_album_saved | Number   |
| Social Post Comments                  | comments             | Number   |
| Social Follows                        | followers            | Number   |
| Social Impressions                    | impressions          | Number   |
| Social Post Likes                     | likes                | Number   |
| Video Plays                           | plays                | Number   |
| Social Reach                          | reach                | Number   |
| Saves                                 | saved                | Number   |
| Social Post Shares                    | shares               | Number   |
| Interactions                          | total_interactions   | Number   |
| SocialMessageVideoViews               | video_views          | Number   |
