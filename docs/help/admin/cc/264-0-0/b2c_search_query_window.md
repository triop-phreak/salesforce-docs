---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c25b3e5bb450b19f3cbefd4ca9502f3350e89cde23fdb9d60609d0e3313d4b
title: Product Search Model Window in the Search Information Tool in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_query_window.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_query_window.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b48584659b1eb538c7bb544cad565316e7c001d9940cb351a6cb1a145baa12e5
description: The Product Search Model window shows basic information about how the search model handled the search query. This window appears only if your site implements the isobject Internet Store Markup Language (ISML) tag appropriately. This tag doesn't apply to Storefront Next or Composable Storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Search Model Window in the Search Information Tool in B2C Commerce

The Product Search Model window shows basic information about how the search model handled the search query. This window appears only if your site implements the `isobject` Internet Store Markup Language (ISML) tag appropriately. This tag doesn't apply to Storefront Next or Composable Storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

In B2C Commerce, the Product Search Model window appears only when the search template includes this tag:

`<isobject object="${ProductSearchModel}" view="none">`

This tag doesn't apply to Storefront Next or Composable Storefront.

For information about implementing the `isobject` tag, see [Enable the Search Information Tool for Storefront Toolkit in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_the_search_information_tool.htm&release=264.0.0&type=5 "To enable the Search Information tool, your site must correctly implement the <isobject> tag in the storefront Internet Store Markup Language (ISML) templates. The Search Results and Product Search Model windows appear only after the <isobject> tag is in the templates. This tag doesn't apply to Storefront Next or Composable Storefront.").

![Product search model example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_prod_search_model.jpg)

**Search Phrase**: Search phrase entered into the search box in the storefront. Click the information icon to display the Phrase Processing Steps window.

**Refinements**: Attribute and selected attribute values used to refine the current search.

**Deepest Common Category**: Category path that uses localized names of the deepest common category of a search result. If the deepest common category is the root category of the catalog, the localized name of the catalog appears instead of the category path to the deepest common category.

**Sorting Rule:** Sorting rule in use for this search. Click the information icon to display the Sorting Rule Configuration window.

## Phrase Processing Steps Window in B2C Commerce

In B2C Commerce, click the information icon next to the Search Phrase field on the Product Search Model window to see the Phrase Processing Steps window.

![Product search model window example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_product_search_model_window.jpg)

The Phrase Processing steps window uses the following conventions:

- **Terms in green**: Valid search terms
- **Terms in red**: Negative search terms that exclude items from the search results.
- **Terms in parentheses**: Synonyms or hypernyms that are treated as separate search terms.
- **Terms enclosed by quotation marks**: If quotation marks appear in the phrase processor, the terms are part of the original user-entered search query and aren’t semantically meaningful. If quotation marks appear after the common phrase processor, the terms are a common phrase and must be found together.

## Sorting Rule Configuration Window in B2C Commerce

In B2C Commerce, click the information icon next to the Sorting Rule field on the Product Search Model window to see the Sorting Rule Configuration window. Any sorting rules based on attributes list both the attribute name and ID. In this example, the best-matches rule for the search result listed in the Product Search Model window has five sorting rules: Category Position, Search Placement Descending, Search Rank, Text Relevance, and Explicit Sortings.

![Sorting rule example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_sorting_rule_config_window.jpg)

Rules apply from top to bottom, and the later rules determine the position of items that have identical values for earlier rules. For example, if there are two items with no category position and identical search placement values, the search rank value determines the position. If the search rank value is also identical, the text relevance determines the position.

#### See Also

- [Open the Search Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_search_information_tool.htm&release=264.0.0&type=5 "Use the Search Information Tool to see how a B2C Commerce product search was interpreted and how the results were ranked.")
- [How Sorting Rules Work](https://help.salesforce.com/s/articleView?id=cc.b2c_how_sorting_rules_work.htm&release=264.0.0&type=5 "B2C Commerce Sorting rules enable you to control the presentation of search results to the customer. Use sorting rules to bring products to the attention of customers by having them appear at the top of search results. Use any attribute to sort search results or a weighted blend of multiple attributes. To blend multiple attributes, create dynamic attributes.")
- [Text Relevance](https://help.salesforce.com/s/articleView?id=cc.b2c_text_relevance.htm&release=264.0.0&type=5 "To improve search results for your B2C Commerce customers, boost attributes that are more significant when they contain a search term.")