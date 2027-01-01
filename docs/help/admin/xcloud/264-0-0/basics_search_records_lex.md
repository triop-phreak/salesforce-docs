---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a99d4b162329a9008a2ed7f648d79737c65fd29dfc524b02b4b50a90f1e06fce
title: Search for Records in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_search_records_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_search_records_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494db55ca756d37edee80599c4c1b81572ca3e2ca0513cd405fb539400a2d5bd
description: To find a record, use global search at the top of the page. Filter and sort your search results and scan the record previews and related quick links to find what you need fast. You can also complete tasks right from the results.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Search for Records in Lightning Experience

To find a record, use global search at the top of the page. Filter and sort your search results and scan the record previews and related quick links to find what you need fast. You can also complete tasks right from the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)

Tip Be as specific as possible to get the best results. For example, if you’re looking for John Smith from your sales team, enter his full name. Or if you’re looking for the sales report from March 2015, enter sales report March 2015.

1. When you click in the search box, the instant results dropdown list shows shortcuts to your recent items. Select one to go right to the record.
    
    ![Instant results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basic_search_lex_recent_items_222.png)
2. As you type, the list updates with suggested matches and search options.
    
    In the instant results dropdown list, you can also:
    
    - Search across all searchable objects (1). You can also press Enter for the same results.
    - Search within the current object you’re on (2).
    - Select a suggested record and go directly to the record (3).
    
    ![Instant results dropdown list options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_search_ta_lex_224.png)
3. If you don’t see the record that you want, press Enter to see the full search results.
    
    The Top Results page shows the best matches for the objects you use most. From this high-level overview, it’s easy to find what you need. To see results for a specific object, click the object’s name in the sidebar. If you don’t see an object listed under Search Results, select **Show More**. Searchable objects are listed alphabetically.
    
    ![The Top Results search results page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_search_top_results_220.png)

To adjust column widths on the search results page, click and drag the borders in the column header.

![Highlighted column border, used to change width of columns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_search_column_resize_220.png)

Text wrapping is on by default, but you can change this preference for a column by clicking the down arrow in the column header.

![Arrow in column header with drop-down menu showing Wrap Text and Clip Text options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_search_column_wrap_220.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note

- Column width and text wrapping preferences aren’t remembered for Tasks, Events, and Dashboards search results. They go back to their defaults in future searches.
- Column resizing and text wrapping aren’t available for search results from external sources.

Still can’t find a record? Here are easy things you can do to quickly get on the right search track.

- Limit the number of results by entering more specific search terms. For example, enter the full name and company (_Mike Jones Salesforce_) or last name and ZIP code (_Jones 94123_).
- Searching for a specific contact or opportunity? Get more targeted results by adding the account name to your phrase. For example, John Smith Acme or 200 Widgets Acme. Adding the account name also works for record suggestions in Lightning Experience instant results.
- Check your spelling and make sure you enter the complete search term.
- If you recently created or updated the record, wait a few minutes for the record to be made searchable. If you can’t find your record after 15 minutes, contact your admin. Not all fields on a record are searchable.
- If you think the record isn't appearing due to permission issues, check with your admin. We show you only the records that you have access to.

With global search from your internal org, you can get uneven results when searching for an Experience Cloud site User record. Here’s why and what you can do about it. Each Experience Cloud site has a unique network ID. When you create a user through **Contact record** | **Create External User**, the new User record is assigned to a site's network ID.

Global search looks for records in the internal org, which has a different network ID than the Experience Cloud site. A global search doesn't search inside Experience Cloud sites. Since the User record is associated with a network ID, global search doesn't return results for that record.

The workaround is to create User records in the internal org, and then associate the records to an Experience Cloud site. You can associate an internal User record to a site by linking the internal record to a Contact record. After you forge the link, you can find the User record through global search. The User record's network ID is now associated with the internal org.