---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b4b68a14a8daabe49cc672b5cc6d4cf73421a4ee76372ed9e5266ef08833b5f
title: Improve Semantic Search with the Latest CMS Base Data Kit and Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cms_base_data_kit_v2_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cms_base_data_kit_v2_search.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4fe7dcea97c8c7bfb78aa4009be87496a1f3552852d53a3f3316a9e5fe6c1cb
description: Deploy the 2.0 version of the CMS Base data kit to improve AI-powered search results. The latest version contains a new content taxonomy transform, and it builds a search index based on taxonomy terms. This search index enables AI-powered search to find tagged CMS media content when the tag matches the semantic meaning of the search keyword. Previously, these searches returned media content when only its metadata, such as its title, semantically matched the search keyword.
products:
  - Cross Cloud
release: "262"
---
# Improve Semantic Search with the Latest CMS Base Data Kit and Search Index

Deploy the 2.0 version of the CMS Base data kit to improve AI-powered search results. The latest version contains a new content taxonomy transform, and it builds a search index based on taxonomy terms. This search index enables AI-powered search to find tagged CMS media content when the tag matches the semantic meaning of the search keyword. Previously, these searches returned media content when only its metadata, such as its title, semantically matched the search keyword.

**Where:** This change applies to Lightning Experience in all editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

**When:** This feature is available starting August 3, 2026.

**How:** From Setup, in the Quick Find box, enter CMS and select **CMS Base Data Kit**. Select a data space. If the data kit version is 1.0, include the Content Taxonomy bundle and click **Deploy** to update to version 2.0.

After deployment, go to Advanced Settings, turn on the Search Indexes setting if it’s not on already, and then save your changes. When you save, Salesforce builds new search indexes based on media content metadata and content taxonomy.

#### See Also

- [Deploy the CMS Base Data Kit to Ingest Content into Data 360 (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cms_base_data_kit.htm&release=262.0.0&type=5 "To support experiences that are driven by content metadata, such as AI-powered search for content, deploy the CMS Base data kit. This feature, now generally available, includes some changes since the beta release. You can now more easily deploy the data kit from a single, simplified page in Setup.")
- [_Salesforce Help_: Deploy and Set Up the CMS Base Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_setup.htm&language=en_US)