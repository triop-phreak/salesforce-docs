---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7311e330b239a171c19c43950f949f8d301a5046b00cff8c3b9353d7b01f03a
title: Update CMS Search Indexes to Support Wider AI-Powered Searches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cms_data_kit_search_indexes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cms_data_kit_search_indexes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca1bb91898bab427b2a98cb076fcab1449d1185f09b424d1dbc222d5e065b753
description: Offer AI-powered semantic search for text-based and multilingual CMS content. Update the search indexes associated with the CMS Base data kit. Previously, these search indexes included only English media content and content taxonomy terms. Now, the search indexes include all CMS content types except brand, content taxonomy terms, and multilingual content.
products:
  - Cross Cloud
release: "264"
---
# Update CMS Search Indexes to Support Wider AI-Powered Searches

Offer AI-powered semantic search for text-based and multilingual CMS content. Update the search indexes associated with the CMS Base data kit. Previously, these search indexes included only English media content and content taxonomy terms. Now, the search indexes include all CMS content types except brand, content taxonomy terms, and multilingual content.

**Where:** This change applies to Lightning Experience in all editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US).

**When:** These changes are available starting November 2, 2026.

**How:** If you haven’t deployed the CMS Base data kit, from Setup, in the Quick Find box, enter CMS and select **CMS Base Data Kit**. Deploy the data kit.

If the CMS Base data kit is already deployed, uninstall and reinstall the search indexes. See [Update Search Indexes for the CMS Base Data Kit to Include Multilingual Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_search_indexes.htm&language=en_US) in Salesforce Help for more information.

Then, in the After You Deploy section of the CMS Base Data Kit page, turn on Search Indexes and save your changes. Salesforce automatically builds or rebuilds the search indexes so that they include all CMS content types and multilingual content.

#### See Also

- [_Saleforce Help_: Deploy the CMS Base Data Kit to Ingest CMS Content into Data 360](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_setup.htm&language=en_US)
- [_Saleforce Help_: Update Search Indexes for the CMS Base Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_search_indexes.htm&language=en_US)