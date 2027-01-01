---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eabcdb350cc73cdb81d5274fda6f99ca36ddf8bad95399ed1d50fa516ce593f
title: Search Dictionaries for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_dictionaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_dictionaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d06021b74d98dea5a4dc6ebea863cc885d1a732a82a1922747a671538a8d49c7
description: Use the B2C Commerce Search Dictionary module to manage all of your search dictionaries from one location. A search dictionary contains all your searchable product attributes, grouped and organized by specific criteria.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Dictionaries for B2C Commerce

Use the B2C Commerce Search Dictionary module to manage all of your search dictionaries from one location. A search dictionary contains all your searchable product attributes, grouped and organized by specific criteria.

- **[Manage Search Dictionaries](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_search_dictionaries.htm&release=264.0.0&type=5)**  
    Create and manage all your personalized B2C Commerce Search Dictionary entries.
- **[Einstein Search Dictionaries](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_dictionaries.htm&release=264.0.0&type=5)**  
    Using Einstein Search Dictionaries can enhance the B2C Commerce shopper search experience by providing more relevant and robust search results.
- **[Synonyms](https://help.salesforce.com/s/articleView?id=cc.b2c_synonyms.htm&release=264.0.0&type=5)**  
    Synonyms are words or phrases that mean exactly or nearly the same as another word or phrase in B2C Commerce search. If a number of terms are defined as synonyms, then searching for one of those terms returns the results for all of the terms. You can also exclude specific synonyms using negative synonyms. Brand synonyms are automatically generated.
- **[Hypernyms and Hyponyms](https://help.salesforce.com/s/articleView?id=cc.b2c_hypernyms.htm&release=264.0.0&type=5)**  
    A hypernym is a broad term for a group of B2C Commerce products. A hyponym is a term for an item in the group that the hypernym describes. A hypernym returns the results of all of its hyponyms, but the hyponyms only return their own results. Exclude specific hypernyms using negative hypernyms.
- **[Stop Words](https://help.salesforce.com/s/articleView?id=cc.b2c_stop_words.htm&release=264.0.0&type=5)**  
    Stop words aren’t indexed in B2C Commerce and therefore are ignored when they’re entered in a query. These are words that don't influence the result of a search query, such as articles and prepositions (a, an, the, in, on, for). This has a significant effect on the size of the index and the efficiency of the search result.
- **[Common Phrases](https://help.salesforce.com/s/articleView?id=cc.b2c_common_phrases.htm&release=264.0.0&type=5)**  
    A common phrase is a search term with 2-5 words that are next to each other and in a specific order. Use common phrases to decrease noise in your search results and give B2C Commerce customers more targeted results for multi-word search queries.
- **[Category Name Exclusions](https://help.salesforce.com/s/articleView?id=cc.b2c_exclude_specific_category_names_from_indexing.htm&release=264.0.0&type=5)**  
    Excluded category names aren't indexed as keywords for the product in B2C Commerce and aren't included in search phrase suggestions. This is useful for combination categories with subcategories with distinct products.
- **[Compound Words](https://help.salesforce.com/s/articleView?id=cc.b2c_compound_words.htm&release=264.0.0&type=5)**  
    A compound word is a query term that a customer can enter as a single term or a phrase. If a compound word appears in a search phrase as a single term, it's automatically split. B2C Commerce treats each part of the split word as a separate search term.
- **[Stemming Exceptions](https://help.salesforce.com/s/articleView?id=cc.b2c_stemming_exceptions.htm&release=264.0.0&type=5)**  
    Stemming reduces a word to a shorter base form, which increases recall in B2C Commerce search.
- **[Search Suggestions](https://help.salesforce.com/s/articleView?id=cc.b2c_search_suggestions.htm&release=264.0.0&type=5)**  
    When a B2C Commerce shopper starts to enter a search term on the storefront, the storefront application shows terms that can help complete the search. Depending on the configuration, search suggestions can range from being a simple list of related terms to being more complex and providing extra details.