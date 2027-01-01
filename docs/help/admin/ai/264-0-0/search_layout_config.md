---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753717db9e28c249aa20be54d4d4c62bb9868020e6d269f911b3b7cf5d789b7e
title: Additional Layout Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_layout_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_layout_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf3d83a2c03b2475731aeb7fa6a5a6d9f2dce19a7bd534613a310a44f4b95f94
description: Customize your users search layouts further by including more filtering and sorting options, and modifying Action buttons and Related List Quick Links.
products:
  - Cross Cloud
release: "264"
---
# Additional Layout Configurations

Customize your users search layouts further by including more filtering and sorting options, and modifying Action buttons and Related List Quick Links.

**List View Button Layout** allows you to add and remove action buttons that users see on all the list views for a given object. For example, if you remove the **New** button from the account list view, that button is no longer shown on any account list view.

From Object Manager, you see two search layout options.

![List View Button Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_list_view_button_layout_steps.png)

Search Layouts apply to Lightning Experience (1). List View Button Layout applies to Lightning Experience and Salesforce Classic (2).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Action buttons apply only to list views not search layouts.

In Salesforce Classic, you can create custom buttons that you include in your search layouts. When you create a custom button, select **List Button** for the **Display Type** and users can see the button on the layout. To hide it, edit the button, and then deselect this setting. Lightning Experience doesn’t support custom buttons on search results pages.

## Filter and Sort Your Search Results

You can filter and sort the fields in your search results layout. Not all objects and fields are supported and you can’t change the order of search results. Search results are ranked by relevancy.

Objects and fields that can be filtered include:

- **Objects**: Accounts, Cases, Contacts, Dashboards, Files, Knowledge Articles, Leads, Notes, Opportunities, People, Tasks, and Custom Objects.
- **Fields**: You can filter checkbox, combobox, phone number, picklist, text, and URL fields. You can't filter encrypted fields.

Objects and fields that can be sorted include:

- **Objects**: All objects except Groups can be sorted.
- **Fields**: For sortable objects, all visible fields can be sorted.

## Change Which Actions Buttons Users See

The page-level actions that appear in the object’s record page also appear in record previews and in a recommended result. To change which action buttons show, edit the page layout for an object. Any changes that you make also affect other places where action buttons appear.

## Change Which Related List Quick Links Users See

Users can change which Related List Quick Links show in their record previews and in a recommended result. Changes also affect their record pages. Users can find these instructions by hovering over the icon next to the Related List Quick Links header.

![Related List Quick Links](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/es_related_list_quick_link_info.png)

#### See Also

- [How Search Results are Ordered](https://help.salesforce.com/s/articleView?id=ai.search_relevancy.htm&release=264.0.0&type=5 "The search engine sorts results most relevant to the user based on search term frequency, order, uniqueness, record activity, and access permissions. Search result relevance can vary for each user. Search returns only the records that you have access to view.")