---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd28b4cade57cb088f82a0a06f60209a6d949ff835d57b3b623040e31f422398
title: Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1797aa1831a513f4231bb4251fff0776d2448c0b02b938857cf078eadbbafd12
description: The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management

The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.

Set up the registered shopper duplicate rule. See [Set Up Person Account Duplicate Rules for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.htm&release=264.0.0&type=5 "The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.").

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

When you use Shopper Profile Sync with Salesforce Order Management, Salesforce recommends creating a guest shopper duplicate rule, backed by its own matching rule. This rule makes sure that Shopper Profile Sync properly handles person accounts for guest shoppers and their orders.

- **Guest Shopper Duplicate Rule**: Matches on Email, Commerce Group Reference, and Commerce Organization Reference. This rule surfaces existing person accounts within the same realm and customer list.

The matching rule surfaces candidate records, and then Shopper Profile Sync selects which record to use: an exact reference match first, otherwise the first record with blank reference fields.

The configuration in this topic is a best practice that separates person accounts by customer list and realm. In the earlier Order Management approach, orders from different customer lists and realms were grouped under the same person account. You can model your person accounts and Order Management orders differently, and use these duplicate rules to separate person accounts by other dimensions.

Use the Conditions section of the duplicate rule to control whether the rule runs for guest shopper orders or registered shopper orders. For details about the reference fields, see [Salesforce Order Management (OMS) Compatibility with Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_order_management_oms_compatibility_with_shopper_profile_sync.htm&release=264.0.0&type=5 "B2C Commerce Shopper Profile Sync is compatible with Salesforce Order Management (OMS) by default. When you turn on both features, they work together to maintain a single source of truth for shopper identities.").

You create the matching rule first, and then select it when you create the duplicate rule.

1. Log in to your [connected Salesforce org](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US&type=5).
2. From **Setup**, in the **Quick Find** box, enter Order Management, and then select **Order Management**.
3. Switch the **B2C Integration Data Matching Rules** option to **Active**.
4. Go to **Setup** | **Data** | **Duplicate Management** | **Matching Rules**.
5. Click **New Rule**.
6. For Object, select **Person Account** and click **Next**.
7. Create the Guest Shopper matching rule.
    1. Enter a name. For example, Guest Shopper Matching Rule.
    2. Enter a description. For example, Email match for guest shoppers within the same realm and customer list, excluding registered shoppers.
    3. For **Matching Criteria**, add Email (Exact Match, Match Blank = false), Commerce Group Reference (Exact Match, Match Blank = false), and Commerce Organization Reference (Exact Match, Match Blank = false).
    4. Click **Add Filter Logic** and enter 1 AND 2 AND 3.
    5. Click **Save**.
    6. Click **Activate**.
8. Go to **Data** | **Duplicate Management** | **Duplicate Rules**.
9. Click **New Rule** | **Person Account**.
10. Create the Guest Shopper Duplicate Rule.
    
    1. Enter a name. For example, Guest Shopper Duplicate Rule.
    2. Enter a description. For example, Duplicate rule for guest shoppers from B2C Commerce for OMS.
    3. Under Rule Details, for Record-level security, select **Bypass sharing rules**.
    4. Set the Action On Create to **Allow (no alert, report)**.
    5. Set the Action On Edit to **Allow (no alert, no report)**.
    6. For Matching Rules, select the **Guest Shopper Matching Rule** created in step 7.
    7. Under Conditions, add Commerce Customer Reference EQUALS null, Commerce Group Reference NOT EQUAL TO null, and Commerce Organization Reference NOT EQUAL TO null.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note For null, leave the Value field blank. Don't enter null, which makes the rule match the literal text "null" instead of a blank value.
    8. Click **Save**.
    9. Click **Activate**.
    
    ![Guest Shopper Duplicate Rule configuration for Salesforce Order Management in Salesforce Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_profile_sync_som_guest_shopper_duplicate_rule.png)

#### See Also

- [Customize Matching Rules in _Data Quality_](https://help.salesforce.com/s/articleView?id=sales.matching_rules_create.htm&type=5&language=en_US)