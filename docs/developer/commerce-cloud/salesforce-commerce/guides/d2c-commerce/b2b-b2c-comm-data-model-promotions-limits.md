---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a9e477935dd0e584165a3e8001b0eddfbb3efeecd4f8828a6ee7883e1bd97a9
title: Promotions Data Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-data-model-promotions-limits.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-promotions-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 547af5f70f568b65cb03d1471cc467454db383ad5694becd4c2ac31ef684ee65
products:
  - B2B Commerce
---
# Promotions Data Limits

| Object                                     | Limit for B2B                                                              | Store or Org | Notes                                                                                                                                                   |
| ------------------------------------------ | -------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Total Promotions per Org                   | 5,000                                                                      | Org          | This limit includes both active and inactive promotions.                                                                                                |
| Total Coupons per Org                      | 1 million                                                                  | Org          |                                                                                                                                                         |
| Total Active Promotions Evaluated per Cart | 50<sup>\*</sup> Automatic Promotions <br>50<sup>\*</sup> Coupon Promotions | N/A          | You can’t have more than a combined 100 automatic and coupon promotions evaluated per cart. Promotions beyond this combined 100 limit aren't evaluated. |
| Total Promotions applied per Cart          | 24 Product Promotions<br> 6 Order Promotions                               | N/A          | If you set exclusivity to None, you can have all 24 product level and all 6 order promotions applied to a single cart.                                  |
| Number of Coupons per Cart                 | 5                                                                          | N/A          |                                                                                                                                                         |
| Header Level Promotions per Cart           | 6                                                                          | N/A          | The header-level promotion with the highest priority is applied to a cart.                                                                              |
| Line Item Level Promotions per Cart        | 24                                                                         | N/A          | The line item level promotion with the highest priority is applied to a cart.                                                                           |

**note:** The <sup>\*</sup> denotes a soft limit that can be increased by contacting Salesforce Customer Support. Limits without the <sup>\*</sup> are hard limits and can't be changed.

**Best Practice**

To moderate the use of promotion data, focus on key promotions that align with your business goals and marketing strategies. Prioritize promotions that are likely to have the most significant impact on customer engagement and sales. Consider limiting the number of active promotions to those that are most relevant and impactful. Avoid having an excessive number of active promotions to stay within data limits.

Conduct regular reviews of existing promotions. Remove any outdated or unused promotions, and make sure that the information within each promotion is accurate and up-to-date.

Use expiration dates for promotions to automatically deactivate them when they expire. This helps prevent the accumulation of outdated or inactive promotions in the system.

Before implementing changes or introducing new promotions in the production environment, thoroughly test them in a sandbox environment. Make sure that the data generated during testing doesn't contribute to unnecessary storage consumption.

If you have promotion data requirements that exceed the limits, consider the impact on checkout performance and the promotion data storage limits.

- Does the additional data push any related data objects beyond their limits?
- Can you offset a data increase by decreasing data requirements in other store functions?

After you assess the impact of a data increase, if you still want to request an increase, contact Support.
