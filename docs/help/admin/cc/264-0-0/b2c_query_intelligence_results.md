---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03707d3b1c15162b3725d59f9e9d7611aeca0963659bffe42fc3116b38e137b2
title: Query Intelligence Results in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_query_intelligence_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_query_intelligence_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e1cec03cd57e421dd98f0df20602c72826b9fb38244f385b5e516a3e775d399
description: Query Intelligence shows how B2C Commerce search ranked products and interpreted a test search phrase, so that you can troubleshoot unexpected results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Query Intelligence Results in B2C Commerce

Query Intelligence shows how B2C Commerce search ranked products and interpreted a test search phrase, so that you can troubleshoot unexpected results.

After you run a test in Query Intelligence, results appear in two tabs. The **Search Results** tab shows each product's rank, score, and status. The **Query Analysis** tab shows how search interpreted your search phrase.

## Search Results Tab

The tab shows your search phrase and the number of products B2C Commerce found. When the results share a category, **Deepest Common Category** also appears. Switch between list view and grid view. If the results span more than one page, use **Previous**, **Next**, or the page numbers.

![The Search Results tab shows each product's rank, score, and status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_query_intelligence_search_results.png)

## Product Card

In the **Search Results** tab, B2C Commerce shows these details for each product.

| Detail | What It Shows |
| --- | --- |
| Image, name, and category | The product's thumbnail, name, and category |
| Rank | The product's position in the results |
| Product ID | The product's ID |
| Status icons | Whether the product is **Online**, **Searchable**, **Available**, and assigned to **Categories**. Each icon shows whether that status is on or off. |
| Score | The product's relevance score. A higher score means that the product matched your query more closely. |

## Product Details Panel

To see why B2C Commerce ranked a product where it did, click the product. The **Product details** panel opens. The panel repeats the card details and adds these sections. The product name links to the product page when a URL is available.

![The Product details panel shows a product's rank, score, and ID, followed by its matched terms, sorting rules, and Lucene score analysis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_query_intelligence_product_details.png)

| Section | What It Shows |
| --- | --- |
| Represented Products | The products that this product represents. This section appears only when the product represents other products. |
| Suggested actions | Suggestions for improving the product's results. This section appears only when suggestions exist. |
| Matched terms | Where your query matched across the product's searchable attributes. B2C Commerce highlights matching text. |
| Sorting rules | Details of the sorting rules that affected the product's position, with a link to the **Sorting Rules** page. This section appears only when the sorting rule has details. |
| Lucene Score Analysis | Lucene is the search engine library that calculates relevance scores. The analysis shows a breakdown of how the score was calculated, ending with the **Total Hit Score**. This section appears only when the analysis is available. |

## Query Analysis Tab

The tab lists, in run order, each processor that B2C Commerce search used to handle your search phrase. Each processor shows its execution time in milliseconds. Click the information icon next to a processor to see what it does.

![The Query Analysis tab shows how search interpreted your phrase](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_query_intelligence_query_analysis.png)

## Processors

Depending on your search phrase, B2C Commerce search can use these processors.

| Processor | What It Does |
| --- | --- |
| Cleansing | Removes invalid characters from the input |
| Phrase | Splits the input into phrases and detects negative terms (words that exclude products from the results) |
| Common phrase | Marks known common phrases so that search treats each one as a single phrase instead of individual terms |
| Stemming | Reduces the query terms to their stems so that variations of a word match |
| Stemming exception | Excludes defined terms from the default stemming and uses a custom stem |
| Product number | Identifies and expands product numbers |
| Compound word | Identifies and expands compound words based on your compound word rules |
| Synonym and hypernym | Identifies and adds synonyms and hypernyms (broader terms) for the phrases |
| Stopword | Removes the stop words that you define from the phrases |
| Post processor | Removes or escapes additional invalid or special characters |

## Phrase Formatting

Within each processor, the formatting of a search phrase shows what B2C Commerce search did to it. Hover over a formatted search phrase to see a tooltip that explains it.

| Formatting | Meaning |
| --- | --- |
| Red strikethrough | The processor removed the phrase. |
| Yellow background | The processor changed the phrase. |
| Red text | The phrase is a negative phrase. B2C Commerce excludes products that contain these words from the results. |
| Bold | The stemming processor doesn't stem the phrase. |
| Green text | The phrase is a product number. |
| Italics | The phrase is a synonym. A product matches if it contains either the original word or any synonym. |
| Quotation marks | The phrase isn't split into individual words. |

## Expansions and Synonyms

An expansion is an additional term that search adds to a search phrase, such as a synonym or a compound word. Expansions appear as badges next to the search phrase they came from. Where a dictionary entry exists, click the search phrase or expansion to open the matching entry in the search dictionary for B2C Commerce.

The synonym and hypernym processor lists each term with its existing synonyms and any suggested synonyms. Click **Review** next to a suggestion to review it and decide whether to add it.

#### See Also

- [Test a Search Query with Query Intelligence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_query_intelligence.htm&release=264.0.0&type=5 "Run a test search phrase to understand how B2C Commerce interprets the query, evaluates relevance signals, and ranks products so that you can improve search results for your storefront. Troubleshoot why a search returns unexpected products or check the effect of synonyms and sorting rules before shoppers see them.")