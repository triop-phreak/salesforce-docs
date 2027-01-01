---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8eab7a019cbbcc5912ff386d683b95f88717bc69f5251376f07347a8132525d
title: Smart Content Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_search_file_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_search_file_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2e646f4c2e417384c28a3caea050a4bc7c79a3608531c057baca208b6a4f28d
description: Expand your search beyond just presentation names and metadata properties. Use Data 360 to create an index of searchable strings from your presentation content. In the content library, your field users can find presentations by searching within presentation content and see why presentations match their search terms.
products:
  - Life Sciences
release: "264"
---
# Smart Content Search

Expand your search beyond just presentation names and metadata properties. Use Data 360 to create an index of searchable strings from your presentation content. In the content library, your field users can find presentations by searching within presentation content and see why presentations match their search terms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, Data 360, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Smart content search is supported in orgs with both Life Sciences Customer Engagement and Data 360, including Life Sciences Customer Engagement orgs that are connected as Data 360 companion orgs.

## How the Search Index Works

To create a search index, Data 360 processes raw presentation file text, extracts its meaning, and chunks presentation content into manageable, semantically meaningful units. Then, Data 360 generates vector embeddings from the chunks and adds them to your search index. The vector embeddings for your presentation content capture the meaning, context, and relationships between concepts.

After the vector embeddings are added to the search index, your field users can perform vector searches to find the right presentation quickly, even when they don't know the exact presentation title or tag. Vector searches return results based on your users' search intent and semantic similarity. Search results are ranked by a relevance score, and users only see presentations with a score of 75% or higher to ensure high confidence matches.

## How Smart Content Search Works

In the content library, field users search to find approved presentations for interactions with healthcare professionals (HCPs). In a search for “autoimmune disease outcomes,” smart content search returns presentations that contain content about autoimmune conditions, clinical outcomes, or related concepts and terminology. Search results for "heart disease" include presentations that discuss cardiovascular risk, cardiac outcomes, or coronary conditions, even if the content doesn't include the search terms.

Smart content search requires online access. When users are offline, search results include standard keyword-based matches on presentation names, tags, and metadata properties.

## How Smart Content Search Works in a Data Cloud One Companion Org

In a Data Cloud One setup, the home org is the Salesforce org where Data 360 runs, and the companion org is your Life Sciences Cloud org. Data 360 data streams and search indexes live in the home org, not in the companion org. Index metadata syncs to each companion org that the data space is shared with, so Life Sciences Customer Engagement queries the home org index. To use smart content search in the companion org, share the data space with your Life Sciences Customer Engagement org and assign your users the Data Cloud One User permission set.

You upload and manage presentation content one time, in Life Sciences Customer Engagement. The configured data streams ingest the content into Data 360 automatically to index it for smart content search.

- **[Set Up Smart Content Search](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_smart_content_search.htm&release=264.0.0&type=5)**  
    Use Data 360 to create a vector search index of searchable strings from your presentation content.