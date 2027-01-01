---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d668108cdd2218c53782524acf8ef2db7768483fbf1060ee3d8caa4db5d18565
title: Set Up Knowledge for Work Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_order_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_order_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b87c61bcbeca0d1254d7821c98a2cb34473f3f3b0e74bfcd3c23c758deca0b06
description: Attach knowledge articles to Field Service work orders, work order line items, and work types to share guidelines and specs with mobile workers in the field. Learn how to customize page layouts to let your team view or manage attached articles, also known as linked articles.
products:
  - Field Service
release: "264"
---
# Set Up Knowledge for Work Orders

Attach knowledge articles to Field Service work orders, work order line items, and work types to share guidelines and specs with mobile workers in the field. Learn how to customize page layouts to let your team view or manage attached articles, also known as linked articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180149e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">To attach or detach an article on a work order or work order line item:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">Read on work orders AND Read on the article type AND Knowledge enabled</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">To attach or detach an article on a work type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">Read on work types AND Read on the article type AND Knowledge enabled</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">To edit console layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180149e69 ">Customize Application AND Service Cloud User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Knowledge must already be set up in your org.

1. Add the Articles related list to work order and work order line item page layouts.
2. Let Lightning Experience users manage attached articles. In Lightning Experience, add the Knowledge component to your work order, work order line item, and work type detail page layouts.
3. Let users view and modify attached articles from the console. In the layout editor for work orders and work order line items, select **Custom Console Components** and add the Knowledge One widget to the console sidebar.
4. The Knowledge One console widget suggests articles to attach based on key fields. Select the fields that suggestions are based on. (The Knowledge Lightning component doesn’t offer article suggestions.)
    1. In Setup, enter Field Service in the Quick Find box, then select **Field Service Settings**.
    2. Select the fields that the search engine should scan to suggest relevant articles from your knowledge base.
    3. Save your changes.
5. Optionally, customize linked article page layouts, fields, validation rules, and more in Setup.
    
    - In Lightning Experience, navigate to Linked Article in the Object Manager.
    - In Salesforce Classic, navigate to the Linked Articles page under Knowledge.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Linked articles include the following limitations.

- Quick actions and global actions aren’t supported for linked articles.
- The Article widget and Feed Articles Tool aren’t available in the feed view.
- In Lightning Experience, clicking an article link in a feed item redirects you to the article page in Salesforce Classic. In the Salesforce mobile app, linked articles can’t be accessed from feed items.
- The Linked Work Types related list isn’t available on articles in any platform.
- The Knowledge One widget isn’t available on work types in the console. To manage linked articles on work types in the console, use the Articles related list.
- Linked articles are read-only in the Salesforce mobile app.

#### See Also

- [Attach Knowledge Articles to Work Orders or Work Types](https://help.salesforce.com/s/articleView?id=service.fs_attach_articles.htm&release=264.0.0&type=5 "Interact with knowledge articles on Field Service work orders, work order line items, and work types.")
- [View Knowledge Articles in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_knowledge.htm&release=264.0.0&type=5 "Knowledge articles can be attached to work orders, work order line items, and work types to share product specs, instructions, and guidelines with your team.")
- [Linked Article Fields](https://help.salesforce.com/s/articleView?id=service.fs_work_order_article_fields.htm&release=264.0.0&type=5 "A linked article is a Knowledge article that is attached to a work order, work order line item, or work type. Linked articles have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")