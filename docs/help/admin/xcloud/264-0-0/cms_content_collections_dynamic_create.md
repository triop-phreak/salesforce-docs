---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a21e15042ce09b7060b8fdb1b582bc77d6c5f29554fe328a6e271448482bf52
title: Manage a Dynamic Collection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_collections_dynamic_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_collections_dynamic_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ed5589b16a21b72c14aa66623e6fad95e89cdd69f1a79c24f07f0821ce93458
description: A dynamic collection continuously updates based on the conditions and available content in your channels. Tag your enhanced CMS content with taxonomy tags, and then define conditions that automatically add content items to the collection.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Manage a Dynamic Collection

A dynamic collection continuously updates based on the conditions and available content in your channels. Tag your enhanced CMS content with taxonomy tags, and then define conditions that automatically add content items to the collection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5575e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5575e60 ">To create, edit, and delete dynamic collections in a CMS workspace:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5575e60 ">
              <p>View Content Taxonomy</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>
          </tr>
        </tbody>
      </table>

Conditions for a collection can apply to content from multiple workspaces connected to the channel. To preview the content that appears in the collection, you must have a content contributor role for the workspace the channel connects to. You can change the conditions for a collection, but you can’t change the content type.

Unlike a manual collection, to add content to a dynamic collection, you define conditions with a resource, operator, and value. Then, Salesforce searches the channel for content that meets the conditions. The collection search results can include up to 250 content items. For the best dynamic collection results, [tag the content as specifically as possible.](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_tag.htm&release=264.0.0&type=5 "When a content taxonomist creates a content taxonomy for your org, you search for tags and add them to the content record. Tag your enhanced CMS content with taxonomy tags, and then define conditions that automatically add content items to a dynamic collection.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note How the search results appear differs by the number of content items that meet the conditions. When fewer than 250 content items match the conditions, the results are ordered by the most recent publish date. When more than 250 content items match the conditions, the results order can vary.

Before you import a dynamic collection, first use data loader to import taxonomy terms. To import a dynamic collection, the taxonomy terms must be available in the target org. To import a content taxonomy and terms, go to Salesforce Developers to learn how to [use Data Loader to import a content taxonomy](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader.htm?_ga=2.180389477.37445879.1706207903-1407825859.1706207903).

1. In the Digital Experiences app, open an enhanced CMS workspace.
2. Click **Add** and select **Collection**.
3. Click **Dynamic Collection**.
4. Enter a title and description for the collection, and then select the content type.
5. Define conditions that automatically add content items to the collection.
    1. Click **Manage Conditions**.
    2. Leave the field Add content item when as **All Conditions are Met**.
    3. For Resource, select **Tag**.
    4. For Operator, select either **Equals**, **All of**, or **Any of**.
        
         
        | Operator Option | Description |
        | --- | --- |
        | Equals | Use for an exact match of content with the tag specified in the Value field. When you use this operator, you can include one tag in the Value field. |
        | All of | If the content has all of the tags specified in the Value field of the condition, the content is eligible to appear in the results. For example, if Value = A AND B, then the results include content that has both A and B tags. When you use this operator, you can include between two and five tags in the Value field. |
        | Any of | If the content has any of the tags specified in the Value field of the condition, the content is eligible to appear in the results. For example, if Value = A OR B, then the results include content that has either A or B tags. When you use this operator, you can include between two and five tags in the Value field. |
    5. For Value, search for and enter content tags .
6. Click **Apply Conditions**, and save your changes.
7. To preview content that appears in the collection by channel, click **Review Content Items**, and then select an available channel.
8. Save your changes.
9. To make the collection available to your channels, publish the collection.
10. To make the collection unavailable to your channels, unpublish the collection.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_example.png)

Example When you tag content, keep in mind that only the specified tags apply to the content, not the entire content taxonomy hierarchy. For example, Bob, a taxonomist, creates a parent taxonomy named Sport Memorabilia. He adds the term `jersey` as a child to Sport Memorabilia, and the term `retired` as a child to `jersey`. Then, Sheng, a content admin, applies those three tags to images in an enhanced CMS workspace. Sheng creates a dynamic collection of images and defines the conditions as

- Add Content when All Conditions are met
- Resource = Tag
- Operator = Equals
- Tag = jersey

The dynamic collection results contain only images tagged with `jersey`.