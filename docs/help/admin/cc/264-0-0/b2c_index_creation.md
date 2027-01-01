---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2e876da467d608e459366037d077665b14adc0a9f74ab927948d68633dac3dd
title: Index Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_index_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_index_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55954f8f1317ccedc614813d1b0c52c6f6f0a059d2268f1ae23c5c2432184c4e
description: "B2C Commerce search indexes use data from these indexes: Product, Spelling, Content, Synonym, Suggest, Availability, and Active data."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Index Creation

B2C Commerce search indexes use data from these indexes: Product, Spelling, Content, Synonym, Suggest, Availability, and Active data.

## Product Index

A product appears in search results only if it's searchable, online, and assigned to at least one online category. If a product is assigned to both online and offline categories, it’s still indexed. Only product attributes that are configured as searchable attributes are indexed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The general product attribute inheritance model for a variation model is as follows:

- a non-null value
- the value of its variation group
- the value of base product

While building the search index documents for storefront search, we consider the attribute value of the variation product and the base product (even if the variation product correctly defines a non-null value for the attribute), and use the values from variation product and its base product for search purposes.

For example, if the `base product.refinementColor=red` and `variation.refinementColor=blue`, the product is found for search by red and blue.

Index terms derive from product data through the following processing steps:

- Synonyms: synonyms configured so that any term returns the search results for all terms. For example, if `pants` and `trousers` are synonyms, then searching on `pants` returns `pants` and `trousers` and searching on `trousers` returns `pants` and `trousers`. Synonyms are added for words with German umlauts, that is, ‘küche’, ‘kueche’
- Hypernyms: a hypernym returns all the results from a series of hyponyms, though the hyponyms only return their own results. For example, if `winterwear` is a hypernym for `hats`, `gloves`, and `mittens`, then searching on `winterwear` returns `hats`, `gloves`, and `mittens`, but searching on `hats` returns `hats`, `gloves` returns `gloves`, and `mittens` only returns `mittens`.
- Stop words: words that the search engine ignores. For example: "an" or "the". This creates a more compact index and faster return of search results. Stop words are removed based on stop word dictionary
- Compound words: the merchant specifies phrases that are searched as phrases and as a single word. For example, if a customer enters cheese cake, if this is a compound word, then results for "cheese AND cake" and "cheesecake" are returned. Compound words are split into their parts based on the compound words dictionary
- Common phrases: the merchant specifies words found together to count as a search hit, or words that count as a search hit if either the full phrase or just the last word in the phrase is found.
- Word Stems: All words in searchable product attributes are stemmed based on the stemmer configured for each index type. Word stemming lets customers find products based on the basic part of the word.
- Special characters: `! ( ) : [ ] { } + ~ ^ ? '` are removed
- Product numbers: Product numbers are split into their parts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Only those price books with the same currency as the site that is being indexed are indexed. For example, if the site's currency is USD, all EUR prices aren’t included in the index for the site.

## Spelling Index

If a customer searches on a term and no results are found, spelling suggestions analyze the search term to see if there it's a misspelling and then presents similar terms found in the product set. For example, if a customer searches on "telewision" they’re asked if they meant "television".

The spelling index is compiled using an algorithm and doesn't require manual configuration. However, enable the feature on the Search Preferences page in Business Manager. The spelling index uses the product and content indexes and requires rebuilding after them.

## Content Index

The content index is built based on content assets, library folders, and libraries. Content assets appear in search results only if they're searchable and online. Content attributes that are configured as searchable are indexed. The content index uses the same processing rules as the product index to derive index terms.

## Synonym Index

The synonym index is built based on synonyms/synonym groups defined for a specific language. All synonyms are stemmed based on the configured stemmer.

## Suggest Index

The suggest index is built based on category names, brand names, and terms added or excluded on the Search Suggestions page in Business Manager.

All suggestions are converted to appear in lower case, even if their original values include uppercase letters. Suggestions only appear if there is at least one result associated with the suggestion.

To determine search result counts, a search is executed for each suggestion during building, using the current product index. Build the product index before building the suggest index to get accurate counts.

## Availability Index

Inventory data is included in the availability index even if no product exists for the inventory record. This decouples availability updates and data replication so that they aren’t dependent on each other. Update the availability index for a new product and when the new product is replicated from Staging to Production, it immediately appears in search results because the related availability data is already included in the availability index on Production.

The following specific rules apply:

- Availability index processes inventory records for all existing site (and multi-site for inventory list) products.
- Availability index processes inventory records if no product exists for it and if the inventory record was created or modified within the last 5 days.
- Availability index skips inventory records if no product exists for it and if the inventory records weren’t created or modified within the last 5 days. This is to prevent the processing of inventory records that are considered outdated and obsolete.
- If the new product is a base product or product set, or is a variation product or part of a product set, search result sorting can be incorrect if the applied sorting rule uses any aggregated availability attributes, such as SKUCoverage or TTOOS (Time to Out of Stock). This is because the search index can't aggregate data for complex products if it doesn’t have any information about the product. When the product data has been replicated, the availability index has been rebuilt, and the page cache has been refreshed, the sorting is correct.

The availability index is built based on information about product availability that is used to sort and filter search results by inventory status. This index relies on a transaction that updates inventory amounts and therefore requires regular rebuilding. B2C Commerce sites that are assigned to the same inventory list share the search availability index. Only one index is maintained per inventory list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Although full or incremental updates of a search availability index by the user or by custom jobs are no longer required, trigger a rebuild of the search availability index, but only for the unexpected case of when the index is out-of-synch.

The search availability index is updated automatically and incrementally when the following events occur:

- Import updates inventory records
- Inventory records are updated in Business Manager
- Shoppers place orders in the storefront

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note There can be delay of five or more minutes before changes are reflected in the shared search availability index

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Scripting API pipelet _UpdateSearchIndexes_ does nothing if it’s used for index type _availability._

The availability index isn't replicated from the staging system to the production system. Instead, it's created and updated on the production system.

## Active Data Index

Use the active data index to include active data attributes collected from the storefront, imported from backend systems, or calculated in B2C Commerce, when presenting sorting options to customers or for sorting rules for category or keyword searches.

The active data index contains information about product active data such as sales velocity. The daily active data feed automatically causes this index to rebuild one time a day. Rebuild the index manually only after a custom feeds import.

#### See Also

- [Rebuild Search Indexes (Video)](https://salesforce.vidyard.com/watch/WeAGCMnGAWyTkEqgXJpdWh)