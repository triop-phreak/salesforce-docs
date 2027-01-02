---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5c1ae8d961e0c3750171bcb9219e1329b08fc3cfc4445e76c3996ea526c47da
title: Entitlement Data Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-data-model-entitlement-limits.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-entitlement-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c4d665fd7224de63640bc7cff73fec20fce79bf40b24d6c4498b89ba3d2ac16
products:
  - B2B Commerce
---
# Entitlement Data Limits

| Object                              | Limit B2B Except Where Indicated | Store or Org | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------- | -------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entitlement Policies                | B2B: 105,000                     | Org          | **Note:** You can associate any number of entitlement policies with a buyer group.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Products per Entitlement Policy     | B2B: 3 million<sup>\*</sup>      | Store        | Because store products can be based on a single entitlement policy. Make sure this limit is consistent with the number of products supported at your store level.                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Buyer Groups per Entitlement Policy | B2B: 200                         | N/A          | Extending this limit beyond capacity can lead to data scaling issues.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Buyer Entitlements per Product      | B2B: 2,000<sup>\*</sup>          | Store        | This limit refers to the number of buyer groups within which a product can be entitled. Extending this limit beyond recommendation can significantly impede the search service. During search indexing, only the first 2,000 buyer groups for a product are included in the index (or the configured maximum, if increased); buyer groups above the limit aren't included and don't return entitlements in a search. The default limit is 2,000 buyer entitlements per product and can be increased to a maximum of 10,000 by contacting Salesforce Customer Support. Note: This limit isn't enforced when loading data into Salesforce. |

**note:** The <sup>\*</sup> denotes a soft limit that can be increased by contacting Salesforce customer support. Limits without the <sup>\*</sup> are hard limits and can't be changed.

**Best Practice**

Salesforce recommends you keep entitlements data within the scope of the established limits. If you have requirements that exceed these limits, consider the impact on your store and org operations before you request a limit increase. For example:

- Extending buyer entitlements per product can adversely impede search indexing.
- Extending the buyer groups per entitlement policy limit can cause data scaling issues.

Increasing data limits also impacts the comprehensive application of store and org-level data limits. For each entitlement limit extension, measure the additional data the product generates.

- Does the additional data push the related data objects beyond their limits?
- Can you offset a data increase by decreasing data requirements in other store or org functions?

After you assess the impact of a data increase, if you still want to request an increase, contact Support.
