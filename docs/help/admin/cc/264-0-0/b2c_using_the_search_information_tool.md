---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d901769b8867c011a2d211db99b40b5bdbe0083ac4aef438a5ef248200cde5c4
title: Open the Search Information Tool in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_search_information_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_search_information_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7c8f9982421a6c3faf61b06c6353d4eeb96586db8883965f442001bba36df18
description: Use the Search Information Tool to see how a B2C Commerce product search was interpreted and how the results were ranked.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Open the Search Information Tool in B2C Commerce

Use the Search Information Tool to see how a B2C Commerce product search was interpreted and how the results were ranked.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you begin, [enable the Search Information tool](https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_the_search_information_tool.htm&release=264.0.0&type=5 "To enable the Search Information tool, your site must correctly implement the <isobject> tag in the storefront Internet Store Markup Language (ISML) templates. The Search Results and Product Search Model windows appear only after the <isobject> tag is in the templates. This tag doesn't apply to Storefront Next or Composable Storefront.").

Open the Search Information Tool from the search icon in the Storefront Toolkit.

1. Select the site to view in the Site drop-down menu and then click **Toolkit** in the Business Manager navigation bar.
    
    A new tab opens showing the storefront, with the Storefront Toolkit icons in the upper right corner.
2. Enter a search query or select a category in the storefront.
    
    You can also further refine the search or sort the search results using the storefront sorting options.
3. Click the Search Information Tool icon. ![Search Information Tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_search_icon.jpg) If the Page Info or Content Info icons are selected, deselect them.
4. To see information about a search result, click any of the ![Search Information Tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_search_icon.jpg) icons on the page. A Search Results window opens.

**Search Results Window in B2C Commerce**

The Search Results window shows basic information about the search results. This window appears only if your site has implemented the `isobject` Internet Store Markup Language (ISML) tag appropriately.

This tag doesn't apply to Storefront Next or Composable Storefront.

For information about implementing the `isobject` tag, see [Enable the Search Information Tool for Storefront Toolkit in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_the_search_information_tool.htm&release=264.0.0&type=5 "To enable the Search Information tool, your site must correctly implement the <isobject> tag in the storefront Internet Store Markup Language (ISML) templates. The Search Results and Product Search Model windows appear only after the <isobject> tag is in the templates. This tag doesn't apply to Storefront Next or Composable Storefront.").

If the product you inspect is a base product, click the information icon in the Represents field to show the individual SKUs.

- The SKU in bold is the highest ranked variation product that the search finds.
- Categories is the path to the current search result.
- If a Sorting Rule attribute has no value, the value shows as Null. A product without a value for an attribute is ordered after products that have a value.

To see text relevance scoring for a search result, click the information icon in the Text Relevance field. The Text Relevance Explanation window helps you determine how terms found in attributes contribute to the text relevance score.

In the following example, most of the score for the term `hiker` comes from hits in the content-text field, not the ShortDescription field (0.15 vs 0.03). The content-text field includes all indexed information for all fields, except fields that have a boosting factor applied.

![Text Relevance Explanation window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_text_relevance_explanation_window.gif)

- **Total Score**: The sum of all term match scores. This score is the value of the text relevance score before it's normalized. The normalized score appears in the Search Results Window.
- **Unboosted Attributes Score** is the `content-text` line. Unboosted fields are added together and shown under that name.
- **Name Attribute Boosted Score** is a boosted field, shown under the field name. In the example, `name` is boosted by 2. The `2 = boost` value is that field’s boosting factor.
- **Term Match Scores**: The product of all field matches.
- **Field Matches**: The product of the queryWeight and the fieldWeight. All unboosted fields are processed together and shown as the content-text field. Boosted fields show with their name.
- **Query Weight**: The query weight is the product of the idf (inverse document frequency) and the queryNorm (query normalizing factor). The idf(t) value is the inverse of docFreq (the number of documents in which the term t appears). Rarer terms give higher contribution to the total score. The queryNorm doesn't affect document ranking (because all ranked documents are multiplied by the same factor), but makes scores from different queries (or even different indexes) comparable.
- **Field Weight**: The field weight is the product of the tf (term frequency), the idf (inverse document frequency), and the fieldNorm (field normalizing factor). The tf(t) is the term's frequency, defined as the number of times term t appears in the currently scored document d. Documents that have more occurrences of a given term receive a higher score. The idf(t) value is the inverse of docFreq (the number of documents in which the term t appears). The fieldNorm doesn't affect field scores, because all scores are multiplied by the same factor, but does make scores from different fields comparable.

**Dynamic Attributes Window in B2C Commerce**

A dynamic attribute is a weighted blend of other numeric attributes. For example, a sorting rule can blend Days Available and Sales Velocity so that newer products and faster sellers rank higher. A dynamic attribute’s value is calculated when search sorts the results. It isn’t a value stored on the product.

To create a dynamic attribute, see [Create Dynamic Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&release=264.0.0&type=5 "A dynamic attribute in B2C Commerce is an attribute whose value is calculated through a formula you create, allowing you to create weighted blends of different attributes to use when sorting."). To see how a sorting rule uses it to order results, see [How Sorting Rules Work](https://help.salesforce.com/s/articleView?id=cc.b2c_how_sorting_rules_work.htm&release=264.0.0&type=5 "B2C Commerce Sorting rules enable you to control the presentation of search results to the customer. Use sorting rules to bring products to the attention of customers by having them appear at the top of search results. Use any attribute to sort search results or a weighted blend of multiple attributes. To blend multiple attributes, create dynamic attributes."). For the Default value, see [Null Values in Sorting Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_null_values_in_sorting_rules.htm&release=264.0.0&type=5 "For standard attributes, null values are handled identically for all data types in B2C Commerce. For dynamic attributes, configure whether you want a null value to be interpreted as a minimum, maximum, or average value using the dynamic attribute Default Value option.").

If your sorting rule uses a dynamic attribute, click the information icon to see additional information about the rule.

- **Attribute name**
- **Reporting period**: Time period for data in the attribute value. For example, `Views (30 days)` is the number of product views over 30 days.
- **Weighting**: Percentage of the total score from this attribute. For example, `Look To Book Ratio [25%]` means that 25% of the total score comes from the normalized score of the Look To Book Ratio attribute.
- **Summary score**: Score for the product before the score is weighted and normalized. To compare the value for an attribute in a dynamic attribute to the same attribute in a search result, use the normalized score instead of this score.

The attribute score is the score for each attribute after it's weighted and normalized. Normalizing scores distributes them from 0 to 1. This process makes scores more relevant in relation to each other. The attribute score also includes the sorting value, which is the sum of all attribute scores and determines the position of the product.

Click the information icon for a searchable attribute used in the dynamic attribute to display the following information:

- **Direction**: Sorting direction is either `Ascending`, which sorts the search results from the lowest value to the highest (A–Z, 1–100) or `Descending`, which sorts the search results from the highest value to the lowest (Z-A, 100-1).
- **Weight**: Percentage of the total score determined by this attribute. The sum of the weights for all attributes must add up to 100%. For example, if the weight of the Views attributes is 25%, then the weight of the other attributes used in the dynamic attribute must add up to 75%.
- **Values**:
    - **Min, Max, Avg**: Minimum, maximum, and average values for this attribute for all indexed products. Search calculates the minimum, maximum, and average of each used attribute based on the current search result. The minimum, maximum, and average values are used for normalization and weighing, meaning the final sorting value of a search hit can be different for different search results. The score of a search hit is calculated in relation to the other search hits, and isn’t a fixed value.
    - **Default**: If an attribute doesn't have data defined or the data is stale, the default value determines whether the item appears at the top, bottom, or middle of search results. The default designation `(Default)` appears after the default number. For example, if the entry is `Min=74 (Default) Max=149219 Avg=9246.0` the default value is `74`. Use the default value to control how products that don't have data defined or stale data are treated. For example, a set of new products doesn't yet have sales velocity data, but you want to feature them at the top of a section for Hot Items. The Hot Items section sorts by descending sales velocity. Set the default to `Maximum`. New items with undefined data automatically appear at the top of the search results.
- **Product Value**: Value of this attribute for this product.
- **Formula**: Formula used to calculate the normalized score for the product search result.
- **Calculation**: Values used in the formula to calculate the normalized score.
- **Normalized Value**: Normalized score that determines the sorting position of the search result.

#### See Also

- [Product Search Model Window in the Search Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_query_window.htm&release=264.0.0&type=5 "The Product Search Model window shows basic information about how the search model handled the search query. This window appears only if your site implements the isobject Internet Store Markup Language (ISML) tag appropriately. This tag doesn't apply to Storefront Next or Composable Storefront.")
- [How Sorting Rules Work](https://help.salesforce.com/s/articleView?id=cc.b2c_how_sorting_rules_work.htm&release=264.0.0&type=5 "B2C Commerce Sorting rules enable you to control the presentation of search results to the customer. Use sorting rules to bring products to the attention of customers by having them appear at the top of search results. Use any attribute to sort search results or a weighted blend of multiple attributes. To blend multiple attributes, create dynamic attributes.")
- [Text Relevance](https://help.salesforce.com/s/articleView?id=cc.b2c_text_relevance.htm&release=264.0.0&type=5 "To improve search results for your B2C Commerce customers, boost attributes that are more significant when they contain a search term.")
- [Troubleshoot the Storefront Toolkit in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_storefront_toolkit.htm&release=264.0.0&type=5 "Troubleshoot some common issues with the Storefront Toolkit.")