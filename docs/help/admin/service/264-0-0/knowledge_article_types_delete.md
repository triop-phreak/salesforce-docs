---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cdc84571a1f7c04ad23b5a45b0948a625d9d25a3a05e454dedd97ac8ca4345d
title: Delete an Article Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_types_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55be6bed5de8594120f5a978fb145985d2dc525ebe3396dd75b0ee5cf9f34160
description: Deleting article types can result in errors and lost data. Read this entire topic carefully before deleting article types.
products:
  - Service Cloud
release: "264"
---
# Delete an Article Type

Deleting article types can result in errors and lost data. Read this entire topic carefully before deleting article types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90630e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90630e58 ">To delete article types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90630e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Knowledge Article Types in the Quick Find box, then select **Knowledge Article Types**.
2. Next to the article type, click **Del**.
3. Confirm that you want to delete the article type.

Notes on Deleting Article Types

- If your organization has only article type, you cannot delete it. Every Salesforce Knowledge org requires at least one deployed article type. Create an article type and then delete the old one.
- Any articles associated with a deleted article type are automatically removed from all channels, including draft, published, and archived articles.
- Salesforce does not display deleted article types in the Recycle Bin with other deleted records. Instead, deleted article types appear in the Deleted Article Types list on the article list view page for 15 days. During this time, you can restore the article type and its articles, or permanently erase the article type and its articles. After 15 days, the article type and its articles are permanently erased.
- If a reader clicks a bookmark to a deleted article's URL, an Insufficient Privileges message displays.

#### See Also

- [Knowledge Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_manage.htm&release=264.0.0&type=5 "Article types, such as FAQs and Tutorials, provide the format and structure to control how an article displays for each audience, known as a channel. For each article type you can create custom fields, customize the layout by adding or removing sections and fields, and choose a template for each channel. You can also create workflow rules and approval processes to help your organization track and manage article creation and publication.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")