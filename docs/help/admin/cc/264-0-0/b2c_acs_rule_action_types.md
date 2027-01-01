---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a412e9d8c711dcb3fe42ad9fcf80e420c9f13d189f4d140dd00ce9b39b623569
title: Merchandising Rule Action Types in Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_rule_action_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_rule_action_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6ba78d500fe2ee3f53a6fd575abf342c2a5cc9292a985376b45937b9fc8d4e5
description: Select the right action type for your merchandising rules in Agentic Commerce Search for B2C Commerce. Each action type controls a different aspect of how products rank or appear in results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Merchandising Rule Action Types in Agentic Commerce Search

Select the right action type for your merchandising rules in Agentic Commerce Search for B2C Commerce. Each action type controls a different aspect of how products rank or appear in results.

- **Pin**: Locks a product to a fixed position regardless of relevance or behavior signals. Use Pin sparingly because it overrides AI ranking entirely for that position. **Soft Pin** is a suboption that places the product at or preceding the position you set without locking it.
- **Exclude**: Removes a product from search results without deleting it from the catalog. Restore excluded products at any time.
- **Attribute Boost/Bury**: Adjusts the ranking of products that match a specific catalog attribute value, such as Brand = "Tower 28." Select **Boost** to raise a product's ranking or **Bury** to lower it. Select the locale, or select **Apply to all locales**. If you don't select a locale or **Apply to all locales**, Attribute Boost/Bury doesn't change the product ranking. After you select a locale or **Apply to all locales**, specify attribute-value pairs and select one or both adjustment types:
    
    - **Broad Rank Boost**: Raises or lowers matching products throughout search results. Set a percentage strength in Broad Rank Boost Settings to control the impact.
    - **Relative Position Boost**: Moves matching products toward the top or bottom of results by the percentage that you set, based on their current position.
- **Keyword in Title Boost**: Moves products that have the keyword in the product title to the top of the search results. The boost applies throughout the search results, including products that appear far down in the search results.
- **Query Rewrite**: Rewrites a shopper's query before the search runs. Manual query rewrites always take precedence over automatic rewrites from Agentic Query Rewrite.