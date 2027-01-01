---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc38fc1dd863fc6f3c0a9ac54a1a78c06860f1eaa2b888a06dc3c4608c902950
title: Run Queries in the Search Index Query Testing Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_running_queries_on_the_product_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_running_queries_on_the_product_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa09348f1d01048e142b36b16a31682efdde463a92a6360a4cd8dba0e525d86
description: Enter a search phrase to run a query in the B2C Commerce Search Index Query Testing tool to learn how each processor handles the phrase, the relevance score, and how the score is derived. Use the search index execution plan viewer to trigger the guided search parser with a phrase.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Run Queries in the Search Index Query Testing Tool

Enter a search phrase to run a query in the B2C Commerce Search Index Query Testing tool to learn how each processor handles the phrase, the relevance score, and how the score is derived. Use the search index execution plan viewer to trigger the guided search parser with a phrase.

Narrow your search to a specific search phrase, category ID, price range, sorting rule, and to show orderable products only.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Search** | **Search Index Query Testing**.
2. On the Search Index Query Testing page, specify these options.
    
    ![Settings screen for Search Index Query Testing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/rn_comm_b2c_attribute_search.png)
    
    1. To filter the search by product attributes, enter a search phrase (for example, “flowered dresses”).
    2. To filter the search by price attributes, enter a search phrase (for example, “dresses under $100”).
    3. To search within the context of a specific category, enter a Category ID(for example, “womens-clothing-dresses”).
    4. To add refinement or bucket display name to the search results, enter a Filter(for example, “refinementColor=Blue&size=M|XL”).
    5. To search within the context of a specific price range, enter a minimum or maximum Price Range(for example, “100–150”).
    6. To search within the context of a specific promotion, enter a Promotion ID (for example, “%offproductOptions”).
    7. To search in the context of a promotion, select a Promotion Type (for example, “Bonus”).
    8. Select a sorting rule to search in the context of that rule (for example, “best-matches”).
    9. To see Einstein Search results, enter a Personalization Cookie. This cookie is the value taken from a storefront session that identifies the user for search personalization. This field is available only when Einstein Search Suggestions is enabled. See [Einstein Search Recommendations in the Search Index Query Testing Tool](https://help.salesforce.com/s/articleView?id=cc.b2c_running_queries_on_the_product_index.htm&release=264.0.0&type=5 "Occasionally, Einstein search results aren't displayed within the B2C Commerce Search Index Query Testing tool because of a cookie issue.").
    10. To filter out products that aren’t orderable, select **Show Orderable Products** Only.
    11. To have misspelled or incomplete words modified by the suggestions processor, select **Search Autocorrections**.
    12. Click **Find**.
3. Results show by time for each processor (ms) and with the entered phrase. For example, when the user enters flowered dresses, the results appear as _flowered_, _dresses_, _flower_, and _dress_, depending on the processor.
    
    The results are for the product index only.
    
    View the search results by each processor.
    
    - Phrase processor: Splits the user input into phrases, detects negative terms, and detects the price attribute (if mentioned in the query).
    - Cleansing processor: Removes invalid characters such as ! ( ) : \[ \] { } + ~ ^ ? from the user input.
    - Product number processor: Identifies and expands product numbers.
    - Suggestion processor: Performs automatic correction (spell checking) and term completion, and identifies and corrects brand names. If Einstein Search Recommendations is enabled, search query correction is using Einstein AI.
    - Compound word processor: Identifies and expands compound words based on configured compound word rules.
    - Common phrase processor: Identifies known common phrases and marks them to be searched as phrases instead of individual terms.
    - Synonym/Hypernym processor: Identifies and injects synonyms and hypernyms for the phrases.
    - Post processor: Removes or escapes invalid or special characters.
    - Stopword processor: Removes all defined stop words from the phrases.
    - Stemming exception processor: Excludes defined terms from the default stemming and uses a custom stem.
    - Stemming processor: Performs linguistic analysis and stemming of the query terms.
    - Query encoding: Translates the phrases into a boolean expression.
    
    Results are color-coded to provide more visibility into the changes made during search processing.
    
    - The processor modified phrases with a yellow background.
    - The processor removed phrases with a red strike-through.
    - Red phrases are negative phrases.
    - Products containing these words are excluded from the results.
    - Bold phrases aren’t stemmed by the stemming processor.
    - Green phrases are product numbers.
    - Phrases in quotes aren’t split into individual words.
    - Phrases in italics are synonyms.
    - A product is found if it matches either the original word or any synonym.
4. View the Search Results by Relevance Score section.
    
    When searching on **black skirt**, for example, the results are:
    
    - Total Hits: 14
    - Deepest Common Category: Storefront Catalog - EN
    - Did you Mean: black skirt (if Search Autocorrection is enabled)
    
    The first line of the results is:
    
    - Score: 0.99
    - Product ID: 25696873
    - Product Name: Pencil Skirt
    - Brand: (empty)
    - Type: Base Product
5. Hover over the score information icon for an individual product to see its relevance statistics, for example:
    
    0.076210484 = (MATCH) weight(content-text@L:default:black in 406), product of:
    
    0.119570985 = queryWeight(content-text@L:default:black), product of:
    
    2.5494642 = idf(docFreq=882, maxDocs=4158)
    
    0.046900436 = queryNorm
    
    0.63736606 = (MATCH) fieldWeight(content-text@L:default:black in 406), product of:
    
    1.0 = tf(termFreq(content-text@L:default:black)=1)
    
    2.5494642 = idf(docFreq=882, maxDocs=4158)
    
    0.25 = fieldNorm(field=content-text@L:default, doc=406)
6. Hover over the details information icon to see details on the product, for example:
    
    Categories
    
    - New Arrivals > Womens
    - Womens > Clothing > Bottoms
    
    Represented Products
    
    - 701644339012
    - 701644338961
    - 701644338978
    - 701644338992
    - 701644338985
    - 701644339005
    - 701644338954
7. Click the view icon to see the product in the storefront.

## Einstein Search Recommendations in the Search Index Query Testing Tool

Occasionally, Einstein search results aren't displayed within the B2C Commerce Search Index Query Testing tool because of a cookie issue.

While browsing the storefront, the `cqcid` cookie is set. The system uses this cookie to identify the user and suggest search phrases appropriate to them.

Since cookies are domain-specific, the query testing tool can’t parse the cookie if the storefront domain differs from the Business Manager domain. These domains always differ on production environments because the storefront has a domain such as `www.yourcompany.com`, whereas Business Manager has a domain such as [`production-realm-customer.demandware.net`](http://production-realm-customer.demandware.net). Development and Staging environment domains can be identical, so the cookie works for the query testing tool in those environments.

To see Einstein Search Suggestions, make sure that you first execute a few searches in the storefront. If Einstein Search Suggestions still arenʼt displaying in the search index query testing tool, the cookie ID is likely missing.

If the domains aren’t identical in Business Manager and in the storefront, pass the cookie value in the search index query testing tool. To do this, copy it into the Personalization Cookie field. This field is only available when Einstein Search Suggestions is enabled.

To find the cookie in the storefront, use the [B2C Commerce Recommendation Validator](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5 "The Einstein Recommendation Validator is a Chrome extension that validates B2C Commerce Einstein recommendations for SiteGenesis and Storefront Reference Architecture (SFRA) storefronts. It doesn't validate recommendations for PWA Kit or Storefront Next storefronts.") plug-in, as it lists the ID as "Cookie ID" under the Recommendations tag.

Alternatively, use your browser's developer tools or any cookie management plug-in to identify the value of the cookie `cgcid`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If a `cqcid` cookie is available in the Business Manager domain, Enter a different ID to override it.