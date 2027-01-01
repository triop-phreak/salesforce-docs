---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 795a9696aa2a19dbc17cbbe83f2db99d3bc172a6c795673af999f5ce65ee3a02
title: Create Life Science Metadata Object Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_life_science_metadata_object_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_life_science_metadata_object_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4479b80080ff198aeefefd4a8c30d01e06c12b0901cb9e662f85696fb7b96bbb
description: Support access to Customer Engagement features by creating object sharing rules for Life Science Metadata Categories and Life Science Metadata Records.
products:
  - Life Sciences
release: "264"
---
# Create Life Science Metadata Object Sharing Rules

Support access to Customer Engagement features by creating object sharing rules for Life Science Metadata Categories and Life Science Metadata Records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>User Permissions Needed</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To create sharing rules:</td><td class="slds-cell-wrap" style="vertical-align:top;">Manage Sharing</td></tr></tbody></table>

1. From Setup, use the Quick Find box to search for and select **Sharing Settings**.
2. From the **Manage sharing settings for:** dropdown, select **Life Science Metadata Categories**.
3. In the Life Science Metadata Category Sharing Rules section, select **New**.
4. Enter the label name and rule name.
5. For the rule type, select **Based on record owner**.
6. For owned by members of, select **Public Groups** from the first dropdown and **All Internal Users** from the second dropdown.
7. For Share with, select **Public Groups** from the first dropdown list, and select **All Internal Users** from the second dropdown.
8. For Access Level, select **Read Only**.
9. Save your work.
10. Similarly, create a sharing rule for Life Science Metadata Records.
11. To push your changes to the Life Sciences Cloud mobile app, create a metadata cache.

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")
- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")