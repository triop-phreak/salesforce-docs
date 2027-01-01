---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea28b2e633ef097f809ba09fd155db8b4762f4ce264b13fc130b95d41c98ce79
title: Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 369f250cc0b21574ad4811eba63c920e1720fc91858a464f76276970e72e7656
description: Review the new B2C Commerce Search enhancements in the 20.1 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search

Review the new B2C Commerce Search enhancements in the 20.1 release.

- **[Searches for Brand Names Containing Stop Words Are Now Returning Relevant Products](https://help.salesforce.com/s/articleView?id=commerce.b2c_19_11_w6518356_brand_name_stopwords_mc.htm&release=264.0.0&type=5)**  
    Storefront searches for brand names are now returning relevant products even if brand names, or part of brand names, are defined as stop words. Previously, when searching a brand name that contained a defined stop word, like "of" or "the", the relevant products were sometimes not found.
- **[Searchable Attribute with Refinement Not Autocorrected If Autocorrection Disabled](https://help.salesforce.com/s/articleView?id=commerce.b2c_19_11_w6521550_search_refinement_autocorrection_mc.htm&release=264.0.0&type=5)**  
    Searchable attributes with refinements are not getting autocorrected when autocorrection is disabled for the attribute. Previously, sometimes the refinement was part of the dictionary and autocorrection happened even when set to "no".
- **[Content Indexing Not Failing Any More If Content Asset Exceeds Maximum Size](https://help.salesforce.com/s/articleView?id=commerce.b2c_19_11_w6556188_content_indexing_mc.htm&release=264.0.0&type=5)**  
    The content indexing is no longer failing if a content asset has a searchable text or HTML attribute that exceeds the maximum size for an indexable term, and has autocorrect set to true. Previously, the content asset wasn't indexed properly, and failed.
- **[Storefront Search Considers Special Characters When Creating a Did You Mean Phrase](https://help.salesforce.com/s/articleView?id=commerce.b2c_19_11_w6556244_did_you_mean_special_mc.htm&release=264.0.0&type=5)**  
    A defect in the suggestion processor has been fixed for search phrases with special characters. When creating a Did-You-Mean phrase, the term match-type is now considered instead of just comparing the complete phrase. Previously, the whole constructed phrase was compared to the original user input that could lead to wrong results because the previous processor removed special characters.
- **[Price Refinements Support Values from Data Type Double](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w7024976_price_refinements_suppert_data_type_double_mc.htm&release=264.0.0&type=5)**  
    The price refinement bucket definition, and the related Import and Export and Business Manager screens now support values for the double data type instead of the integer data type. Previously, price refinement buckets supported values no greater than the integer data type.