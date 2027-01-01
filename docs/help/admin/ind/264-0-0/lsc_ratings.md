---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2997021211e636f432e222c79302be260e4f5158dcb938ee3a0ffbf8cd94bc68
title: Ratings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_ratings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_ratings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48fc7185651c47a473b100de72649e0acba2696904684b122214a5b9816a8ecb
description: Ratings help prioritize and organize customer accounts into meaningful segments. Field users can use ratings to focus on the right customers, align on relevant accounts, and adjust strategies for maximum efficiency.
products:
  - Life Sciences
release: "264"
---
# Ratings

Ratings help prioritize and organize customer accounts into meaningful segments. Field users can use ratings to focus on the right customers, align on relevant accounts, and adjust strategies for maximum efficiency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Supported Rating Segments

Configure Ratings for different objects to align with how users work and where segmentation delivers the most value. Users view these rating segments directly in the Life Sciences Cloud for Customer Engagement app:

- General (Account): Displays all fields configured at the account level and applies to all user profiles linked to an account.
- Product (Provider Account Product Info): Displays ratings of individual products linked with an account for product-level targeting. Helps users understand a product's association with an account by showing key rating information.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The Align Ratings toggle in product ratings displays rating cards in a consistent side-by-side layout by default for easier comparison across products. When Align Ratings is enabled, empty or cleared rating cards can still appear to maintain alignment across products. If you only want to show rating cards that contain a product value, disable the Align Ratings toggle. The toggle preference resets to the default setting when users leave or refresh the page. Users can also use Filters to narrow product ratings based on specific products or rating criteria.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Product ratings normally require a Provider Account Product Info record for the account and product. When **Show product ratings without Provider Account Product Info** is on, the Product segment instead shows every product aligned to the user's territory through Product Territory Detailed Availability, including products with no Provider Account Product Info record. The list isn't limited by product type, so samples, products, and leave-behinds are included. A product with no rating shows a blank rating. The Life Sciences Cloud mobile app uses the same product list as the desktop site.
- Territory (Provider Account Territory Info): Displays territory-specific ratings linked with an account. Helps users view territory-specific product preferences or scores aligned with the account’s assigned territory.
- Team (Provider Account User Group Info): Displays team-specific product ratings that help users to see preferences or scores based on the group they belong to.
- Address (Contact Point Address): Displays location-specific ratings based on where a healthcare provider operates. Helps users view the account’s location-specific ratings when an address exists. The default address is sourced from either the ProviderAcctTerritoryInfo object or the Account's primary address.

## Visibility and Access Control

Control the visibility of specific ratings by setting permissions based on user roles and profiles. This flexibility enables sharing a single layout across multiple user profiles while ensuring users see only the ratings they are authorized to access. This access control method helps maintain data security and supports targeted user actions.

- **[Create a Ratings Layout](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_create_ratings_layout.htm&release=264.0.0&type=5)**  
    In the Life Sciences Cloud for Customer Engagement web and mobile app, rating layouts visually represent ratings on an account's record page. Create a rating layout and add rating fields at various levels, including account, territory, product, team, or address. These layouts make sure that users see only the ratings relevant to their role and permissions.
- **[Add Ratings Layout to the Account Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_add_ratings_layout_record_page.htm&release=264.0.0&type=5)**  
    Show visual insights about account activity by adding the ratings layout to healthcare professional (HCP) and healthcare organization (HCO) accounts. Embed the Ratings component to the custom tab in the Lightning page and link it to the configured layout.
- **[Mobile App Configuration for Ratings](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_database_schema_metadata_cache.htm&release=264.0.0&type=5)**  
    Create object metadata cache configuration for supported Ratings objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the object metadata cache configuration into a downloadable metadata cache that the mobile app can use for online and offline access.