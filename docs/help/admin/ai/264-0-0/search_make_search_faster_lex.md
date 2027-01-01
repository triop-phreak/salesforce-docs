---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 731b5ff058d0ddec332a55741a3f1901fb0326e8f7f85a47499c576ef229545b
title: How to Make Search Work Faster
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_make_search_faster_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_make_search_faster_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dac9e7534114b8a46787443f0538f84978cc498524ee88f752225372d11bfe1
description: Disabling search for custom and external objects and scheduling bulk uploads during off-peak hours helps speed up search.
products:
  - Cross Cloud
release: "264"
---
# How to Make Search Work Faster

Disabling search for custom and external objects and scheduling bulk uploads during off-peak hours helps speed up search.

To make searches faster across your org:

**Disable search for custom objects that your users aren’t actively searching on**

- Choose which custom objects your users can search by enabling **Allow Search** on the custom object setup page. If you don’t need a custom object’s records to be searchable, disable search or you slow down searches across your org.
- By default, search is disabled for new custom objects. Disabling search doesn’t affect reports, list views, or lookup searches. You can still do lookup searches for records of a custom object when search is disabled. The lookup search matches only on the record name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note For custom objects to be searchable, the custom object must be associated with a custom tab and that tab must be visible (not set to Tab Hidden). Also, the tab visibility must be correct for a user’s profile. Users aren’t required to add the tab for display, but the tabs are still searchable.

**Disable search for external objects that your users aren’t actively searching on**

- To disable search for an external object, deselect **Allow Search** on its setup page. To include an external object in SOSL and Salesforce searches, enable search on both the external object and the external data source.
- By default, search is disabled for new external objects. However, you can validate and sync an external data source to automatically create external objects. Syncing always enables search on the external object when search is enabled on the external data source, and vice versa.
- As with custom objects, unnecessarily making an external object searchable can slow down searches across your org.

**Avoid making significant changes to your org at once**

- Creating or updating many records at the same time, such as via data imports, increases the time it takes for each record to become searchable. If you have a large org with many users who frequently make simultaneous updates, schedule bulk uploads and background processes to run during non-peak hours.