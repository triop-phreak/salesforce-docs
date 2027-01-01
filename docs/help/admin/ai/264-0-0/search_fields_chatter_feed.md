---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdf27cdba16b6460dea7cf53342487e92aa2f3f125d691a6a92bf7c1df49c6de
title: "Searchable Fields: Chatter Feed"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_chatter_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_chatter_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31381a5985a7ad6ccd90879b28568c36794bdc3f2258696db63f2cc80f9bd08a
description: Searchable fields for Chatter Feed Salesforce Classic include various standard fields that are relevant to the chatter feed. These fields can depend on an organization's configuration and customization.
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields: Chatter Feed

Searchable fields for Chatter Feed Salesforce Classic include various standard fields that are relevant to the chatter feed. These fields can depend on an organization's configuration and customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To find information in a feed, use global search or feed search in Classic. Sidebar search and advanced search aren’t designed to find information in Chatter feeds.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Global search and feed search return matches for file or link names shared in posts, but not in comments.

    
| Searchable Fields | Sidebar Search | Advanced Search | Global Search | Feed Search |
| --- | --- | --- | --- | --- |
| @Name (where Name is a username) |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Comment Body |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Commenter Name |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| File Name |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Group Name |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Links [1](#fntarg_1) |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Origin of Post (Group, Person, or Record Name |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Post Body |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |

## Usage Notes

Salesforce supports hyperlinks and entity links, but only hyperlinks are searchable. An entity link is a user at-mention or a record slash-mention. An easy way to tell if a link is a hyperlink or entity link is to hover over the link in a post. If a hover card pops up with details about the user or record, then it’s an entity link. If there’s no hover card but instead a tooltip with the link url, then it’s a hyperlink.

#### See Also

- [Searchable Fields by Object in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5 "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.")
- [Customize Search with Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_find_objects_fields.htm&release=264.0.0&type=5 "Customize the search experience for different channels and user needs. Provide relevant results and manage your configurations.")

[1](#fnsrc_1) See Usage Notes.