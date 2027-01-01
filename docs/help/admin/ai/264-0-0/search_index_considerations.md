---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52e289badfeb54c0f6d567f996b1fa990827f9adc275f361f3f7b8821f3685a0
title: Make Search Faster
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_index_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_index_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3afa4db0b6fc443359ca398c1cedf5e3b3c822226a8c86c1019caa1567d303c
description: In Salesforce Classic, disabling search for custom and external objects, and scheduling bulk uploads during off-peak hours helps speed up search.
products:
  - Cross Cloud
release: "264"
---
# Make Search Faster

In Salesforce Classic, disabling search for custom and external objects, and scheduling bulk uploads during off-peak hours helps speed up search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

To make searches faster across your org:

Disable search for custom objects that your users aren’t actively searching

Choose which custom objects your users can search by enabling **Allow Search** on the custom object setup page. If you don’t need a custom object’s records to be searchable, disable search for that custom object. Making a custom object searchable when you don’t need your users to find its records slows down searches across your org.

By default, search is disabled for new custom objects. Disabling search doesn’t affect reports, list views, or lookup searches. You can still do lookup searches for records of a custom object when search is disabled. The lookup search matches only on the record name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note For custom objects to be searchable, the custom object must be associated with a custom tab and that tab must be visible (not set to Tab Hidden). Also, the tab visibility must be correct for a user’s profile. Users aren't required to add the tab for display, but the tabs are still searchable.

Disable search for external objects that your users aren’t actively searching

To disable search for an external object, deselect **Allow Search** on its setup page. To include an external object in SOSL and Salesforce searches, enable search on both the external object and the external data source.

By default, search is disabled for new external objects. However, you can validate and sync an external data source to automatically create external objects. Syncing always enables search on the external object when search is enabled on the external data source, and vice versa.

As with custom objects, don’t make an external object searchable unnecessarily because it can slow down searches across your org.

Avoid making significant changes to your org at once

Creating or updating many records at the same time, such as via data imports, increases the time it takes for each record to become searchable. If you have a large org with many users who frequently make simultaneous updates, schedule bulk uploads and background processes to run during non-peak hours.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Only admins can access data files. Contact your Salesforce admin for help.

- **[Get Instant Results in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_instant_results_cex.htm&release=264.0.0&type=5)**  
    As you type in the global search bar, a list of suggested records appears. Use these instant results for quick record access. If you don’t see the record that you want in the list, perform a full search.