---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8901c1dd471a043cf3d70fd2b19010263149fc18d8cf31e01551182b6e1d5dc
title: Text Relevance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_text_relevance.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_text_relevance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf78a76d5e9421dac5e8d451338270c7c3663d953d1c5d7dd3888186d278a76d
description: To improve search results for your B2C Commerce customers, boost attributes that are more significant when they contain a search term.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Text Relevance

To improve search results for your B2C Commerce customers, boost attributes that are more significant when they contain a search term.

Usually these are shorter attributes that are related to fields that customers are likely to search on, such as product name or brand. You can also boost the importance of category attributes, such as category name. For example, if a customer searches _notebook_, results from the notebook category return first, and paper products with the word notebook in the title or description appear at the end of the search results.

## How Text Relevance Is Determined

When a customer enters a search term, B2C Commerce computes a score for each document. The score is based on how many times the search term is found in each searchable attribute, the boosting factor, and other weighting factors. When search results are sorted by text relevance, the score of the document determines the order in which documents are returned in the result set, with the highest score going to the document that is the most relevant to the search.

What affects text relevance:

- How many times the word appears in each attribute in the document.
- What the boosting factor is for each searchable attribute.
- How many times the word appears across all documents – rarer terms get a higher score.
- How many times a term appears in a particular document – more frequent terms mean a higher score.
- How many terms are in the field. If there are many terms in a field, it gets less of a score than if there are fewer. This is because if there are only a few terms in an attribute, such as in a product name, finding the term is more significant than if it's found in an attribute with many terms, such as long description.

However, it doesn't matter where in the attribute the search term is found or the length of the term.

## Text Relevance Boosting Factors

If you specify a boosting factor of 1.0, the score doesn’t change at all because this is the default value for a boosting factor. The boost factor you specify to calculate text relevance is in relation to the entire index, not the search results returned by a particular query. Specify a boosting factor under 1.0 to indicate that a specific field is less relevant. Use any decimal number under 1 (.5, 0.3) to make a field less relevant, however you can't use negative numbers.

Specifying a boosting factor over 1.0 increases the text relevance of the field, so that including a boosting factor of 2.0 makes the field twice as relevant as it was originally, in relation to all of the other fields of the document.

Generally, you want to boost attributes that contain only information relevant to the product, such as the product name or short description. If you boost fields with more general information, you don't improve the sorting of your search results. For example, if you boost the long description of a product, which includes statements such as "Create an outfit for this shirt by adding our cargo pants", the item can be boosted ahead of pants, so that you see a mix of shirts included with a search for pants.

Remember that the search score affects the scoring of all items, not just the items in your current result set. It's important to test the impact any field boosts have with various queries to make sure that the boost doesn't have unintended consequences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Boosting factors apply to the synonyms of a search term and the search term. For example, if a customer searches on `notebook` and notebook and laptop are synonyms, then products that are laptops also appear at the top of the search list.

## Testing Boosting Factors

Salesforce recommends that you disable other search sorting rules when testing attribute boosting so that you can see the effect of the boosts alone. Use the Storefront Toolkit to see the effect of the boosts you create.